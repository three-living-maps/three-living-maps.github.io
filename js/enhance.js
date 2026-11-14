/* ============================================================
 * enhance.js —— 三张活地图 · 深空科技风增强层（完整版）
 * ------------------------------------------------------------
 * 原则：不修改 js/app.js 的任何行为，只在其渲染结果之上做
 *       “排版包裹 + 外观增强 + 附加交互”，可整体移除。
 *
 * 模块：
 *   0. 版心包裹 + 路由过渡（每页一种数学/算法动画过渡 + 模糊上浮 + 内容级联）
 *   1. 首页主视觉：数学优化景观（等高线损失面 + 梯度下降轨迹）/ 全息轨道 /
 *      极光 / 地台 / 数学符文与公式 / HUD 统计
 *   2. 页面主题带：各页面标题区装饰 + 数学/算法元素（按页面内容实时生成）
 *   3. 全局目录：左侧抽屉，页面 / 分类 / 条目 / 版本均可跳转（Ctrl+K）
 *   4. 知识星图 / 搜索筛选 / 跨地图跳转脉冲 / 反馈提示（沿用并增强）
 *   5. 滚动进度 / 回到顶部 / 滚动浮现 / 全站星点
 *
 * 性能与可访问性：动画元素滚出视野或标签页隐藏时自动暂停；
 *   prefers-reduced-motion 时全部装饰动画停用；全部交互支持键盘。
 * ============================================================ */
