/* =====================================================================
 * 三张活地图 · 领域关系网络（深空科技风）
 * ---------------------------------------------------------------------
 * 只在「领域地图」视图顶部插入一张可交互关系网络。
 * 数据来自 window.MAPS_DATA.entries：
 *   - map === "domain" 的 17 个领域条目；
 *   - 4 个生态地图节点（NumPy / Kaggle / 3Blue1Brown / 吴恩达课程）。
 * 连线来自条目的 detail.related；节点点击调用 window.ATLAS_APP.openEntry。
 * 布局为确定性力导向布局，新增条目后自动重新排布，不需要手写坐标。
 * ===================================================================== */
(function () {
  "use strict";

  var EXTERNAL_IDS = [
    "ecosystem:numpy",
    "ecosystem:kaggle",
    "ecosystem:3b1b",
    "ecosystem:ng-ml-course"
  ];

  var GROUPS = {
    "基本问题": { name: "基本问题", color: "#6d95ff" },
    "核心概念": { name: "核心概念", color: "#33e0a6" },
    "方法与工具": { name: "方法与工具", color: "#ffb85c" },
    "ecology": { name: "生态工具 / 资源", color: "#a08bff" }
  };

  var GROUP_ORDER = ["基本问题", "核心概念", "方法与工具", "ecology"];

  var ANCHORS = {
    "基本问题": { x: 380, y: 250 },
    "核心概念": { x: 650, y: 450 },
    "方法与工具": { x: 480, y: 670 },
    "ecology": { x: 980, y: 380 }
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function svgEl(tag, attrs) {
    var node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    return node;
  }

  function pairKey(a, b) {
    return a < b ? a + "|" + b : b + "|" + a;
  }

  function currentData() {
    return window.MAPS_DATA || { entries: [], maps: {} };
  }

  function buildGraph() {
    var D = currentData();
    var all = (D.entries || []).slice();
    var domain = all.filter(function (e) { return e.map === "domain"; });
    var ext = EXTERNAL_IDS.map(function (id) {
      return all.find(function (e) { return e.id === id; });
    }).filter(Boolean);

    var nodes = domain.concat(ext).map(function (e) {
      var group = e.map === "domain" ? e.category : "ecology";
      var meta = GROUPS[group] || { name: group, color: "#6d95ff" };
      return {
        id: e.id,
        entry: e,
        group: group,
        label: e.short || e.name,
        color: meta.color,
        degree: 0,
        x: 0,
        y: 0,
        w: 142,
        h: 50
      };
    });
    var byId = {};
    nodes.forEach(function (n) { byId[n.id] = n; });

    var links = [];
    var seen = {};
    nodes.forEach(function (n) {
      var rel = (n.entry.detail && n.entry.detail.related) || n.entry.related || [];
      rel.forEach(function (r) {
        if (!byId[r.to]) return;
        var key = pairKey(n.id, r.to);
        if (seen[key]) return;
        seen[key] = true;
        var kind = (n.group === "ecology" || byId[r.to].group === "ecology") ? "tool" : "concept";
        links.push({ a: n.id, b: r.to, kind: kind, reason: r.reason || "" });
        n.degree += 1;
        byId[r.to].degree += 1;
      });
    });

    nodes.forEach(function (n) {
      var w = 142;
      if (n.label.length >= 7) w = 156;
      if (n.degree >= 8) w += 10;
      n.w = w;
      n.h = n.degree >= 8 ? 54 : 50;
    });

    return { nodes: nodes, links: links, nodeById: byId, width: 1200, height: 840 };
  }

  function layout(graph) {
    var W = graph.width, H = graph.height, padX = 94, padY = 62;
    var nodes = graph.nodes, links = graph.links, byId = graph.nodeById;
    var area = (W - padX * 2) * (H - padY * 2);
    var k = Math.sqrt(area / Math.max(1, nodes.length));

    nodes.forEach(function (n, i) {
      var a = ANCHORS[n.group] || { x: W / 2, y: H / 2 };
      var angle = i * 2.399963229728653;
      var radius = 34 + (i % 6) * 24;
      n.x = a.x + Math.cos(angle) * radius;
      n.y = a.y + Math.sin(angle) * radius;
    });

    var iters = 720;
    for (var it = 0; it < iters; it++) {
      var alpha = 1 - it / iters;
      var anchorPull = 0.010 * alpha;
      var i, j;
      for (i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          var b = nodes[j];
          var dx = b.x - a.x, dy = b.y - a.y;
          var dist = Math.sqrt(dx * dx + dy * dy) || 0.01;
          var ux = dx / dist, uy = dy / dist;
          var minDist = 154;
          var force = (k * k / dist) * 0.0026 * alpha;
          if (dist < minDist) force += (minDist - dist) * 0.42;
          a.x -= ux * force; a.y -= uy * force;
          b.x += ux * force; b.y += uy * force;
        }
      }
      for (i = 0; i < links.length; i++) {
        var link = links[i];
        var na = byId[link.a], nb = byId[link.b];
        var ldx = nb.x - na.x, ldy = nb.y - na.y;
        var ldist = Math.sqrt(ldx * ldx + ldy * ldy) || 0.01;
        var rest = link.kind === "tool" ? 268 : 214;
        var spring = (ldist - rest) * 0.020 * alpha;
        var lux = ldx / ldist, luy = ldy / ldist;
        na.x += lux * spring; na.y += luy * spring;
        nb.x -= lux * spring; nb.y -= luy * spring;
      }
      for (i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        var an = ANCHORS[n.group] || { x: W / 2, y: H / 2 };
        n.x += (an.x - n.x) * anchorPull;
        n.y += (an.y - n.y) * anchorPull;
        n.x = Math.max(padX + n.w / 2, Math.min(W - padX - n.w / 2, n.x));
        n.y = Math.max(padY + n.h / 2, Math.min(H - padY - n.h / 2, n.y));
      }
    }

    for (var pass = 0; pass < 320; pass++) {
      var moved = false;
      for (i = 0; i < nodes.length; i++) {
        var ra = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          var rb = nodes[j];
          var rdx = rb.x - ra.x, rdy = rb.y - ra.y;
          var minX = (ra.w + rb.w) / 2 + 22;
          var minY = (ra.h + rb.h) / 2 + 14;
          var ox = minX - Math.abs(rdx);
          var oy = minY - Math.abs(rdy);
          if (ox <= 0 || oy <= 0) continue;
          if (ox < oy) {
            var sx = rdx < 0 ? -1 : 1;
            ra.x -= sx * ox / 2; rb.x += sx * ox / 2;
          } else {
            var sy = rdy < 0 ? -1 : 1;
            ra.y -= sy * oy / 2; rb.y += sy * oy / 2;
          }
          moved = true;
        }
      }
      for (i = 0; i < nodes.length; i++) {
        var cn = nodes[i];
        cn.x = Math.max(padX + cn.w / 2, Math.min(W - padX - cn.w / 2, cn.x));
        cn.y = Math.max(padY + cn.h / 2, Math.min(H - padY - cn.h / 2, cn.y));
      }
      if (!moved) break;
    }

    nodes.forEach(function (n) {
      n.x = Math.round(n.x * 10) / 10;
      n.y = Math.round(n.y * 10) / 10;
    });
  }

  function edgePath(a, b) {
    var dx = b.x - a.x, dy = b.y - a.y;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    var bend = Math.min(36, len * 0.07);
    var sign = a.id < b.id ? 1 : -1;
    var cx = mx + (dy / len) * bend * sign;
    var cy = my - (dx / len) * bend * sign;
    return "M" + a.x + " " + a.y + " Q" + cx + " " + cy + " " + b.x + " " + b.y;
  }

  function openNode(node) {
    if (window.ATLAS_APP && typeof window.ATLAS_APP.openEntry === "function") {
      window.ATLAS_APP.openEntry(node.id, { trigger: node.el });
    }
  }

  function renderNetwork() {
    var graph = buildGraph();
    if (!graph.nodes.length) return el("p", "map-entry-hint", "关系网络暂时没有数据。");
    layout(graph);

    var counts = {};
    GROUP_ORDER.forEach(function (k) { counts[k] = 0; });
    graph.nodes.forEach(function (n) { counts[n.group] = (counts[n.group] || 0) + 1; });

    var panel = el("section", "dn-panel");
    panel.setAttribute("aria-labelledby", "dn-title");

    var head = el("div", "dn-head");
    head.appendChild(el("p", "dn-kicker", "DOMAIN NETWORK / 关系网络"));
    var titleRow = el("div", "dn-title-row");
    var title = el("h2", "dn-title", "基本问题、概念与工具，怎样连成一张网");
    title.id = "dn-title";
    titleRow.appendChild(title);
    titleRow.appendChild(el("span", "dn-count", graph.nodes.length + " 个节点 · " + graph.links.length + " 条关联"));
    head.appendChild(titleRow);
    head.appendChild(el("p", "dn-desc",
      "从 " + counts["基本问题"] + " 个基本问题出发，经过 " + counts["核心概念"] +
      " 个核心概念，落到 " + counts["方法与工具"] + " 个方法与工具；" + counts.ecology +
      " 个生态地图节点以虚线接入。悬停或聚焦节点可高亮直接关联，点击节点查看条目详情。"));
    panel.appendChild(head);

    var toolbar = el("div", "dn-toolbar");
    var legend = el("div", "dn-legend");
    legend.setAttribute("role", "group");
    legend.setAttribute("aria-label", "按节点类别聚焦");
    GROUP_ORDER.forEach(function (key) {
      if (!counts[key]) return;
      var meta = GROUPS[key] || { name: key, color: "#6d95ff" };
      var btn = el("button", "dn-filter");
      btn.type = "button";
      btn.setAttribute("data-dn-filter", key);
      btn.setAttribute("aria-pressed", "false");
      var dot = el("span", "dn-dot");
      dot.style.background = meta.color;
      btn.appendChild(dot);
      btn.appendChild(document.createTextNode(meta.name + " · " + counts[key]));
      legend.appendChild(btn);
    });
    toolbar.appendChild(legend);
    var editLink = el("a", "dn-edit", "编辑数据 →");
    editLink.href = "#/edit";
    toolbar.appendChild(editLink);
    panel.appendChild(toolbar);

    var lines = el("div", "dn-lines");
    var solid = el("span", "dn-line-key");
    solid.appendChild(el("i", "dn-line dn-line--solid"));
    solid.appendChild(document.createTextNode("领域内关联"));
    var dash = el("span", "dn-line-key");
    dash.appendChild(el("i", "dn-line dn-line--dash"));
    dash.appendChild(document.createTextNode("通往生态工具 / 资源"));
    lines.appendChild(solid);
    lines.appendChild(dash);
    lines.appendChild(el("span", "dn-tip", "点击图例可聚焦一类节点；再次点击取消。"));
    panel.appendChild(lines);

    var scroll = el("div", "dn-scroll");
    var canvas = el("div", "dn-canvas");
    var svg = svgEl("svg", {
      "class": "dn-svg",
      viewBox: "0 0 " + graph.width + " " + graph.height,
      preserveAspectRatio: "xMidYMid meet",
      role: "group",
      "aria-labelledby": "dn-svg-title dn-svg-desc",
      focusable: "false"
    });
    var svgTitle = svgEl("title", { id: "dn-svg-title" });
    svgTitle.textContent = "领域地图关系网络";
    var svgDesc = svgEl("desc", { id: "dn-svg-desc" });
    svgDesc.textContent = "共 " + graph.nodes.length + " 个节点、" + graph.links.length +
      " 条关联。按 Tab 聚焦节点，按回车打开详情。";
    svg.appendChild(svgTitle);
    svg.appendChild(svgDesc);

    var defs = svgEl("defs");
    var pattern = svgEl("pattern", { id: "dn-dots", width: "26", height: "26", patternUnits: "userSpaceOnUse" });
    pattern.appendChild(svgEl("circle", { cx: "1.2", cy: "1.2", r: "1.1", fill: "#263358" }));
    defs.appendChild(pattern);
    svg.appendChild(defs);
    svg.appendChild(svgEl("rect", { x: "0", y: "0", width: graph.width, height: graph.height, fill: "url(#dn-dots)", opacity: "0.55" }));

    var linkLayer = svgEl("g", { "class": "dn-links" });
    var nodeLayer = svgEl("g", { "class": "dn-nodes" });
    svg.appendChild(linkLayer);
    svg.appendChild(nodeLayer);

    var nodeEls = {};
    var edgeEls = {};

    graph.links.forEach(function (link) {
      var a = graph.nodeById[link.a], b = graph.nodeById[link.b];
      var cls = "dn-edge" + (link.kind === "tool" ? " dn-edge--tool" : "");
      var path = svgEl("path", { "class": cls, d: edgePath(a, b) });
      path.setAttribute("data-a", link.a);
      path.setAttribute("data-b", link.b);
      var tip = svgEl("title");
      tip.textContent = a.label + " — " + b.label + (link.reason ? "：" + link.reason : "");
      path.appendChild(tip);
      linkLayer.appendChild(path);
      edgeEls[pairKey(link.a, link.b)] = path;
    });

    graph.nodes.forEach(function (n) {
      var cls = "dn-node";
      if (n.group === "ecology") cls += " dn-node--eco";
      if (n.degree >= 8) cls += " dn-node--hub";
      var g = svgEl("g", {
        "class": cls,
        transform: "translate(" + n.x + "," + n.y + ")",
        tabindex: "0",
        role: "button",
        focusable: "true",
        "data-entry-id": n.id,
        "aria-label": n.entry.name + "，属于" + ((GROUPS[n.group] || {}).name || n.group) + "，按回车查看详情"
      });
      g.style.setProperty("--cat", n.color);
      n.el = g;

      var tip = svgEl("title");
      tip.textContent = n.entry.name + "：" + (n.entry.summary || "");
      g.appendChild(tip);
      g.appendChild(svgEl("rect", {
        "class": "dn-halo",
        x: -n.w / 2 - 4, y: -n.h / 2 - 4,
        width: n.w + 8, height: n.h + 8, rx: 14, ry: 14
      }));
      g.appendChild(svgEl("rect", {
        "class": "dn-box",
        x: -n.w / 2, y: -n.h / 2,
        width: n.w, height: n.h, rx: 10, ry: 10
      }));
      g.appendChild(svgEl("rect", {
        "class": "dn-accent",
        x: -n.w / 2 + 1, y: -n.h / 2 + 7,
        width: 4, height: n.h - 14, rx: 2, ry: 2
      }));
      var num = svgEl("text", { "class": "dn-num", x: -n.w / 2 + 14, y: -n.h / 2 + 15 });
      num.textContent = (n.entry.num || "").replace("domain:", "");
      g.appendChild(num);
      if (n.group === "ecology") {
        var tag = svgEl("text", { "class": "dn-tag", x: n.w / 2 - 10, y: -n.h / 2 + 15, "text-anchor": "end" });
        tag.textContent = "生态";
        g.appendChild(tag);
      }
      var label = svgEl("text", { "class": "dn-label", x: 2, y: 8, "text-anchor": "middle" });
      label.textContent = n.label;
      g.appendChild(label);

      nodeLayer.appendChild(g);
      nodeEls[n.id] = g;
    });

    canvas.appendChild(svg);
    scroll.appendChild(canvas);
    panel.appendChild(scroll);
    panel.appendChild(el("p", "dn-hint", "图中的领域节点与下方卡片是同一批条目；手机端可左右滑动查看完整网络。"));

    /* ---------- 交互 ---------- */
    var active = {};

    function clearHighlight() {
      graph.nodes.forEach(function (n) {
        var eln = nodeEls[n.id];
        if (eln) eln.classList.remove("is-active", "is-neighbor", "is-dim");
      });
      graph.links.forEach(function (l) {
        var edge = edgeEls[pairKey(l.a, l.b)];
        if (edge) edge.classList.remove("is-hot", "is-dim");
      });
    }

    function highlight(id) {
      var near = {};
      graph.links.forEach(function (l) {
        if (l.a === id) near[l.b] = true;
        else if (l.b === id) near[l.a] = true;
      });
      graph.nodes.forEach(function (n) {
        var eln = nodeEls[n.id];
        if (!eln) return;
        eln.classList.remove("is-active", "is-neighbor", "is-dim");
        if (n.id === id) eln.classList.add("is-active");
        else if (near[n.id]) eln.classList.add("is-neighbor");
        else eln.classList.add("is-dim");
      });
      graph.links.forEach(function (l) {
        var edge = edgeEls[pairKey(l.a, l.b)];
        if (!edge) return;
        edge.classList.remove("is-hot", "is-dim");
        if (l.a === id || l.b === id) edge.classList.add("is-hot");
        else edge.classList.add("is-dim");
      });
    }

    function applyFilters() {
      var keys = Object.keys(active);
      var has = keys.length > 0;
      clearHighlight();
      graph.nodes.forEach(function (n) {
        var eln = nodeEls[n.id];
        if (!eln) return;
        var faded = has && !active[n.group];
        eln.classList.toggle("is-faded", faded);
        eln.setAttribute("tabindex", faded ? "-1" : "0");
      });
      graph.links.forEach(function (l) {
        var edge = edgeEls[pairKey(l.a, l.b)];
        if (!edge) return;
        var a = graph.nodeById[l.a], b = graph.nodeById[l.b];
        edge.classList.toggle("is-faded", has && (!active[a.group] || !active[b.group]));
      });
      legend.querySelectorAll("[data-dn-filter]").forEach(function (btn) {
        var k = btn.getAttribute("data-dn-filter");
        btn.setAttribute("aria-pressed", active[k] ? "true" : "false");
      });
    }

    legend.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-dn-filter]");
      if (!btn) return;
      var key = btn.getAttribute("data-dn-filter");
      if (active[key]) delete active[key];
      else active[key] = true;
      applyFilters();
    });

    function nodeFromEvent(e) {
      return e.target.closest ? e.target.closest(".dn-node") : null;
    }

    svg.addEventListener("pointerover", function (e) {
      if (e.pointerType === "touch") return;
      var node = nodeFromEvent(e);
      if (!node || node.classList.contains("is-faded")) return;
      if (e.relatedTarget && node.contains(e.relatedTarget)) return;
      highlight(node.getAttribute("data-entry-id"));
    });
    svg.addEventListener("pointerout", function (e) {
      var node = nodeFromEvent(e);
      if (!node) return;
      if (e.relatedTarget && node.contains(e.relatedTarget)) return;
      clearHighlight();
    });
    svg.addEventListener("focusin", function (e) {
      var node = nodeFromEvent(e);
      if (!node || node.classList.contains("is-faded")) return;
      highlight(node.getAttribute("data-entry-id"));
    });
    svg.addEventListener("focusout", function (e) {
      if (!nodeFromEvent(e)) return;
      clearHighlight();
    });

    svg.addEventListener("click", function (e) {
      var node = nodeFromEvent(e);
      if (!node || node.classList.contains("is-faded")) return;
      var n = graph.nodeById[node.getAttribute("data-entry-id")];
      if (n) openNode(n);
    });
    svg.addEventListener("keydown", function (e) {
      var node = nodeFromEvent(e);
      if (!node) return;
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        var n = graph.nodeById[node.getAttribute("data-entry-id")];
        if (n) openNode(n);
      }
    });

    return panel;
  }

  window.DomainNetwork = {
    render: renderNetwork,
    buildGraph: buildGraph
  };
})();
