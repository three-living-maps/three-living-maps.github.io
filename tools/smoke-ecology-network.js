/* 冒烟测试：用迷你 DOM 真正执行 EcologyNetwork.render()，
 * 验证渲染路径无运行时错误，且节点/连线数量正确。
 * 运行：node tools/smoke-ecology-network.js */
const fs = require("fs");
const vm = require("vm");
const path = require("path");

function makeEl(tag) {
  const el = {
    tagName: tag.toUpperCase(),
    children: [],
    attrs: {},
    _text: "",
    style: { setProperty() {} },
    classList: {
      _s: new Set(),
      add() { [].forEach.call(arguments, c => this._s.add(c)); },
      remove() { [].forEach.call(arguments, c => this._s.delete(c)); },
      toggle(c, f) {
        if (f === undefined) { this._s.has(c) ? this._s.delete(c) : this._s.add(c); }
        else if (f) this._s.add(c); else this._s.delete(c);
      },
      contains(c) { return this._s.has(c); }
    },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k] == null ? "" : this.attrs[k]; },
    appendChild(c) { this.children.push(c); return c; },
    addEventListener() {},
    querySelectorAll() { return []; },
    closest() { return null; },
    contains() { return false; }
  };
  Object.defineProperty(el, "textContent", {
    get() { return this._text + this.children.map(c => c.textContent).join(""); },
    set(v) { this._text = String(v); this.children = []; }
  });
  Object.defineProperty(el, "className", {
    get() { return this.attrs["class"] || ""; },
    set(v) { this.attrs["class"] = String(v); }
  });
  return el;
}

const document = {
  createElement: t => makeEl(t),
  createElementNS: (ns, t) => makeEl(t),
  createTextNode: t => ({ textContent: String(t) })
};

const sandbox = { window: {}, document, console };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js", "data.js"), "utf8"), sandbox, { filename: "data.js" });
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "js", "ecology-network.js"), "utf8"), sandbox, { filename: "ecology-network.js" });

const panel = sandbox.window.EcologyNetwork.render();
if (!panel) throw new Error("render() 返回空");

// 遍历假 DOM 统计
let nodes = [], paths = 0, texts = [];
(function walk(el) {
  if (!el || !el.children) return;
  if (el.attrs && el.attrs["data-entry-id"]) nodes.push(el.attrs["data-entry-id"]);
  if (el.tagName === "PATH") paths++;
  if (el.tagName === "TEXT" && el.textContent) texts.push(el.textContent);
  el.children.forEach(walk);
})(panel);

console.log("渲染完成，无运行时错误");
console.log("SVG 网络节点数（data-entry-id）= " + nodes.length + "（预期 21）");
console.log("SVG 连线数（path）= " + paths + "（预期 42，含 title 内 path 不影响——title 不是 path）");

if (nodes.length !== 21) { console.error("[FAIL] 节点数不对"); process.exit(1); }
if (paths !== 42) { console.error("[FAIL] 连线数不对"); process.exit(1); }

// 锚点节点检查：应有 4 个带「领域」标记
const unique = Array.from(new Set(nodes));
const anchorCount = unique.filter(id => id.startsWith("domain:")).length;
console.log("领域锚点节点 = " + anchorCount + "（预期 4）");
if (anchorCount !== 4) { console.error("[FAIL] 锚点数不对"); process.exit(1); }

console.log("全部冒烟测试通过 ✅");