(function () {
  "use strict";

  var D = window.MAPS_DATA;
  if (!D || !D.entries) return;

  var main = document.getElementById("main");
  if (!main) return;

  /* ---------------- 小工具 ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function currentView() {
    var h = location.hash || "#/home";
    var m = h.match(/^#\/([\w-]+)(?:\?.*)?$/);
    return m ? m[1] : "home";
  }
  function reducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function tryRun(fn) {
    try { fn(); } catch (e) { /* 单项增强失败不影响其他 */ }
  }

  var entryIndex = {};
  D.entries.forEach(function (e) { entryIndex[e.id] = e; });

  var MAP_VIEWS = { domain: 1, ecology: 1, cognition: 1 };
  var PAGE_DEFS = [
    ["home", "首页", "#8fa0cc", "主线问题与三张地图入口"],
    ["domain", "领域地图", "#6d95ff", "需要学哪些数学、各解决什么"],
    ["ecology", "生态地图", "#33e0a6", "去哪里学、用什么练"],
    ["cognition", "认知地图", "#ffb85c", "怎么确认自己真的懂了"],
    ["updates", "更新记录", "#a08bff", "按时间倒序记录修改"],
    ["feedback", "反馈与建议", "#3fd6ff", "公开保存、跨设备可见"]
  ];

  /* ============================================================
   * 0a. 版心包裹
   * ============================================================ */
  function wrapMain(view) {
    if (view === "home") {
      var hero = $(".home-hero");
      if (hero && !$(".shell", hero)) {
        var hs = el("div", "shell page-enter");
        while (hero.firstChild) hs.appendChild(hero.firstChild);
        hero.appendChild(hs);
      }
      var rest = [];
      Array.prototype.forEach.call(main.children, function (c) {
        if (c !== hero) rest.push(c);
      });
      if (rest.length && !rest[0].classList.contains("shell")) {
        var s = el("div", "shell page-enter");
        rest.forEach(function (c) { s.appendChild(c); });
        main.appendChild(s);
      }
    } else {
      var first = main.firstElementChild;
      if (first && first.id !== "tm-shell") {
        var s2 = el("div", "shell page-enter");
        s2.id = "tm-shell";
        while (main.firstChild) s2.appendChild(main.firstChild);
        main.appendChild(s2);
      }
    }
  }

  /* ============================================================
   * 0b. 内容级联入场：为首屏主要块标注 --i 序号
   *     （首屏以下交给滚动浮现，避免双重动画）
   * ============================================================ */
  function assignCascade(view) {
    var vh = window.innerHeight || 800;
    var shells = [];
    if (view === "home") {
      var hs = $(".home-hero .shell");
      if (hs) shells.push(hs);
      Array.prototype.forEach.call(main.children, function (c) {
        if (c !== hs && c.classList && c.classList.contains("shell")) shells.push(c);
      });
    } else {
      var sh = document.getElementById("tm-shell");
      if (sh) shells.push(sh);
    }
    shells.forEach(function (shell) {
      if (shell.dataset.cascaded) return;
      shell.dataset.cascaded = "1";
      var list = [];
      Array.prototype.forEach.call(shell.children, function (c) {
        if (c.classList && c.classList.contains("card-grid")) {
          Array.prototype.forEach.call(c.children, function (card) { list.push(card); });
        } else {
          list.push(c);
        }
      });
      var i = 0;
      list.forEach(function (c) {
        var r = c.getBoundingClientRect();
        if (r.top < vh + 60) {
          c.setAttribute("data-cascade", "");
          c.style.setProperty("--i", String(i));
          i++;
        }
      });
    });
  }

  /* ============================================================
   * 1a. 首页主视觉：装饰层
   * ============================================================ */
  var HERO_ORBIT_SVG =
    '<svg class="hero-orbit" viewBox="0 0 560 560" aria-hidden="true" focusable="false">' +
    '<defs>' +
    '<radialGradient id="tm-og" cx="50%" cy="50%" r="50%">' +
    '<stop offset="0" stop-color="#3fd6ff" stop-opacity=".4"/>' +
    '<stop offset=".5" stop-color="#6d95ff" stop-opacity=".14"/>' +
    '<stop offset="1" stop-color="#6d95ff" stop-opacity="0"/>' +
    '</radialGradient>' +
    '</defs>' +
    '<g transform="translate(280,280)">' +
    '<g fill="#cfe4ff">' +
    '<circle cx="-248" cy="-186" r="1.6" opacity=".35"/><circle cx="236" cy="-208" r="1.4" opacity=".3"/>' +
    '<circle cx="252" cy="132" r="1.8" opacity=".32"/><circle cx="-228" cy="214" r="1.3" opacity=".28"/>' +
    '<circle cx="60" cy="-252" r="1.3" opacity=".3"/><circle cx="-90" cy="248" r="1.5" opacity=".3"/>' +
    '</g>' +
    '<circle r="118" fill="url(#tm-og)" class="o-core-glow"/>' +
    '<g transform="rotate(-20) scale(1,.40)">' +
    '<circle r="90" fill="none" stroke="rgba(146,162,255,.4)" stroke-width="1.2"/>' +
    '<g class="o-spin" style="--o-dur:22s">' +
    '<circle r="103" fill="none" stroke="none"/>' +
    '<g class="o-node" style="--n-dur:3.2s">' +
    '<circle cx="88.6" cy="15.6" r="12" fill="#6d95ff" opacity=".22"/><circle cx="88.6" cy="15.6" r="6.5" fill="#6d95ff"/></g>' +
    '<g class="o-node" style="--n-dur:4.1s;--n-delay:-1.4s">' +
    '<circle cx="-57.9" cy="68.9" r="12" fill="#6d95ff" opacity=".22"/><circle cx="-57.9" cy="68.9" r="6.5" fill="#6d95ff"/></g>' +
    '<g class="o-node" style="--n-dur:3.6s;--n-delay:-.7s">' +
    '<circle cx="-30.8" cy="-84.6" r="12" fill="#6d95ff" opacity=".22"/><circle cx="-30.8" cy="-84.6" r="6.5" fill="#6d95ff"/></g>' +
    '</g>' +
    '<g transform="translate(108,0) scale(1,2.5)"><text x="0" y="3.5" font-size="10.5" letter-spacing="2" fill="rgba(167,192,255,.6)" font-weight="600">DOMAIN</text></g>' +
    '</g>' +
    '<g transform="rotate(32) scale(1,.46)">' +
    '<circle r="150" fill="none" stroke="rgba(146,162,255,.3)" stroke-width="1.2"/>' +
    '<g class="o-spin rev" style="--o-dur:34s">' +
    '<circle r="163" fill="none" stroke="none"/>' +
    '<g class="o-node" style="--n-dur:4.4s">' +
    '<circle cx="114.9" cy="96.4" r="12" fill="#33e0a6" opacity=".22"/><circle cx="114.9" cy="96.4" r="6" fill="#33e0a6"/></g>' +
    '<g class="o-node" style="--n-dur:3.4s;--n-delay:-2s">' +
    '<circle cx="-96.4" cy="114.9" r="12" fill="#33e0a6" opacity=".22"/><circle cx="-96.4" cy="114.9" r="6" fill="#33e0a6"/></g>' +
    '<g class="o-node" style="--n-dur:4.8s;--n-delay:-1s">' +
    '<circle cx="-114.9" cy="-96.4" r="12" fill="#33e0a6" opacity=".22"/><circle cx="-114.9" cy="-96.4" r="6" fill="#33e0a6"/></g>' +
    '<g class="o-node" style="--n-dur:3.8s;--n-delay:-2.8s">' +
    '<circle cx="96.4" cy="-114.9" r="12" fill="#33e0a6" opacity=".22"/><circle cx="96.4" cy="-114.9" r="6" fill="#33e0a6"/></g>' +
    '</g>' +
    '<g transform="translate(158,0) scale(1,2.174)"><text x="0" y="3.5" font-size="10.5" letter-spacing="2" fill="rgba(138,240,207,.55)" font-weight="600">ECOLOGY</text></g>' +
    '</g>' +
    '<g transform="rotate(-6) scale(1,.52)">' +
    '<circle r="210" fill="none" stroke="rgba(146,162,255,.26)" stroke-width="1.2" stroke-dasharray="2 7"/>' +
    '<g class="o-spin" style="--o-dur:48s">' +
    '<circle r="224" fill="none" stroke="none"/>' +
    '<g class="o-node" style="--n-dur:4s">' +
    '<circle cx="0" cy="210" r="12" fill="#ffb85c" opacity=".22"/><circle cx="0" cy="210" r="6" fill="#ffb85c"/></g>' +
    '<g class="o-node" style="--n-dur:4.6s;--n-delay:-1.8s">' +
    '<circle cx="-200.3" cy="64.7" r="12" fill="#ffb85c" opacity=".22"/><circle cx="-200.3" cy="64.7" r="6" fill="#ffb85c"/></g>' +
    '<g class="o-node" style="--n-dur:3.8s;--n-delay:-.9s">' +
    '<circle cx="-123.3" cy="-170" r="12" fill="#ffb85c" opacity=".22"/><circle cx="-123.3" cy="-170" r="6" fill="#ffb85c"/></g>' +
    '<g class="o-node" style="--n-dur:4.2s;--n-delay:-2.6s">' +
    '<circle cx="123.3" cy="-170" r="12" fill="#ffb85c" opacity=".22"/><circle cx="123.3" cy="-170" r="6" fill="#ffb85c"/></g>' +
    '<g class="o-node" style="--n-dur:3.5s;--n-delay:-1.2s">' +
    '<circle cx="199.7" cy="64.8" r="12" fill="#ffb85c" opacity=".22"/><circle cx="199.7" cy="64.8" r="6" fill="#ffb85c"/></g>' +
    '</g>' +
    '<g transform="translate(184,0) scale(1,1.923)"><text x="0" y="3.5" font-size="10.5" letter-spacing="2" fill="rgba(255,212,154,.55)" font-weight="600">COGNITION</text></g>' +
    '</g>' +
    '<g class="o-spin" style="--o-dur:60s">' +
    '<circle r="52" fill="none" stroke="rgba(63,214,255,.4)" stroke-width="1" stroke-dasharray="10 14"/>' +
    '</g>' +
    '<circle r="36" fill="rgba(10,17,38,.92)" stroke="rgba(63,214,255,.55)" stroke-width="1.3"/>' +
    '<g stroke="#3fd6ff" stroke-width="2.6" stroke-linecap="round" fill="none">' +
    '<path d="M-11 -8 h22 M-11 0 h22 M-11 8 h14"/>' +
    '</g>' +
    '<circle cx="7.5" cy="8" r="2.8" fill="#3fd6ff"/>' +
    '</g>' +
    '</svg>';

  var HERO_SYMS = [
    { s: "∑", x: 88, y: 15, fs: 38, d: 9,  dl: 0 },
    { s: "∫", x: 80, y: 62, fs: 30, d: 11, dl: -3 },
    { s: "π", x: 70, y: 9,  fs: 26, d: 8,  dl: -5 },
    { s: "λ", x: 94, y: 40, fs: 24, d: 10, dl: -2 },
    { s: "∇", x: 63, y: 78, fs: 28, d: 12, dl: -7 },
    { s: "θ", x: 52, y: 7,  fs: 24, d: 9,  dl: -4 },
    { s: "∞", x: 7,  y: 13, fs: 26, d: 10, dl: -6 },
    { s: "Δ", x: 14, y: 82, fs: 24, d: 11, dl: -1 },
    { s: "∂", x: 34, y: 90, fs: 22, d: 8,  dl: -8 },
    { s: "σ", x: 90, y: 70, fs: 22, d: 10, dl: -5 },
    { s: "η", x: 46, y: 28, fs: 20, d: 12, dl: -3 }
  ];

  /* 首屏漂浮公式（呼应「机器学习为什么需要数学」主线） */
  var HERO_FORMULAS = [
    ["ŷ = σ(wᵀx + b)",   5, 30, 15, 12, -2],
    ["θ* = argmin L(θ)", 24, 84, 14, 13, -6],
    ["T(n) = O(n log n)", 8, 92, 13, 11, -4],
    ["P(y | x)",         58, 7,  13, 12, -8]
  ];

  function injectHeroDeco(hero) {
    if ($(".hero-deco", hero)) return;

    var deco = el("div", "hero-deco");
    deco.style.cssText = "position:absolute;inset:0;pointer-events:none;z-index:1;overflow:visible;";

    var aurora = el("div", "hero-aurora");
    for (var i = 0; i < 3; i++) aurora.appendChild(el("i"));
    deco.appendChild(aurora);

    var canvas = document.createElement("canvas");
    canvas.id = "hero-math";
    deco.appendChild(canvas);

    deco.appendChild(el("div", "hero-floor"));
    deco.appendChild(el("div", "hero-scan"));

    if (!reducedMotion()) {
      HERO_SYMS.forEach(function (it) {
        var s = el("span", "hero-sym", it.s);
        s.style.left = it.x + "%";
        s.style.top = it.y + "%";
        s.style.fontSize = it.fs + "px";
        s.style.setProperty("--sym-dur", it.d + "s");
        s.style.setProperty("--sym-delay", it.dl + "s");
        s.style.setProperty("--sym-tw", (it.d - 3) + "s");
        deco.appendChild(s);
      });
      HERO_FORMULAS.forEach(function (it) {
        var s = el("span", "hero-sym hero-formula", it[0]);
        s.style.left = it[1] + "%";
        s.style.top = it[2] + "%";
        s.style.fontSize = it[3] + "px";
        s.style.color = "rgba(186,216,255,.42)";
        s.style.setProperty("--sym-dur", it[4] + "s");
        s.style.setProperty("--sym-delay", it[5] + "s");
        s.style.setProperty("--sym-tw", (it[4] - 4) + "s");
        deco.appendChild(s);
      });
    }

    deco.insertAdjacentHTML("beforeend", HERO_ORBIT_SVG);

    hero.insertBefore(deco, hero.firstChild);
    startHeroMath(hero, canvas);
  }

  /* ---------- 数学优化景观：等高线损失面 + 梯度下降轨迹 ---------- */
  function startHeroMath(hero, canvas) {
    var ctx = canvas.getContext && canvas.getContext("2d");
    if (!ctx) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 1, H = 1;
    var contours = null;   /* 离屏静态等高线 */
    var balls = [];
    var mouse = { x: -9999, y: -9999 };
    var running = false, raf = 0, t0 = 0;
    var MONO = '"Cascadia Mono",Consolas,Menlo,monospace';

    /* 损失函数 L(θ₁,θ₂)：全局极小 + 局部极小 + 山脊 + 轻微涟漪 */
    var PITS = [
      { x: .64, y: .58, s: .012, a: -1.00 },
      { x: .24, y: .30, s: .026, a: -0.48 },
      { x: .84, y: .22, s: .010, a: -0.30 },
      { x: .38, y: .82, s: .020, a:  0.28 }
    ];
    function loss(x, y) {
      var v = 0.03 * Math.sin(x * 9.4) * Math.cos(y * 7.1);
      for (var i = 0; i < PITS.length; i++) {
        var p = PITS[i];
        var dx = x - p.x, dy = y - p.y;
        v += p.a * Math.exp(-(dx * dx + dy * dy) / p.s);
      }
      return v;
    }
    function grad(x, y) {
      var gx = 0.03 * 9.4 * Math.cos(x * 9.4) * Math.cos(y * 7.1);
      var gy = -0.03 * 7.1 * Math.sin(x * 9.4) * Math.sin(y * 7.1);
      for (var i = 0; i < PITS.length; i++) {
        var p = PITS[i];
        var dx = x - p.x, dy = y - p.y;
        var e = p.a * Math.exp(-(dx * dx + dy * dy) / p.s);
        gx += e * (-2 * dx / p.s);
        gy += e * (-2 * dy / p.s);
      }
      return [gx, gy];
    }

    /* marching squares 生成静态等高线（离屏，只算一次） */
    function buildContours() {
      var off = document.createElement("canvas");
      off.width = Math.max(1, Math.round(W * dpr));
      off.height = Math.max(1, Math.round(H * dpr));
      var c = off.getContext("2d");
      c.setTransform(dpr, 0, 0, dpr, 0, 0);

      var NX = 88, NY = Math.max(30, Math.round(NX * H / Math.max(1, W)));
      var vals = [];
      var i, j;
      for (j = 0; j <= NY; j++) {
        for (i = 0; i <= NX; i++) vals.push(loss(i / NX, j / NY));
      }
      var lo = Infinity, hi = -Infinity;
      for (var k = 0; k < vals.length; k++) {
        if (vals[k] < lo) lo = vals[k];
        if (vals[k] > hi) hi = vals[k];
      }
      var LEVELS = 12;
      c.lineWidth = 1.1;
      for (var L = 1; L < LEVELS; L++) {
        var t = lo + (hi - lo) * L / LEVELS;
        var depth = 1 - L / LEVELS;                 /* 越接近谷底越亮 */
        var alpha = (0.05 + 0.17 * depth * depth).toFixed(3);
        /* 颜色随深度渐变：谷底青 → 中部蓝 → 高处紫 */
        var cr, cg, cb;
        if (depth > 0.66) { cr=63; cg=214; cb=255; }       /* cyan — 谷底 */
        else if (depth > 0.33) { cr=109; cg=149; cb=255; } /* blue — 中部 */
        else { cr=160; cg=139; cb=255; }                    /* violet — 高处 */
        c.strokeStyle = "rgba(" + cr + "," + cg + "," + cb + "," + alpha + ")";
        c.beginPath();
        for (j = 0; j < NY; j++) {
          for (i = 0; i < NX; i++) {
            var v00 = vals[j * (NX + 1) + i], v10 = vals[j * (NX + 1) + i + 1];
            var v01 = vals[(j + 1) * (NX + 1) + i], v11 = vals[(j + 1) * (NX + 1) + i + 1];
            var idx = (v00 > t ? 1 : 0) | (v10 > t ? 2 : 0) | (v11 > t ? 4 : 0) | (v01 > t ? 8 : 0);
            if (idx === 0 || idx === 15) continue;
            var x0 = i / NX * W, x1 = (i + 1) / NX * W;
            var y0 = j / NY * H, y1 = (j + 1) / NY * H;
            var segs = msCase(idx, t, x0, y0, v00, x1, y0, v10, x1, y1, v11, x0, y1, v01);
            for (var sIdx = 0; sIdx < segs.length; sIdx += 4) {
              c.moveTo(segs[sIdx], segs[sIdx + 1]);
              c.lineTo(segs[sIdx + 2], segs[sIdx + 3]);
            }
          }
        }
        c.stroke();
      }

      /* 谷底标注：坐标轴 + θ* */
      var g = PITS[0];
      var gx = g.x * W, gy = g.y * H;
      c.strokeStyle = "rgba(63,214,255,.34)";
      c.lineWidth = 1;
      c.setLineDash([4, 5]);
      c.beginPath();
      c.arc(gx, gy, Math.min(30, W * .05), 0, 6.2832);
      c.stroke();
      c.beginPath();
      c.moveTo(gx + 34, gy);
      c.lineTo(gx + 122, gy);
      c.moveTo(gx, gy - 26);
      c.lineTo(gx, gy - 96);
      c.stroke();
      c.setLineDash([]);
      c.fillStyle = "rgba(158,196,255,.6)";
      c.font = "600 11px " + MONO;
      c.fillText("θ₁", gx + 126, gy + 4);
      c.fillText("θ₂", gx - 8, gy - 102);
      c.fillStyle = "rgba(63,214,255,.75)";
      c.fillText("θ* = argmin L(θ)", gx + 40, gy + 18);
      c.fillStyle = "rgba(158,196,255,.5)";
      c.fillText("L(θ)", gx - 4, gy - 34);

      contours = off;
    }

    /* marching squares 单元格求边交点 */
    function msCase(idx, t, x0, y0, v00, x1, y1, v10, x2, y2, v11, x3, y3, v01) {
      function ip(ax, ay, av, bx, by, bv) {
        var f = (t - av) / (bv - av || 1e-9);
        return [ax + (bx - ax) * f, ay + (by - ay) * f];
      }
      var top = ip(x0, y0, v00, x1, y1, v10);
      var right = ip(x1, y1, v10, x2, y2, v11);
      var bottom = ip(x3, y3, v01, x2, y2, v11);
      var left = ip(x0, y0, v00, x3, y3, v01);
      function seg(p, q) { return [p[0], p[1], q[0], q[1]]; }
      switch (idx) {
        case 1: case 14: return seg(top, left);
        case 2: case 13: return seg(top, right);
        case 3: case 12: return seg(left, right);
        case 4: case 11: return seg(right, bottom);
        case 6: case 9: return seg(top, bottom);
        case 7: case 8: return seg(left, bottom);
        case 5: return seg(left, top).concat(seg(right, bottom));
        case 10: return seg(left, bottom).concat(seg(right, top));
      }
      return [];
    }

    var BALL_COLORS = ["63,214,255", "160,139,255", "109,149,255", "51,224,166", "255,184,92", "63,214,255"];
    function seedBall(i) {
      return {
        x: .05 + Math.random() * .9,
        y: .08 + Math.random() * .84,
        vx: 0, vy: 0,
        trail: [],
        life: 0,
        c: BALL_COLORS[i % BALL_COLORS.length],
        fade: 0
      };
    }

    function resize() {
      if (!canvas.isConnected) {
        window.removeEventListener("resize", resize);
        return;
      }
      var rect = hero.getBoundingClientRect();
      W = Math.max(1, rect.width);
      H = Math.max(1, rect.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      buildContours();
      balls = [];
      for (var i = 0; i < 6; i++) balls.push(seedBall(i));
      if (reducedMotion()) drawStatic();
    }

    function drawStatic() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = .9;
      ctx.drawImage(contours, 0, 0, W, H);
      ctx.globalAlpha = 1;
      balls.forEach(function (b) { dot(b, .8); });
    }

    function dot(b, a) {
      var px = b.x * W, py = b.y * H;
      ctx.fillStyle = "rgba(" + b.c + "," + (.16 * a) + ")";
      ctx.beginPath();
      ctx.arc(px, py, 9, 0, 6.2832);
      ctx.fill();
      ctx.fillStyle = "rgba(" + b.c + "," + (.95 * a) + ")";
      ctx.beginPath();
      ctx.arc(px, py, 2.6, 0, 6.2832);
      ctx.fill();
    }

    function stepBall(b) {
      var g = grad(b.x, b.y);
      var LR = .00030;
      b.vx = b.vx * .92 - g[0] * LR;
      b.vy = b.vy * .92 - g[1] * LR;

      /* 鼠标轻推：把球从指针附近缓缓推开 */
      var mx = (mouse.x / W) - b.x, my = (mouse.y / H) - b.y;
      var md = Math.sqrt(mx * mx + my * my);
      if (md < .14 && md > .0001) {
        b.vx += (mx / md) * .0009 * (1 - md / .14);
        b.vy += (my / md) * .0009 * (1 - md / .14);
      }

      b.x += b.vx;
      b.y += b.vy;
      b.life++;
      b.fade = Math.min(1, b.fade + .02);

      b.trail.push([b.x, b.y]);
      if (b.trail.length > 46) b.trail.shift();

      /* 收敛或越界：淡出并重生 */
      var speed = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
      if (b.life > 640 || speed < .000018 && b.life > 200 ||
          b.x < -.02 || b.x > 1.02 || b.y < -.02 || b.y > 1.02) {
        var idx = balls.indexOf(b);
        balls[idx] = seedBall(idx);
      }
    }

    function drawTrail(b) {
      var n = b.trail.length;
      if (n < 2) return;
      for (var i = 1; i < n; i++) {
        var a = (i / n) * .5 * b.fade;
        ctx.strokeStyle = "rgba(" + b.c + "," + a.toFixed(3) + ")";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(b.trail[i - 1][0] * W, b.trail[i - 1][1] * H);
        ctx.lineTo(b.trail[i][0] * W, b.trail[i][1] * H);
        ctx.stroke();
      }
      /* 下降方向箭头（−∇L） */
      var g = grad(b.x, b.y);
      var gl = Math.sqrt(g[0] * g[0] + g[1] * g[1]);
      if (gl > .05) {
        var px = b.x * W, py = b.y * H;
        var ux = -g[0] / gl, uy = -g[1] / gl;
        ctx.strokeStyle = "rgba(" + b.c + ",.35)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + ux * 24, py + uy * 24);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(px + ux * 24, py + uy * 24);
        ctx.lineTo(px + ux * 18 - uy * 4, py + uy * 18 + ux * 4);
        ctx.moveTo(px + ux * 24, py + uy * 24);
        ctx.lineTo(px + ux * 18 + uy * 4, py + uy * 18 - ux * 4);
        ctx.stroke();
      }
    }

    function frame(now) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      /* 等高线轻微呼吸 */
      var breathe = .82 + .18 * Math.sin((now - t0) * .00035);
      ctx.globalAlpha = breathe;
      if (contours) ctx.drawImage(contours, 0, 0, W, H);
      ctx.globalAlpha = 1;
      balls.forEach(function (b) {
        stepBall(b);
        drawTrail(b);
        dot(b, .85 * b.fade);
      });
    }

    function loop(now) {
      if (!canvas.isConnected) { running = false; return; }
      if (!document.hidden) frame(now);
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    resize();
    t0 = performance.now();

    if (!reducedMotion()) {
      hero.addEventListener("mousemove", function (ev) {
        var r = hero.getBoundingClientRect();
        mouse.x = ev.clientX - r.left;
        mouse.y = ev.clientY - r.top;
      });
      hero.addEventListener("mouseleave", function () {
        mouse.x = -9999; mouse.y = -9999;
      });
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (ens) {
          var vis = ens[0] && ens[0].isIntersecting;
          if (vis && !running) { running = true; raf = requestAnimationFrame(loop); }
          else if (!vis && running) { running = false; cancelAnimationFrame(raf); }
        }, { threshold: 0 });
        io.observe(hero);
      } else {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    }
  }

  /* ============================================================
   * 1b. 首页主视觉：内容增强
   * ============================================================ */
  function homeStats() {
    var edges = 0, sources = 0;
    D.entries.forEach(function (e) {
      var rel = (e.detail && e.detail.related) || e.related || [];
      rel.forEach(function (r) { if (entryIndex[r.to]) edges++; });
      var src = (e.detail && e.detail.sources) || e.sources || [];
      sources += src.length;
    });
    return { entries: D.entries.length, edges: edges, sources: sources, maps: 3 };
  }

  function countUp(node, target, dur) {
    if (reducedMotion()) { node.textContent = String(target); return; }
    var t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      node.textContent = String(Math.round(target * eased));
      if (p < 1 && node.isConnected) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function enhanceHome() {
    var hero = $(".home-hero");
    if (!hero || hero.dataset.tmDone) return;
    hero.dataset.tmDone = "1";

    tryRun(function () { injectHeroDeco(hero); });

    var host = $(".shell", hero) || hero;
    var h1 = $("h1", hero);

    if (h1 && h1.textContent.indexOf("选题") === 0) {
      var rest = h1.textContent.replace(/^选题[：:]\s*/, "");
      h1.textContent = "";
      h1.appendChild(el("span", "hero-kicker", "三张活地图 · 课程大作业选题"));
      h1.appendChild(document.createTextNode(rest));
    }

    var badges = el("div", "hero-badges");
    var v = D.versions && D.versions[0];
    badges.appendChild(el("span", "hero-badge dot", "《人工智能前沿与创新》课程大作业"));
    if (v && v.version) badges.appendChild(el("span", "hero-badge", "当前版本 " + v.version));
    badges.appendChild(el("span", "hero-badge", "第一阶段 · 基础原型"));
    host.insertBefore(badges, h1 && h1.parentNode === host ? h1 : host.firstChild);

    var st = homeStats();
    var stats = el("div", "hero-stats");
    var STAT_COLORS = ["#3fd6ff", "#33e0a6", "#a08bff", "#ffb85c"];
    [
      [st.entries, "知识条目"],
      [st.edges, "跨地图关联"],
      [st.sources, "来源与依据"],
      [st.maps, "张关联地图"]
    ].forEach(function (pair, i) {
      var s = el("div", "hero-stat");
      s.style.setProperty("--stat-c", STAT_COLORS[i % STAT_COLORS.length]);
      var b = el("b", null, "0");
      b.dataset.target = String(pair[0]);
      s.appendChild(b);
      s.appendChild(el("span", null, pair[1]));
      stats.appendChild(s);
    });
    host.appendChild(stats);

    var actions = el("div", "hero-actions");
    var a1 = el("a", "hbtn solid", "从领域地图开始");
    a1.href = "#/domain";
    var a2 = el("button", "hbtn ghost", "查看条目关联总览");
    a2.type = "button";
    a2.addEventListener("click", function () {
      var t = document.getElementById("tm-graph");
      if (t) t.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    });
    var a3 = el("a", "hbtn ghost", "反馈与建议");
    a3.href = "#/feedback";
    actions.appendChild(a1); actions.appendChild(a2); actions.appendChild(a3);
    host.appendChild(actions);

    var seen = false;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && !seen) {
          seen = true;
          $$(".hero-stat b", hero).forEach(function (b) {
            countUp(b, parseInt(b.dataset.target, 10) || 0, 700);
          });
          io.disconnect();
        }
      });
    }, { threshold: 0.3 });
    io.observe(stats);

    $$(".card-grid .entry-card").forEach(function (c, i) {
      c.dataset.index = String(i + 1).padStart(2, "0");
    });
  }

  /* ============================================================
   * 1c. 全站星点
   * ============================================================ */
  function injectStars() {
    if (reducedMotion() || $(".tm-star")) return;
    var n = 26;
    for (var i = 0; i < n; i++) {
      var s = el("i", "tm-star");
      var sz = (1.4 + Math.random() * 2.2).toFixed(1);
      s.style.width = sz + "px";
      s.style.height = sz + "px";
      s.style.left = (Math.random() * 100).toFixed(2) + "%";
      s.style.top = (Math.random() * 100).toFixed(2) + "%";
      s.style.setProperty("--tw-dur", (3 + Math.random() * 4).toFixed(1) + "s");
      s.style.setProperty("--tw-delay", (-Math.random() * 6).toFixed(1) + "s");
      document.body.appendChild(s);
    }
  }

  /* ============================================================
   * 2. 页面主题带：标题区装饰 + 数学/算法元素 + 实时内容结构
   * ============================================================ */
  var BAND_SYMS = {
    domain: [
      ["∑", 87, 8, 40, 9, 0], ["∫", 6, 34, 30, 11, -3], ["π", 78, 66, 26, 8, -5],
      ["λ", 3, 78, 24, 10, -2], ["∇", 70, 18, 26, 12, -7], ["θ", 92, 80, 20, 9, -4]
    ],
    ecology: [
      ["⇒", 88, 12, 30, 9, 0], ["⇄", 5, 40, 26, 11, -3], ["∪", 80, 70, 26, 8, -5],
      ["⊂", 3, 80, 24, 10, -2], ["∅", 90, 45, 22, 12, -7]
    ],
    cognition: [
      ["⊨", 88, 10, 30, 9, 0], ["¬", 5, 36, 28, 11, -3], ["∧", 80, 66, 26, 8, -5],
      ["∨", 3, 78, 26, 10, -2], ["∴", 91, 82, 22, 12, -7], ["∀", 70, 16, 22, 9, -4]
    ],
    updates: [
      ["⟳", 88, 12, 30, 10, 0], ["Δ", 5, 38, 26, 11, -3], ["→", 82, 72, 26, 9, -5]
    ],
    feedback: [
      ["✎", 88, 12, 28, 10, 0], ["⇄", 5, 40, 26, 11, -3], ["✓", 84, 74, 24, 9, -5]
    ]
  };

  var BAND_SVGS = {
    domain:
      '<svg class="band-svg" viewBox="0 0 900 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs>' +
      '<linearGradient id="bd-d1" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="rgba(109,149,255,0)"/>' +
      '<stop offset=".4" stop-color="rgba(63,214,255,.5)"/>' +
      '<stop offset=".7" stop-color="rgba(160,139,255,.45)"/>' +
      '<stop offset="1" stop-color="rgba(109,149,255,0)"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<g stroke="rgba(109,149,255,.10)" stroke-width="1" fill="none">' +
      '<path d="M0 42 H900 M0 95 H900 M0 148 H900 M120 0 V190 M300 0 V190 M480 0 V190 M660 0 V190 M840 0 V190"/>' +
      '</g>' +
      '<path d="M-20 95 Q 60 15 140 95 T 300 95 T 460 95 T 620 95 T 780 95 T 940 95" fill="none" stroke="url(#bd-d1)" stroke-width="2.2"/>' +
      '<path d="M-20 150 C 150 150 210 40 380 40 S 600 150 940 58" fill="none" stroke="rgba(63,214,255,.22)" stroke-width="1.4" stroke-dasharray="1 6"/>' +
      '<path d="M250 190 Q 450 -28 650 190" fill="none" stroke="rgba(160,139,255,.18)" stroke-width="1.3"/>' +
      '<path d="M-20 60 C 200 60 300 130 500 110 S 750 70 940 80" fill="none" stroke="rgba(51,224,166,.15)" stroke-width="1.2"/>' +
      '<circle cx="300" cy="95" r="3" fill="rgba(63,214,255,.6)"><animate attributeName="r" values="2.5;5;2.5" dur="3s" repeatCount="indefinite"/></circle>' +
      '<circle cx="620" cy="95" r="3" fill="rgba(160,139,255,.6)"><animate attributeName="r" values="2.5;5;2.5" dur="3s" repeatCount="indefinite" begin="-1.5s"/></circle>' +
      '<g font-family="Consolas,Menlo,monospace" font-weight="600" font-size="12" fill="rgba(167,192,255,.45)">' +
      '<text x="600" y="36">f(x) = ax + b</text>' +
      '<text x="660" y="132">O(n log n)</text>' +
      '<text x="300" y="172">A·x = λ·x</text>' +
      '</g>' +
      '</svg>',
    ecology:
      '<svg class="band-svg" viewBox="0 0 900 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs>' +
      '<linearGradient id="bd-e1" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="rgba(51,224,166,0)"/>' +
      '<stop offset=".4" stop-color="rgba(51,224,166,.5)"/>' +
      '<stop offset=".7" stop-color="rgba(63,214,255,.4)"/>' +
      '<stop offset="1" stop-color="rgba(51,224,166,0)"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<path d="M-20 95 C 120 95 190 30 330 30 S 520 58 660 40 S 860 26 940 30" fill="none" stroke="url(#bd-e1)" stroke-width="2"/>' +
      '<path d="M-20 95 C 140 95 210 152 350 152 S 540 118 700 140 S 880 162 940 152" fill="none" stroke="rgba(51,224,166,.26)" stroke-width="1.5"/>' +
      '<path d="M-20 95 C 160 95 260 95 420 95 S 640 95 940 95" fill="none" stroke="rgba(109,149,255,.28)" stroke-width="1.4"/>' +
      '<path d="M-20 70 C 200 70 320 120 500 100 S 760 60 940 70" fill="none" stroke="rgba(63,214,255,.14)" stroke-width="1.2"/>' +
      '<g fill="rgba(51,224,166,.5)">' +
      '<circle cx="330" cy="30" r="3.5"><animate attributeName="opacity" values=".4;1;.4" dur="2.5s" repeatCount="indefinite"/></circle>' +
      '<circle cx="660" cy="40" r="2.8"><animate attributeName="opacity" values=".4;1;.4" dur="2.5s" repeatCount="indefinite" begin="-1s"/></circle>' +
      '<circle cx="350" cy="152" r="3.2"/>' +
      '<circle cx="700" cy="140" r="2.8"><animate attributeName="opacity" values=".4;1;.4" dur="3s" repeatCount="indefinite" begin="-2s"/></circle>' +
      '<circle cx="420" cy="95" r="3" fill="rgba(63,214,255,.5)"><animate attributeName="r" values="2;4;2" dur="2s" repeatCount="indefinite"/></circle>' +
      '<circle cx="840" cy="95" r="2.4"/>' +
      '</g>' +
      '<g font-family="Consolas,Menlo,monospace" font-weight="600" font-size="12" fill="rgba(138,240,207,.45)">' +
      '<text x="600" y="34">G = (V, E)</text>' +
      '<text x="640" y="162">argmax P(y|x)</text>' +
      '</g>' +
      '</svg>',
    cognition:
      '<svg class="band-svg" viewBox="0 0 900 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs>' +
      '<linearGradient id="bd-c1" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="rgba(255,184,92,0)"/>' +
      '<stop offset=".4" stop-color="rgba(255,184,92,.5)"/>' +
      '<stop offset=".7" stop-color="rgba(160,139,255,.4)"/>' +
      '<stop offset="1" stop-color="rgba(255,184,92,0)"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<g stroke="url(#bd-c1)" stroke-width="1.3" fill="none" opacity=".6">' +
      '<path d="M150 50 C 300 30 300 70 450 40 M150 50 C 300 60 300 130 450 105 M150 95 C 300 90 300 40 450 40 M150 95 C 300 110 300 150 450 150 M150 140 C 300 140 300 115 450 105 M150 140 C 300 160 300 165 450 150"/>' +
      '<path d="M450 40 C 600 30 600 60 750 60 M450 40 C 600 55 600 100 750 100 M450 105 C 600 90 600 62 750 60 M450 105 C 600 115 600 145 750 135 M450 150 C 600 155 600 140 750 135"/>' +
      '</g>' +
      '<g stroke="rgba(160,139,255,.14)" stroke-width="1" fill="none">' +
      '<path d="M150 50 C 300 30 300 70 450 40 M150 50 C 300 60 300 130 450 105 M150 95 C 300 90 300 40 450 40 M150 95 C 300 110 300 150 450 150 M150 140 C 300 140 300 115 450 105 M150 140 C 300 160 300 165 450 150"/>' +
      '</g>' +
      '<g>' +
      '<circle cx="150" cy="50" r="4.5" fill="rgba(255,184,92,.6)"><animate attributeName="r" values="3;5;3" dur="2.5s" repeatCount="indefinite"/></circle>' +
      '<circle cx="150" cy="95" r="4.5" fill="rgba(255,184,92,.6)"><animate attributeName="r" values="3;5;3" dur="2.5s" repeatCount="indefinite" begin="-1s"/></circle>' +
      '<circle cx="150" cy="140" r="4.5" fill="rgba(255,184,92,.6)"><animate attributeName="r" values="3;5;3" dur="2.5s" repeatCount="indefinite" begin="-2s"/></circle>' +
      '<circle cx="450" cy="40" r="5" fill="rgba(160,139,255,.55)"><animate attributeName="opacity" values=".4;1;.4" dur="2s" repeatCount="indefinite"/></circle>' +
      '<circle cx="450" cy="105" r="5" fill="rgba(160,139,255,.55)"/>' +
      '<circle cx="450" cy="150" r="5" fill="rgba(160,139,255,.55)"><animate attributeName="opacity" values=".4;1;.4" dur="2s" repeatCount="indefinite" begin="-1s"/></circle>' +
      '<circle cx="750" cy="60" r="4" fill="rgba(63,214,255,.55)"><animate attributeName="r" values="3;5;3" dur="3s" repeatCount="indefinite"/></circle>' +
      '<circle cx="750" cy="100" r="4" fill="rgba(63,214,255,.55)"/>' +
      '<circle cx="750" cy="135" r="4" fill="rgba(63,214,255,.55)"><animate attributeName="r" values="3;5;3" dur="3s" repeatCount="indefinite" begin="-1.5s"/></circle>' +
      '</g>' +
      '<g font-family="Consolas,Menlo,monospace" font-weight="600" font-size="12" fill="rgba(255,212,154,.45)">' +
      '<text x="600" y="34">P(A|B) = P(B|A)·P(A)/P(B)</text>' +
      '<text x="620" y="162">h(x) = sign(wᵀx)</text>' +
      '</g>' +
      '</svg>',
    updates:
      '<svg class="band-svg" viewBox="0 0 900 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs>' +
      '<linearGradient id="bd-u1" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="rgba(160,139,255,0)"/>' +
      '<stop offset=".3" stop-color="rgba(160,139,255,.5)"/>' +
      '<stop offset=".6" stop-color="rgba(63,214,255,.4)"/>' +
      '<stop offset="1" stop-color="rgba(160,139,255,0)"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<path d="M-20 95 H940" fill="none" stroke="url(#bd-u1)" stroke-width="2"/>' +
      '<g fill="rgba(160,139,255,.6)">' +
      '<circle cx="120" cy="95" r="4"><animate attributeName="r" values="3;5;3" dur="2.5s" repeatCount="indefinite"/></circle>' +
      '<circle cx="300" cy="95" r="5"><animate attributeName="r" values="3.5;6;3.5" dur="2.5s" repeatCount="indefinite" begin="-.5s"/></circle>' +
      '<circle cx="480" cy="95" r="4"><animate attributeName="r" values="3;5;3" dur="2.5s" repeatCount="indefinite" begin="-1s"/></circle>' +
      '<circle cx="660" cy="95" r="5"><animate attributeName="r" values="3.5;6;3.5" dur="2.5s" repeatCount="indefinite" begin="-1.5s"/></circle>' +
      '<circle cx="840" cy="95" r="4"><animate attributeName="r" values="3;5;3" dur="2.5s" repeatCount="indefinite" begin="-2s"/></circle>' +
      '</g>' +
      '<g stroke="rgba(63,214,255,.22)" stroke-width="1">' +
      '<path d="M120 95 V55 M300 95 V45 M480 95 V60 M660 95 V42 M840 95 V58"/>' +
      '</g>' +
      '<g fill="rgba(63,214,255,.4)">' +
      '<circle cx="120" cy="55" r="2"/><circle cx="300" cy="45" r="2"/><circle cx="480" cy="60" r="2"/>' +
      '<circle cx="660" cy="42" r="2"/><circle cx="840" cy="58" r="2"/>' +
      '</g>' +
      '<g font-family="Consolas,Menlo,monospace" font-weight="600" font-size="12" fill="rgba(200,186,255,.5)">' +
      '<text x="600" y="70">vₙ = vₙ₋₁ + Δ</text>' +
      '<text x="280" y="150">t → t + Δt</text>' +
      '</g>' +
      '</svg>',
    feedback:
      '<svg class="band-svg" viewBox="0 0 900 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs>' +
      '<linearGradient id="bd-f1" x1="0" y1="0" x2="1" y2="0">' +
      '<stop offset="0" stop-color="rgba(63,214,255,0)"/>' +
      '<stop offset=".4" stop-color="rgba(63,214,255,.5)"/>' +
      '<stop offset=".7" stop-color="rgba(109,149,255,.4)"/>' +
      '<stop offset="1" stop-color="rgba(63,214,255,0)"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<g fill="rgba(63,214,255,.3)">' +
      '<rect x="80" y="75" width="7" height="40" rx="3.5"><animate attributeName="height" values="30;50;30" dur="1.8s" repeatCount="indefinite"/><animate attributeName="y" values="80;70;80" dur="1.8s" repeatCount="indefinite"/></rect>' +
      '<rect x="110" y="55" width="7" height="80" rx="3.5"><animate attributeName="height" values="70;90;70" dur="1.8s" repeatCount="indefinite" begin="-.3s"/><animate attributeName="y" values="60;50;60" dur="1.8s" repeatCount="indefinite" begin="-.3s"/></rect>' +
      '<rect x="140" y="68" width="7" height="54" rx="3.5"><animate attributeName="height" values="44;64;44" dur="2s" repeatCount="indefinite" begin="-.6s"/><animate attributeName="y" values="73;63;73" dur="2s" repeatCount="indefinite" begin="-.6s"/></rect>' +
      '<rect x="170" y="45" width="7" height="100" rx="3.5"><animate attributeName="height" values="90;110;90" dur="1.8s" repeatCount="indefinite" begin="-.9s"/><animate attributeName="y" values="50;40;50" dur="1.8s" repeatCount="indefinite" begin="-.9s"/></rect>' +
      '<rect x="200" y="62" width="7" height="66" rx="3.5"><animate attributeName="height" values="56;76;56" dur="2s" repeatCount="indefinite" begin="-1.2s"/><animate attributeName="y" values="67;57;67" dur="2s" repeatCount="indefinite" begin="-1.2s"/></rect>' +
      '<rect x="640" y="62" width="7" height="66" rx="3.5" fill="rgba(109,149,255,.3)"><animate attributeName="height" values="56;76;56" dur="2s" repeatCount="indefinite"/><animate attributeName="y" values="67;57;67" dur="2s" repeatCount="indefinite"/></rect>' +
      '<rect x="670" y="45" width="7" height="100" rx="3.5" fill="rgba(109,149,255,.3)"><animate attributeName="height" values="90;110;90" dur="1.8s" repeatCount="indefinite" begin="-.3s"/><animate attributeName="y" values="50;40;50" dur="1.8s" repeatCount="indefinite" begin="-.3s"/></rect>' +
      '<rect x="700" y="68" width="7" height="54" rx="3.5" fill="rgba(109,149,255,.3)"><animate attributeName="height" values="44;64;44" dur="2s" repeatCount="indefinite" begin="-.6s"/><animate attributeName="y" values="73;63;73" dur="2s" repeatCount="indefinite" begin="-.6s"/></rect>' +
      '<rect x="730" y="55" width="7" height="80" rx="3.5" fill="rgba(109,149,255,.3)"><animate attributeName="height" values="70;90;70" dur="1.8s" repeatCount="indefinite" begin="-.9s"/><animate attributeName="y" values="60;50;60" dur="1.8s" repeatCount="indefinite" begin="-.9s"/></rect>' +
      '<rect x="760" y="75" width="7" height="40" rx="3.5" fill="rgba(109,149,255,.3)"><animate attributeName="height" values="30;50;30" dur="1.8s" repeatCount="indefinite" begin="-1.2s"/><animate attributeName="y" values="80;70;80" dur="1.8s" repeatCount="indefinite" begin="-1.2s"/></rect>' +
      '</g>' +
      '<path d="M-20 95 Q 60 55 140 95 T 300 95 T 460 95 T 620 95 T 780 95 T 940 95" fill="none" stroke="url(#bd-f1)" stroke-width="2"/>' +
      '<g font-family="Consolas,Menlo,monospace" font-weight="600" font-size="12" fill="rgba(167,220,255,.45)">' +
      '<text x="600" y="40">L = Σ (y − ŷ)²</text>' +
      '<text x="260" y="158">ŷ = f(x; θ)</text>' +
      '</g>' +
      '</svg>'
  };

  function stripNodeClickable(node, cat) {
    node.addEventListener("click", function () {
      var heads = $$(".section-h", main);
      for (var i = 0; i < heads.length; i++) {
        if (heads[i].textContent === cat) {
          heads[i].scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
          heads[i].classList.remove("tm-pulse");
          void heads[i].offsetWidth;
          heads[i].classList.add("tm-pulse");
          break;
        }
      }
    });
  }

  function buildBandStrip(view) {
    var strip = el("div", "tm-band-strip");
    var label = el("span", "strip-label");
    strip.appendChild(label);

    if (MAP_VIEWS[view]) {
      label.textContent = "本页结构";
      var cats = [];
      D.entries.forEach(function (e) {
        if (e.map === view && cats.indexOf(e.category) < 0) cats.push(e.category);
      });
      cats.forEach(function (cat, idx) {
        if (idx) strip.appendChild(el("span", "strip-link"));
        var n = D.entries.filter(function (e) {
          return e.map === view && e.category === cat;
        }).length;
        var node = el("button", "strip-node");
        node.type = "button";
        node.title = "跳转到「" + cat + "」分类";
        node.appendChild(document.createTextNode(cat + " "));
        node.appendChild(el("b", null, String(n)));
        stripNodeClickable(node, cat);
        strip.appendChild(node);
      });
    } else if (view === "updates") {
      label.textContent = "版本轨迹";
      (D.versions || []).forEach(function (v, idx) {
        if (idx) strip.appendChild(el("span", "strip-link"));
        var node = el("button", "strip-node");
        node.type = "button";
        node.title = "展开并跳转到 " + v.version;
        node.appendChild(document.createTextNode(v.version + " "));
        node.appendChild(el("b", null, (v.date || "").slice(5)));
        node.addEventListener("click", function () {
          var cards = $$(".version-card");
          var card = cards[idx];
          if (!card) return;
          var head = $(".version-head", card);
          if (head) {
            /* 若未展开则先展开 */
            if (head.getAttribute("aria-expanded") !== "true") head.click();
          }
          card.scrollIntoView({ block: "center", behavior: reducedMotion() ? "auto" : "smooth" });
          card.classList.remove("tm-pulse");
          void card.offsetWidth;
          card.classList.add("tm-pulse");
        });
        strip.appendChild(node);
      });
    } else if (view === "feedback") {
      label.textContent = "快捷操作";
      var acts = [
        ["提交反馈", function () {
          var panel = $(".fb-panel");
          if (panel) {
            panel.scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
            var ta = $("textarea", panel);
            if (ta) setTimeout(function () { ta.focus(); }, reducedMotion() ? 0 : 400);
          }
        }],
        ["查看已有", function () {
          var list = $(".fb-layout > section:last-child");
          if (!list) list = $(".fb-layout section[aria-label='已有反馈']");
          if (list) list.scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
        }],
        ["按状态筛选", function () {
          var sel = $(".fb-filters select");
          if (sel) {
            sel.scrollIntoView({ block: "center", behavior: reducedMotion() ? "auto" : "smooth" });
            setTimeout(function () { sel.focus(); }, reducedMotion() ? 0 : 400);
          }
        }]
      ];
      acts.forEach(function (act, idx) {
        if (idx) strip.appendChild(el("span", "strip-link"));
        var node = el("button", "strip-node");
        node.type = "button";
        node.title = act[0];
        node.appendChild(document.createTextNode(act[0]));
        node.addEventListener("click", act[1]);
        strip.appendChild(node);
      });
    }
    return strip;
  }

  function enhancePageBand(view) {
    if (view === "home") return;
    var shell = document.getElementById("tm-shell");
    if (!shell) return;
    if ($(".tm-page-band", shell)) return;
    var title = $(".page-title", shell);
    if (!title) return;
    var lede = $(".page-lede", shell);
    var note = $(".map-note", shell);

    var band = el("div", "tm-page-band");
    band.dataset.view = view;
    shell.insertBefore(band, title);
    band.appendChild(title);
    if (lede) band.appendChild(lede);
    if (note) band.appendChild(note);

    /* 背景纹样（按页面主题） */
    if (BAND_SVGS[view]) band.insertAdjacentHTML("afterbegin", BAND_SVGS[view]);

    /* 浮动数学 / 算法符文 */
    if (!reducedMotion() && BAND_SYMS[view]) {
      BAND_SYMS[view].forEach(function (it) {
        var s = el("span", "band-sym", it[0]);
        s.style.left = it[1] + "%";
        s.style.top = it[2] + "%";
        s.style.fontSize = it[3] + "px";
        s.style.setProperty("--sym-dur", it[4] + "s");
        s.style.setProperty("--sym-delay", it[5] + "s");
        band.appendChild(s);
      });
    }

    /* 实时内容结构条（数据驱动） */
    band.appendChild(buildBandStrip(view));
  }

  /* ============================================================
   * 3. 全局目录（左侧抽屉，Ctrl+K）
   * ============================================================ */
  var Toc = (function () {
    var drawer = null, overlay = null, btn = null;
    var isOpen = false, lastFocus = null;

    function statusColor(st) {
      if (!st) return "#8fa0cc";
      if (st.indexOf("待") === 0) return "#ffb85c";
      return "#33e0a6";
    }

    function pageItem(def, current) {
      var wrap = el("a", "toc-item toc-page" + (current ? " current" : ""));
      wrap.href = "#/" + def[0];
      var dot = el("span", "ti-dot");
      dot.style.setProperty("--ti-c", def[2]);
      wrap.appendChild(dot);
      var info = el("span", "ti-info");
      info.appendChild(el("span", "ti-name", def[1]));
      if (def[3]) info.appendChild(el("span", "ti-desc", def[3]));
      wrap.appendChild(info);
      var n = D.entries.filter(function (e) { return e.map === def[0]; }).length;
      wrap.appendChild(el("span", "toc-badge", n ? n + " 条" : ""));
      return wrap;
    }

    function entryItem(e) {
      var b = el("button", "toc-item toc-entry");
      b.type = "button";
      var dot = el("span", "ti-dot");
      dot.style.setProperty("--ti-c", statusColor(e.status));
      b.appendChild(dot);
      b.appendChild(el("span", "ti-name", e.name));
      var rel = (e.detail && e.detail.related) || e.related || [];
      b.appendChild(el("span", "toc-badge", (e.status || "") + (rel.length ? " · " + rel.length + " 关联" : "")));
      b.addEventListener("click", function () {
        close();
        openEntryById(e.id);
      });
      return b;
    }

    function categoryHeader(cat, count, mapAccent) {
      var h = el("div", "toc-cat-head");
      h.style.setProperty("--ti-c", mapAccent);
      h.appendChild(el("span", "toc-cat-bar"));
      h.appendChild(el("span", "toc-cat-name", cat));
      h.appendChild(el("span", "toc-cat-count", String(count)));
      return h;
    }

    function buildBody() {
      var body = $(".toc-body", drawer);
      body.textContent = "";
      var view = currentView();

      /* —— 页面导航 —— */
      var secP = el("div", "toc-sec");
      secP.appendChild(el("h3", null, "页面导航"));
      PAGE_DEFS.forEach(function (def) {
        secP.appendChild(pageItem(def, def[0] === view));
      });
      body.appendChild(secP);

      /* —— 三张地图：每张地图按分类分组 —— */
      var MAP_META = {
        domain:   { name: "领域地图", accent: "#6d95ff" },
        ecology:  { name: "生态地图", accent: "#33e0a6" },
        cognition:{ name: "认知地图", accent: "#ffb85c" }
      };
      Object.keys(MAP_META).forEach(function (mid) {
        var meta = MAP_META[mid];
        var list = D.entries.filter(function (e) { return e.map === mid; });
        if (!list.length) return;
        var sec = el("div", "toc-sec toc-map");
        sec.appendChild(el("h3", "toc-map-h", meta.name + " · " + list.length + " 条"));
        sec.style.setProperty("--map-accent", meta.accent);

        /* 按分类分组 */
        var cats = [];
        list.forEach(function (e) {
          if (cats.indexOf(e.category) < 0) cats.push(e.category);
        });
        cats.forEach(function (cat) {
          var catList = list.filter(function (e) { return e.category === cat; });
          sec.appendChild(categoryHeader(cat, catList.length, meta.accent));
          catList.forEach(function (e) { sec.appendChild(entryItem(e)); });
        });
        body.appendChild(sec);
      });

      /* —— 更新记录 —— */
      if (D.versions && D.versions.length) {
        var secV = el("div", "toc-sec");
        secV.appendChild(el("h3", null, "更新记录 · " + D.versions.length + " 版"));
        D.versions.forEach(function (v) {
          var a = el("a", "toc-item");
          a.href = "#/updates";
          var dot = el("span", "ti-dot");
          dot.style.setProperty("--ti-c", "#a08bff");
          a.appendChild(dot);
          a.appendChild(el("span", "ti-name", v.version + " · " + (v.summary || "").slice(0, 24) + (v.summary && v.summary.length > 24 ? "…" : "")));
          a.appendChild(el("span", "toc-badge", v.date || ""));
          secV.appendChild(a);
        });
        body.appendChild(secV);
      }
    }

    function items() { return $$(".toc-item", drawer); }

    function open() {
      if (isOpen) return;
      isOpen = true;
      lastFocus = document.activeElement;
      var panelOpen = !document.getElementById("detail-panel").hidden;
      if (panelOpen) document.getElementById("detail-close").click();
      buildBody();
      overlay.classList.add("open");
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      var first = items()[0];
      if (first) first.focus();
    }

    function close() {
      if (!isOpen) return;
      isOpen = false;
      overlay.classList.remove("open");
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function inject() {
      if (drawer) return;
      var top = $(".top-inner");
      if (!top) return;

      btn = document.createElement("button");
      btn.id = "tm-toc-btn";
      btn.type = "button";
      btn.setAttribute("aria-haspopup", "dialog");
      btn.setAttribute("aria-label", "打开整体目录");
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 6h16M4 12h10M4 18h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>' +
        '<span class="lbl">目录</span><kbd>Ctrl K</kbd>';
      btn.addEventListener("click", open);

      var nav = $(".site-nav", top);
      top.insertBefore(btn, nav);

      overlay = el("div");
      overlay.id = "tm-toc-overlay";
      overlay.addEventListener("click", close);

      drawer = el("aside");
      drawer.id = "tm-toc";
      drawer.setAttribute("role", "dialog");
      drawer.setAttribute("aria-modal", "true");
      drawer.setAttribute("aria-label", "整体目录");
      drawer.setAttribute("aria-hidden", "true");
      var head = el("div", "toc-head");
      head.appendChild(el("h2", null, "整体目录"));
      head.appendChild(el("span", "toc-kbd", "Ctrl K"));
      var x = el("button", "toc-close", "✕");
      x.type = "button";
      x.setAttribute("aria-label", "关闭目录");
      x.addEventListener("click", close);
      head.appendChild(x);
      drawer.appendChild(head);
      drawer.appendChild(el("div", "toc-body"));
      var foot = el("div", "toc-foot");
      foot.innerHTML = "<span><kbd>↑</kbd><kbd>↓</kbd> 选择</span><span><kbd>Enter</kbd> 跳转</span><span><kbd>Esc</kbd> 关闭</span>";
      drawer.appendChild(foot);

      document.body.appendChild(overlay);
      document.body.appendChild(drawer);

      /* 键盘操作 */
      document.addEventListener("keydown", function (e) {
        if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
          e.preventDefault();
          isOpen ? close() : open();
          return;
        }
        if (!isOpen) return;
        if (e.key === "Escape") { e.preventDefault(); close(); return; }
        var list = items();
        if (!list.length) return;
        var idx = list.indexOf(document.activeElement);
        if (e.key === "ArrowDown") {
          e.preventDefault();
          list[(idx + 1 + list.length) % list.length].focus();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          list[(idx - 1 + list.length) % list.length].focus();
        } else if (e.key === "Home") {
          e.preventDefault(); list[0].focus();
        } else if (e.key === "End") {
          e.preventDefault(); list[list.length - 1].focus();
        } else if (e.key === "Tab") {
          /* 简易焦点圈闭 */
          var first = list[0], last = list[list.length - 1];
          if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
          else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        }
      });

      /* 目录打开期间切换页面：重建内容 */
      window.addEventListener("hashchange", function () {
        if (isOpen) buildBody();
      });
    }

    return { inject: inject, open: open, close: close, isOpen: function () { return isOpen; } };
  })();

  /* ============================================================
   * 0c. 路由切换过渡：每个界面一种「数学 / 算法」动画
   *    home 梯度下降折线 · domain 数阵列雨 · ecology 图网络生长
   *    cognition 几何作图 · updates 时间轴扫描 · feedback 波形采样
   * ============================================================ */
  var Trans = (function () {
    var cv = null, ctx = null, anim = null;

    /* 每个界面 2–3 色（主 / 辅 / 强调），让过渡更绚烂 */
    var VIEW_COLORS = {
      home:      ["63,214,255", "160,139,255", "109,149,255"],
      domain:    ["109,149,255", "63,214,255", "167,192,255"],
      ecology:   ["51,224,166", "63,214,255", "138,240,207"],
      cognition: ["255,184,92", "160,139,255", "255,212,154"],
      updates:   ["160,139,255", "63,214,255", "200,186,255"],
      feedback:  ["63,214,255", "109,149,255", "190,220,255"]
    };
    function vcol(view, idx) {
      var arr = VIEW_COLORS[view] || VIEW_COLORS.home;
      return arr[idx % arr.length];
    }
    var MONO = '"Cascadia Mono",Consolas,Menlo,monospace';

    function inject() {
      if (document.getElementById("tm-trans")) return;
      cv = document.createElement("canvas");
      cv.id = "tm-trans";
      cv.setAttribute("aria-hidden", "true");
      document.body.appendChild(cv);
      ctx = cv.getContext && cv.getContext("2d");
    }

    /* 背景径向渐变：给过渡一个柔和的色彩底色 */
    function drawBgGradient(view, p, W, H) {
      var c0 = vcol(view, 0), c1 = vcol(view, 1);
      var cx = W * (.3 + .4 * p), cy = H * (.4 + .15 * Math.sin(p * 3.14));
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .7);
      var a = (.10 + .06 * Math.sin(p * 3.14)).toFixed(3);
      g.addColorStop(0, "rgba(" + c0 + "," + a + ")");
      g.addColorStop(.5, "rgba(" + c1 + "," + (.04 * (1 - p)).toFixed(3) + ")");
      g.addColorStop(1, "rgba(6,10,24,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }

    /* 闪光粒子：在动画中后段散布小星点 */
    function drawSparkles(view, p, W, H, now) {
      if (p < .2 || p > .92) return;
      var c0 = vcol(view, 0), c2 = vcol(view, 2);
      var n = 14;
      ctx.shadowBlur = 8;
      for (var i = 0; i < n; i++) {
        var seed = i * 137.5 + (view.charCodeAt(0) || 0);
        var rx = prand(seed) * W, ry = prand(seed * 2.1) * H;
        var delay = i / n * .4;
        var lp = Math.max(0, Math.min(1, (p - .2 - delay) / .5));
        if (lp <= 0 || lp >= 1) continue;
        var tw = .5 + .5 * Math.sin(now * .008 + i * 1.7);
        var a = (lp * (1 - lp) * 4 * tw * .7).toFixed(3);
        var sz = (1.5 + prand(seed * 3.3) * 2.5) * lp;
        var col = i % 3 === 0 ? c2 : c0;
        ctx.fillStyle = "rgba(" + col + "," + a + ")";
        ctx.beginPath();
        ctx.arc(rx, ry, sz, 0, 6.2832);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    }

    /* 多行公式水印 */
    function drawFormulas(view, p, W, H) {
      var FORMULAS = {
        home:      [["θ ← θ − η·∇L(θ)", .06, .18], ["L(θ) → min", .72, .84], ["ŷ = σ(wᵀx+b)", .82, .16]],
        domain:    [["f(x) = ax + b", .06, .12], ["O(n log n)", .80, .88], ["A·x = λ·x", .14, .82]],
        ecology:   [["G = (V, E)", .06, .12], ["argmax P(y|x)", .72, .86], ["|V| + |E|", .88, .22]],
        cognition: [["P(A|B)=P(B|A)P(A)/P(B)", .06, .10], ["h(x)=sign(wᵀx)", .60, .86], ["⊨ ⊢ ⇔", .90, .20]],
        updates:   [["vₙ = vₙ₋₁ + Δ", .06, .14], ["t → t + Δt", .74, .82], ["Σ Δᵢ = vₙ", .12, .86]],
        feedback:  [["L = Σ(y−ŷ)²", .06, .14], ["ŷ = f(x;θ)", .76, .84], ["∂L/∂θ", .90, .20]]
      };
      var list = FORMULAS[view] || FORMULAS.home;
      var c1 = vcol(view, 1);
      ctx.font = "600 13px " + MONO;
      list.forEach(function (f, i) {
        var delay = i * .12;
        var fp = Math.max(0, Math.min(1, (p - delay) / .4));
        if (fp <= 0) return;
        var a = (fp * (p < .78 ? 1 : Math.max(0, 1 - (p - .78) / .22)) * .65).toFixed(3);
        ctx.fillStyle = "rgba(" + c1 + "," + a + ")";
        ctx.fillText(f[0], W * f[1], H * f[2]);
      });
    }

    function prand(s) {
      var x = Math.sin(s) * 43758.5453;
      return x - Math.floor(x);
    }

    function circOf(t) {
      var ax = t[0].x, ay = t[0].y, bx = t[1].x, by = t[1].y, cx = t[2].x, cy = t[2].y;
      var d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
      if (Math.abs(d) < 1e-6) return null;
      var ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d;
      var uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d;
      return { x: ux, y: uy, r: Math.sqrt((ux - ax) * (ux - ax) + (uy - ay) * (uy - ay)) };
    }

    function buildState(view, W, H) {
      var st = {}, i;
      if (view === "domain") {
        st.cols = [];
        var n = Math.max(10, Math.round(W / 90));
        for (i = 0; i < n; i++) {
          st.cols.push({
            x: (i + .5) * W / n,
            speed: .5 + Math.random() * .9,
            seed: Math.random() * 1000
          });
        }
      } else if (view === "ecology") {
        st.nodes = [];
        for (i = 0; i < 18; i++) {
          st.nodes.push({
            x: W * (.06 + Math.random() * .88),
            y: H * (.14 + Math.random() * .72),
            r: 2.5 + Math.random() * 2.5
          });
        }
        st.edges = [];
        st.nodes.forEach(function (a, ai) {
          var near = st.nodes.map(function (b, bi) {
            return { i: bi, d: Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y)) };
          }).sort(function (p, q) { return p.d - q.d; });
          for (var k = 1; k <= 2; k++) {
            if (near[k].i > ai) st.edges.push([ai, near[k].i]);
          }
        });
      } else if (view === "cognition") {
        st.tri = [
          { x: W * .36, y: H * .26 }, { x: W * .62, y: H * .30 }, { x: W * .49, y: H * .58 }
        ];
        st.circ = circOf(st.tri);
      } else if (view === "updates") {
        st.dots = [];
        for (i = 0; i < 7; i++) {
          st.dots.push({ x: W * (.12 + i * .125 + prand(i * 7.3) * .05), h: 24 + prand(i * 3.1) * 70 });
        }
      } else if (view === "feedback") {
        st.phase = Math.random() * 6.2832;
      } else {
        /* home：梯度下降折线（抖动逐渐收敛） */
        st.path = [];
        var step = 9;
        var px = W * .18, py = H * .20;
        var dx = (W * .5 - px) / step;
        for (i = 0; i <= step; i++) {
          var t2 = i / step;
          st.path.push([
            px + dx * i + Math.sin(i * 2.1) * W * .04 * (1 - t2),
            py + H * .52 * t2 * t2
          ]);
        }
        st.min = { x: W * .5, y: H * .76 };
      }
      return st;
    }

    /* 按长度比例画折线的一部分，返回末端坐标 */
    function partialLine(pts, frac) {
      var segs = [];
      var total = 0;
      for (var i = 1; i < pts.length; i++) {
        var d = Math.sqrt((pts[i][0] - pts[i - 1][0]) * (pts[i][0] - pts[i - 1][0]) +
          (pts[i][1] - pts[i - 1][1]) * (pts[i][1] - pts[i - 1][1]));
        segs.push(d);
        total += d;
      }
      var remain = total * frac;
      var end = pts[0];
      for (var k = 0; k < segs.length && remain > 0; k++) {
        var a = pts[k], b = pts[k + 1];
        if (k === 0) ctx.moveTo(a[0], a[1]);
        if (remain >= segs[k]) { end = b; remain -= segs[k]; }
        else {
          var f = remain / (segs[k] || 1);
          end = [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
          remain = 0;
        }
        ctx.lineTo(end[0], end[1]);
        if (remain <= 0) break;
      }
      return end;
    }

    function drawFrame(view, p, st, W, H, now) {
      var c0 = vcol(view, 0), c1 = vcol(view, 1), c2 = vcol(view, 2);

      /* 1. 背景径向渐变底色 */
      drawBgGradient(view, p, W, H);

      /* 2. 主动画（每界面一种数学/算法动画，多色 + 强辉光） */
      ctx.lineWidth = 2.4;
      ctx.lineCap = "round";
      ctx.shadowBlur = 18;
      ctx.shadowColor = "rgba(" + c0 + ",.6)";

      if (view === "home") {
        /* 梯度下降：折线下行 + 谷底等高弧（双色：青球 + 紫弧） */
        ctx.strokeStyle = "rgba(" + c0 + ",.9)";
        ctx.beginPath();
        var end = partialLine(st.path, p);
        ctx.stroke();
        if (p > .5) {
          var a = (p - .5) / .5;
          ctx.strokeStyle = "rgba(" + c1 + "," + (.4 * a).toFixed(3) + ")";
          ctx.lineWidth = 1.6;
          [22, 38, 56, 76].forEach(function (r) {
            ctx.beginPath();
            ctx.ellipse(st.min.x, st.min.y, r, r * .42, 0, 0, 6.2832);
            ctx.stroke();
          });
          ctx.lineWidth = 2.4;
        }
        ctx.fillStyle = "rgba(" + c0 + ",1)";
        ctx.beginPath();
        ctx.arc(end[0], end[1], 5, 0, 6.2832);
        ctx.fill();
        ctx.fillStyle = "rgba(" + c2 + ",.7)";
        ctx.beginPath();
        ctx.arc(end[0], end[1], 11, 0, 6.2832);
        ctx.fill();

      } else if (view === "domain") {
        /* 数阵列雨：0/1 + 数学符号双色瀑布 */
        ctx.font = "600 14px " + MONO;
        var CH = "01Σπλθ∂∇∫01∈⊂";
        st.cols.forEach(function (col) {
          var head = p * H * (0.55 + col.speed * .75) + H * .05;
          for (var k = 0; k < 12; k++) {
            var y = head - k * 25;
            if (y < -20 || y > H + 20) continue;
            var a = (1 - k / 12) * .85;
            if (k === 0) a = 1;
            var col2 = k === 0 ? c2 : (k < 3 ? c1 : c0);
            ctx.fillStyle = "rgba(" + col2 + "," + a.toFixed(3) + ")";
            ctx.fillText(CH[Math.floor(prand(col.seed + k * 13.7) * CH.length)], col.x, y);
          }
        });
        ctx.shadowBlur = 0;

      } else if (view === "ecology") {
        /* 图网络生长：双色边 + 脉动节点 */
        st.edges.forEach(function (e, ei) {
          var ep = Math.max(0, Math.min(1, (p - ei / st.edges.length * .6) / .35));
          if (ep <= 0) return;
          var a = st.nodes[e[0]], b = st.nodes[e[1]];
          ctx.strokeStyle = "rgba(" + (ei % 2 ? c1 : c0) + "," + (.55 * ep).toFixed(3) + ")";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(a.x + (b.x - a.x) * ep, a.y + (b.y - a.y) * ep);
          ctx.stroke();
        });
        st.nodes.forEach(function (n, ni) {
          var np = Math.max(0, Math.min(1, (p - ni / st.nodes.length * .45) / .4));
          if (np <= 0) return;
          var pulse = 1 + .2 * Math.sin(now * .006 + ni);
          var r = n.r * np * pulse;
          ctx.fillStyle = "rgba(" + (ni % 3 === 0 ? c2 : c0) + "," + (.9 * np).toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(n.x, n.y, r, 0, 6.2832);
          ctx.fill();
          ctx.fillStyle = "rgba(" + c0 + "," + (.25 * np).toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(n.x, n.y, r * 2.4, 0, 6.2832);
          ctx.fill();
        });
        ctx.shadowBlur = 0;

      } else if (view === "cognition") {
        /* 几何作图：外接圆 + 三角形 + 顶点角弧 + 中线 */
        var tp = p;
        if (st.circ) {
          ctx.strokeStyle = "rgba(" + c1 + ",.45)";
          ctx.lineWidth = 1.4;
          ctx.setLineDash([5, 7]);
          ctx.beginPath();
          ctx.arc(st.circ.x, st.circ.y, st.circ.r, -2.1, -2.1 + 6.2832 * tp);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = "rgba(" + c0 + ",.85)";
        for (var s = 0; s < 3; s++) {
          var sp = Math.max(0, Math.min(1, (tp - s * .18) / .3));
          if (sp <= 0) continue;
          var a2 = st.tri[s], b2 = st.tri[(s + 1) % 3];
          ctx.beginPath();
          ctx.moveTo(a2.x, a2.y);
          ctx.lineTo(a2.x + (b2.x - a2.x) * sp, a2.y + (b2.y - a2.y) * sp);
          ctx.stroke();
        }
        /* 中线（从顶点到对边中点） */
        if (tp > .45) {
          var mp = Math.min(1, (tp - .45) / .3);
          ctx.strokeStyle = "rgba(" + c2 + "," + (.4 * mp).toFixed(3) + ")";
          ctx.lineWidth = 1.2;
          st.tri.forEach(function (v, vi) {
            var opp = st.tri[(vi + 1) % 3], opp2 = st.tri[(vi + 2) % 3];
            var mx = (opp.x + opp2.x) / 2, my = (opp.y + opp2.y) / 2;
            ctx.beginPath();
            ctx.moveTo(v.x, v.y);
            ctx.lineTo(v.x + (mx - v.x) * mp, v.y + (my - v.y) * mp);
            ctx.stroke();
          });
        }
        if (tp > .7) {
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = "rgba(" + c0 + ",.6)";
          st.tri.forEach(function (v) {
            ctx.beginPath();
            ctx.arc(v.x, v.y, 14, 0, 6.2832 * Math.min(1, (tp - .7) / .25));
            ctx.stroke();
          });
        }
        ctx.shadowBlur = 0;

      } else if (view === "updates") {
        /* 时间轴扫描：双色轴 + 版本柱 + 游标 */
        var y0 = H * .58;
        var x0 = W * .1, x1 = W * .9;
        var cursor = x0 + (x1 - x0) * p;
        ctx.strokeStyle = "rgba(" + c0 + ",.8)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(cursor, y0);
        ctx.stroke();
        st.dots.forEach(function (d, di) {
          if (d.x > cursor) return;
          var col = di % 2 ? c1 : c0;
          ctx.strokeStyle = "rgba(" + col + ",.45)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(d.x, y0);
          ctx.lineTo(d.x, y0 - d.h);
          ctx.stroke();
          ctx.fillStyle = "rgba(" + col + ",1)";
          ctx.beginPath();
          ctx.arc(d.x, y0 - d.h, 4, 0, 6.2832);
          ctx.fill();
          ctx.fillStyle = "rgba(" + c2 + "," + (.3 * (1 - di / st.dots.length)).toFixed(3) + ")";
          ctx.beginPath();
          ctx.arc(d.x, y0 - d.h, 9, 0, 6.2832);
          ctx.fill();
        });
        ctx.strokeStyle = "rgba(" + c2 + ",.7)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cursor, y0 - H * .14);
        ctx.lineTo(cursor, y0 + H * .14);
        ctx.stroke();
        ctx.shadowBlur = 0;

      } else if (view === "feedback") {
        /* 波形采样：双色正弦 + 采样柱 + 采样点 */
        var x0 = W * .1, span = W * .8;
        var ym = H * .5;
        ctx.strokeStyle = "rgba(" + c0 + ",.9)";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (var x = 0; x <= span * p; x += 5) {
          var y = ym + Math.sin(x * .012 + st.phase) * H * .13 + Math.sin(x * .03) * H * .03;
          if (x === 0) ctx.moveTo(x0 + x, y); else ctx.lineTo(x0 + x, y);
        }
        ctx.stroke();
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = "rgba(" + c1 + ",.5)";
        for (var sx = 0; sx <= span * p; sx += 52) {
          var sy = ym + Math.sin(sx * .012 + st.phase) * H * .13 + Math.sin(sx * .03) * H * .03;
          ctx.beginPath();
          ctx.moveTo(x0 + sx, ym);
          ctx.lineTo(x0 + sx, sy);
          ctx.stroke();
          ctx.fillStyle = "rgba(" + c2 + ",1)";
          ctx.beginPath();
          ctx.arc(x0 + sx, sy, 3.5, 0, 6.2832);
          ctx.fill();
        }
        ctx.shadowBlur = 0;
      }

      /* 3. 闪光粒子 */
      drawSparkles(view, p, W, H, now);

      /* 4. 公式水印 */
      drawFormulas(view, p, W, H);
    }

    function play(view) {
      if (reducedMotion() || !ctx) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var W = window.innerWidth, H = window.innerHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      cv.style.width = W + "px";
      cv.style.height = H + "px";
      cv.style.display = "block";
      var st = buildState(view, W, H);
      var DUR = 1000;
      var t0 = performance.now();
      if (anim) cancelAnimationFrame(anim);
      function loop(now) {
        var p = Math.min(1, (now - t0) / DUR);
        var pe = p * p * (3 - 2 * p);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        ctx.globalAlpha = pe < .78 ? 1 : Math.max(0, 1 - (pe - .78) / .22);
        tryRun(function () { drawFrame(view, pe, st, W, H, now); });
        ctx.globalAlpha = 1;
        if (p < 1) anim = requestAnimationFrame(loop);
        else { cv.style.display = "none"; anim = null; }
      }
      anim = requestAnimationFrame(loop);
    }

    return { inject: inject, play: play };
  })();

  /* ============================================================
   * 5a. 首页：知识星图
   * ============================================================ */
  function buildGraphData() {
    var nodes = [], byId = {}, edges = [];
    D.entries.forEach(function (e) {
      var n = { id: e.id, name: e.name, map: e.map, status: e.status, deg: 0 };
      nodes.push(n); byId[e.id] = n;
    });
    D.entries.forEach(function (e) {
      var rel = (e.detail && e.detail.related) || e.related || [];
      rel.forEach(function (r) {
        if (byId[r.to] && byId[e.id]) {
          edges.push({ from: e.id, to: r.to });
          byId[e.id].deg++; byId[r.to].deg++;
        }
      });
    });
    return { nodes: nodes, edges: edges, byId: byId };
  }

  function layoutGraph(nodes, W, H) {
    var centers = {
      domain: { x: W * 0.20, y: H * 0.34 },
      ecology: { x: W * 0.80, y: H * 0.34 },
      cognition: { x: W * 0.50, y: H * 0.80 }
    };
    var byMap = { domain: [], ecology: [], cognition: [] };
    nodes.forEach(function (n) { (byMap[n.map] || byMap.domain).push(n); });

    Object.keys(byMap).forEach(function (m) {
      var list = byMap[m];
      var c = centers[m];
      var R = Math.min(86, 32 + list.length * 11);
      list.forEach(function (n, i) {
        var ang = (Math.PI * 2 * i) / list.length - Math.PI / 2;
        n.x = c.x + Math.cos(ang) * R * (0.75 + 0.25 * (i % 2));
        n.y = c.y + Math.sin(ang) * R * 0.72;
      });
    });

    for (var it = 0; it < 90; it++) {
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i], ca = centers[a.map];
        a.x += (ca.x - a.x) * 0.012;
        a.y += (ca.y - a.y) * 0.012;
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j];
          var dx = b.x - a.x, dy = b.y - a.y;
          var d = Math.sqrt(dx * dx + dy * dy) || 0.01;
          var min = 46;
          if (d < min) {
            var push = (min - d) / d * 0.5;
            a.x -= dx * push; a.y -= dy * push;
            b.x += dx * push; b.y += dy * push;
          }
        }
      }
    }
    nodes.forEach(function (n) {
      n.x = Math.max(46, Math.min(W - 46, n.x));
      n.y = Math.max(34, Math.min(H - 30, n.y));
    });
  }

  var MAP_FILL = { domain: "map-blue", ecology: "map-green", cognition: "map-amber" };
  var accentColor = { domain: "var(--map-blue)", ecology: "var(--map-green)", cognition: "var(--map-amber)" };

  function enhanceHomeGraph() {
    if ($("#tm-graph")) return;
    var anchorAfter = $(".card-grid");
    if (!anchorAfter) return;

    var section = el("section", "tm-graph");
    section.id = "tm-graph";

    var counts = { domain: 0, ecology: 0, cognition: 0 };
    D.entries.forEach(function (e) { counts[e.map] = (counts[e.map] || 0) + 1; });

    var head = el("div", "tm-graph-head");
    head.appendChild(el("h2", null, "条目关联总览"));
    var legend = el("div", "tm-graph-legend");
    [["domain", "领域地图"], ["ecology", "生态地图"], ["cognition", "认知地图"]].forEach(function (p) {
      legend.appendChild(el("span", "chip cat-" + MAP_FILL[p[0]], p[1] + " " + counts[p[0]] + " 条"));
    });
    head.appendChild(legend);
    section.appendChild(head);

    section.appendChild(el("p", "tm-graph-hint",
      "圆点代表条目，连线代表条目之间声明的关联（含跨地图）。悬停可查看条目与高亮关联路径，点击圆点直达条目详情。"));

    var wrap = el("div", "tm-graph-svg-wrap");
    var svgNS = "http://www.w3.org/2000/svg";
    var W = 1060, H = 380;
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("class", "tm-graph-svg");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "三张活地图条目关联总览（共 " + D.entries.length + " 个条目）");
    wrap.appendChild(svg);
    section.appendChild(wrap);

    var tooltip = $(".tm-graph-tooltip");
    if (tooltip) tooltip.remove();
    tooltip = el("div", "tm-graph-tooltip");
    tooltip.setAttribute("role", "tooltip");
    document.body.appendChild(tooltip);

    var g = buildGraphData();
    layoutGraph(g.nodes, W, H);

    var nodeEls = {}, edgeEls = [];

    function edgePath(a, b) {
      var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      var nx = -(b.y - a.y), ny = (b.x - a.x);
      var len = Math.sqrt(nx * nx + ny * ny) || 1;
      var bend = 0.12;
      var cx = mx + (nx / len) * len * bend, cy = my + (ny / len) * len * bend;
      return "M" + a.x.toFixed(1) + " " + a.y.toFixed(1) +
        " Q" + cx.toFixed(1) + " " + cy.toFixed(1) +
        " " + b.x.toFixed(1) + " " + b.y.toFixed(1);
    }

    g.edges.forEach(function (e) {
      var path = document.createElementNS(svgNS, "path");
      path.setAttribute("class", "gedge");
      path.setAttribute("d", edgePath(g.byId[e.from], g.byId[e.to]));
      path.setAttribute("fill", "none");
      path.style.stroke = "var(--line-2)";
      path.style.strokeWidth = "1.4";
      path.style.strokeOpacity = "0.9";
      path.dataset.from = e.from;
      path.dataset.to = e.to;
      svg.appendChild(path);
      edgeEls.push({ el: path, from: e.from, to: e.to });
    });

    function connected(a, b) {
      return g.edges.some(function (e) {
        return (e.from === a && e.to === b) || (e.from === b && e.to === a);
      });
    }

    function highlight(id, ev, grp) {
      Object.keys(nodeEls).forEach(function (nid) {
        nodeEls[nid].style.opacity = id && nid !== id && !connected(id, nid) ? "0.25" : "1";
      });
      edgeEls.forEach(function (pair) {
        var active = id && (pair.from === id || pair.to === id);
        pair.el.style.stroke = active ? accentColor[g.byId[id].map] : "var(--line-2)";
        pair.el.style.strokeOpacity = id ? (active ? "1" : "0.12") : "0.9";
        pair.el.style.strokeWidth = active ? "2.4" : "1.4";
      });
      if (id) {
        var e = entryIndex[id];
        tooltip.textContent = e.name + " · " + e.status;
        tooltip.style.opacity = "1";
        if (ev && typeof ev.clientX === "number") {
          moveTooltip(ev);
        } else if (grp) {
          var r = grp.getBoundingClientRect();
          tooltip.style.left = Math.min(r.right + 10, window.innerWidth - r.width - 12) + "px";
          tooltip.style.top = Math.max(10, r.top + r.height / 2 - 14) + "px";
        }
      } else {
        tooltip.style.opacity = "0";
      }
    }

    function moveTooltip(ev) {
      var x = ev.clientX + 14, y = ev.clientY + 16;
      var r = tooltip.getBoundingClientRect();
      if (x + r.width > window.innerWidth - 12) x = ev.clientX - r.width - 14;
      if (y + r.height > window.innerHeight - 12) y = ev.clientY - r.height - 14;
      tooltip.style.left = x + "px";
      tooltip.style.top = y + "px";
    }

    g.nodes.forEach(function (n) {
      var grp = document.createElementNS(svgNS, "g");
      grp.setAttribute("class", "gnode");
      grp.dataset.id = n.id;
      grp.setAttribute("transform", "translate(" + n.x + "," + n.y + ")");
      grp.setAttribute("tabindex", "0");
      grp.setAttribute("role", "button");
      grp.setAttribute("aria-label", n.name + "（" + n.status + "，按 Enter 打开详情）");

      var halo = document.createElementNS(svgNS, "circle");
      halo.setAttribute("r", (11 + Math.min(6, n.deg * 1.2)).toFixed(1));
      halo.style.fill = accentColor[n.map];
      halo.style.fillOpacity = "0.18";
      grp.appendChild(halo);

      var dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("r", (5 + Math.min(4, n.deg)).toFixed(1));
      dot.style.fill = accentColor[n.map];
      dot.style.stroke = "#0a1126";
      dot.style.strokeWidth = "2";
      grp.appendChild(dot);

      var label = document.createElementNS(svgNS, "text");
      label.setAttribute("y", (18 + Math.min(4, n.deg)).toString());
      label.setAttribute("text-anchor", "middle");
      label.style.fill = "var(--muted)";
      label.setAttribute("font-size", "11.5");
      label.setAttribute("font-weight", "600");
      label.textContent = n.name.length > 10 ? n.name.slice(0, 9) + "…" : n.name;
      grp.appendChild(label);

      var hit = document.createElementNS(svgNS, "circle");
      hit.setAttribute("r", "22");
      hit.setAttribute("fill", "transparent");
      grp.appendChild(hit);

      grp.addEventListener("mouseenter", function (ev) { highlight(n.id, ev, grp); });
      grp.addEventListener("mousemove", function (ev) { moveTooltip(ev); });
      grp.addEventListener("mouseleave", function () { highlight(null); });
      grp.addEventListener("focus", function () { highlight(n.id, null, grp); });
      grp.addEventListener("blur", function () { highlight(null); });
      grp.addEventListener("click", function () { openEntryById(n.id); });
      grp.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          openEntryById(n.id);
        }
      });

      svg.appendChild(grp);
      nodeEls[n.id] = grp;
    });

    anchorAfter.parentNode.insertBefore(section, anchorAfter.nextSibling);
  }

  /* ============================================================
   * 5b. 跨地图跳转：定位卡片 → 脉冲高亮 → 打开详情
   * ============================================================ */
  var pendingOpen = null;
  function openEntryById(id) {
    var entry = entryIndex[id];
    if (!entry) return;
    if (currentView() !== entry.map) {
      pendingOpen = id;
      location.hash = "#/" + entry.map;
    } else {
      clickCardFor(id);
    }
  }
  function clickCardFor(id) {
    var entry = entryIndex[id];
    if (!entry) return;
    resetMapFilters();
    var cards = $$(".card-grid .entry-card");
    for (var i = 0; i < cards.length; i++) {
      var name = $(".card-name", cards[i]);
      if (name && name.textContent === entry.name) {
        var card = cards[i];
        card.scrollIntoView({ block: "center", behavior: reducedMotion() ? "auto" : "smooth" });
        card.classList.remove("tm-pulse");
        void card.offsetWidth;
        card.classList.add("tm-pulse");
        setTimeout(function () { card.click(); }, reducedMotion() ? 0 : 420);
        return;
      }
    }
  }

  /* ============================================================
   * 5c. 地图页：搜索与筛选
   * ============================================================ */
  var filterState = { q: "", status: "全部" };

  function enhanceMapPage() {
    if ($(".tm-toolbar")) return;
    var band = $(".tm-page-band");
    var note = $(".map-note");
    var lede = $(".page-lede");
    var anchor = band || note || lede;
    if (!anchor) return;

    var view = currentView();
    var statuses = {};
    D.entries.forEach(function (e) {
      if (e.map === view && e.status) statuses[e.status] = 1;
    });
    var statusList = Object.keys(statuses);

    var bar = el("div", "tm-toolbar");

    var search = el("div", "tm-search");
    search.innerHTML = '<svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.8-3.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    var input = el("input");
    input.type = "search";
    input.placeholder = "搜索条目、摘要或分类…";
    input.setAttribute("aria-label", "搜索本地图条目");
    search.appendChild(input);
    search.appendChild(el("kbd", null, "/"));
    bar.appendChild(search);

    var chips = el("div", "tm-filter-chips");
    var allChip = el("button", "tm-fchip active", "全部");
    allChip.type = "button";
    chips.appendChild(allChip);
    var chipEls = [allChip];
    allChip.addEventListener("click", function () {
      filterState.status = "全部";
      chipEls.forEach(function (c) { c.classList.remove("active"); });
      allChip.classList.add("active");
      applyFilter();
    });
    statusList.forEach(function (st) {
      var c = el("button", "tm-fchip", st);
      c.type = "button";
      c.addEventListener("click", function () {
        filterState.status = st;
        chipEls.forEach(function (x) { x.classList.remove("active"); });
        c.classList.add("active");
        applyFilter();
      });
      chips.appendChild(c);
      chipEls.push(c);
    });
    bar.appendChild(chips);

    var count = el("span", "tm-count");
    bar.appendChild(count);

    input.addEventListener("input", function () {
      filterState.q = input.value.trim().toLowerCase();
      applyFilter();
    });

    /* 主题带存在时插到带之后，否则插到说明之后 */
    if (band) band.parentNode.insertBefore(bar, band.nextSibling);
    else anchor.parentNode.insertBefore(bar, anchor.nextSibling);

    function applyFilter() {
      var cards = $$(".card-grid .entry-card");
      var visible = 0;
      cards.forEach(function (card) {
        var name = $(".card-name", card);
        var summary = $(".card-summary", card);
        var chipsEl = $(".card-chips", card);
        var hay = ((name ? name.textContent : "") + " " +
          (summary ? summary.textContent : "") + " " +
          (chipsEl ? chipsEl.textContent : "")).toLowerCase();
        var okQ = !filterState.q || hay.indexOf(filterState.q) >= 0;
        var okS = filterState.status === "全部" ||
          (chipsEl && chipsEl.textContent.indexOf(filterState.status) >= 0);
        var show = okQ && okS;
        card.classList.toggle("tm-section-hidden", !show);
        if (show) visible++;
      });
      $$(".card-grid").forEach(function (grid) {
        var any = $$(".entry-card", grid).some(function (c) { return !c.classList.contains("tm-section-hidden"); });
        grid.classList.toggle("tm-section-hidden", !any);
        var prev = grid.previousElementSibling;
        while (prev && !(prev.tagName === "H2" && prev.classList.contains("section-h"))) {
          prev = prev.previousElementSibling;
        }
        if (prev) prev.classList.toggle("tm-section-hidden", !any);
      });
      count.textContent = visible + " / " + cards.length + " 个条目" +
        (visible < cards.length ? "（已筛选）" : "");
    }
    applyFilter();

    if (!window.__tmKeyHooked) {
      window.__tmKeyHooked = true;
      document.addEventListener("keydown", function (e) {
        if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
        var t = e.target;
        if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
        if (Toc.isOpen()) return;
        var box = $(".tm-search input");
        if (box) { e.preventDefault(); box.focus(); }
      });
    }
  }

  function resetMapFilters() {
    filterState.q = "";
    filterState.status = "全部";
    var chips = $$(".tm-fchip");
    chips.forEach(function (c) { c.classList.remove("active"); });
    if (chips[0]) chips[0].classList.add("active");
    var box = $(".tm-search input");
    if (box) {
      box.value = "";
      box.dispatchEvent(new Event("input", { bubbles: false }));
    }
  }

  /* ============================================================
   * 5d. 反馈页：本地预览模式提示
   * ============================================================ */
  function enhanceFeedback() {
    if (!window.WorkBuddyCloud || !window.WorkBuddyCloud.__demoMode) return;
    if ($(".tm-demo-note")) return;
    var layout = $(".fb-layout");
    if (!layout) return;
    var note = el("p", "tm-demo-note");
    note.appendChild(el("span", null, "本地预览模式"));
    var span = el("span");
    span.innerHTML = "：当前反馈保存在本机浏览器演示存储中，仅用于预览体验，不会写入原网站的线上数据库。部署回原站后将自动连接真实云服务。";
    note.appendChild(span);
    layout.parentNode.insertBefore(note, layout);
  }

  /* ============================================================
   * 6. 全局：滚动进度 / 回到顶部 / 随滚动浮现
   * ============================================================ */
  var progressBar = $("#tm-progress i");
  var topBtn = $("#tm-top");
  var scrollTicking = false;

  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(function () {
      scrollTicking = false;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      if (progressBar) progressBar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
      if (topBtn) topBtn.classList.toggle("show", window.scrollY > 640);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  if (topBtn) {
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
    });
  }

  var revealIO = null;
  if ("IntersectionObserver" in window && !reducedMotion()) {
    revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("tm-in");
          revealIO.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
  }

  function revealNew() {
    if (!revealIO) return;
    var vh = window.innerHeight || 800;
    $$(".card-grid .entry-card, .version-card, .fb-card").forEach(function (c) {
      if (c.classList.contains("tm-reveal") || c.classList.contains("tm-in")) return;
      if (c.hasAttribute("data-cascade")) return; /* 已由级联入场处理 */
      var r = c.getBoundingClientRect();
      if (r.top < vh) return;
      c.classList.add("tm-reveal");
      revealIO.observe(c);
    });
    $$(".card-grid").forEach(function (grid) {
      var i = 0;
      $$(".entry-card", grid).forEach(function (c) {
        if (c.classList.contains("tm-reveal") && !c.classList.contains("tm-in")) {
          c.style.transitionDelay = Math.min(i * 60, 300) + "ms";
          i++;
        }
      });
    });
  }

  /* ============================================================
   * 详情面板内容切换动效
   * ============================================================ */
  var panelBody = document.getElementById("detail-body");
  if (panelBody) {
    var po = new MutationObserver(function () {
      panelBody.classList.remove("tm-flick");
      void panelBody.offsetWidth;
      panelBody.classList.add("tm-flick");
    });
    po.observe(panelBody, { childList: true });
  }

  /* ============================================================
   * 总调度
   * ============================================================ */
  var enhancing = false;
  var observer = new MutationObserver(function () {
    if (enhancing) return;
    schedule();
  });

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      enhance();
    });
  }

  var lastView = null;
  function enhance() {
    if (enhancing) return;
    enhancing = true;
    observer.disconnect();
    try {
      var view = currentView();
      document.body.setAttribute("data-view", view);
      tryRun(function () { wrapMain(view); });
      if (view === "home") {
        tryRun(enhanceHome);
        tryRun(enhanceHomeGraph);
      } else {
        tryRun(function () { enhancePageBand(view); });
        if (MAP_VIEWS[view]) {
          tryRun(enhanceMapPage);
        } else if (view === "feedback") {
          tryRun(enhanceFeedback);
        }
      }
      tryRun(function () { assignCascade(view); });
      tryRun(revealNew);
      onScroll();
      if (lastView !== view) {
        lastView = view;
      }
    } finally {
      enhancing = false;
      if (pendingOpen) {
        var id = pendingOpen;
        pendingOpen = null;
        setTimeout(function () { clickCardFor(id); }, 40);
      }
      requestAnimationFrame(function () {
        observer.observe(main, { childList: true, subtree: true });
      });
    }
  }

  window.addEventListener("hashchange", function () {
    var v = currentView();
    if (v !== lastView) {
      Trans.play(v);
    }
    schedule();
  });

  /* 初次执行（app.js 已完成首次渲染） */
  tryRun(injectStars);
  tryRun(function () { Trans.inject(); });
  tryRun(function () { Toc.inject(); });
  enhance();
})();
