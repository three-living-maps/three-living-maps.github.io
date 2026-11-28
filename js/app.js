// ============================================================
// 三张活地图 · 前端逻辑（无框架，原生 JS）
// 结构：路由 → 页面渲染 → 详情面板 → 反馈（云数据库）
// ============================================================

(function () {
  "use strict";

  // ---------- 云服务客户端（仅公开配置，无密钥） ----------
  let db = null;
  try {
    const cloud = WorkBuddyCloud.createWorkBuddyCloud({
      endpoint: window.PUBLIC_CONFIG.endpoint,
      oauthRelayBaseUrl: window.PUBLIC_CONFIG.oauthRelayBaseUrl,
      publishableKey: window.PUBLIC_CONFIG.publishableKey
    });
    db = cloud.database;
  } catch (e) {
    console.error("云服务初始化失败", e);
  }

  const D = window.MAPS_DATA;
  const main = document.getElementById("main");
  const panel = document.getElementById("detail-panel");
  const overlay = document.getElementById("detail-overlay");
  const panelBody = document.getElementById("detail-body");
  const panelTitle = document.getElementById("detail-title");
  const panelClose = document.getElementById("detail-close");

  // 关键节点自检：缺失时给出可见提示，而不是让整页脚本静默中断
  (function assertDom() {
    const missing = [];
    if (!D || !Array.isArray(D.entries) || !D.maps) missing.push("js/data.js 内容数据");
    if (!main) missing.push("#main");
    if (!panel) missing.push("#detail-panel");
    if (!overlay) missing.push("#detail-overlay");
    if (!panelBody) missing.push("#detail-body");
    if (!panelTitle) missing.push("#detail-title");
    if (!panelClose) missing.push("#detail-close");
    if (!missing.length) return;
    const box = document.createElement("div");
    box.style.cssText = "margin:16px;padding:12px 16px;border:1px solid #e0b4b4;background:#fdf2f2;color:#94202a;border-radius:8px;font:14px/1.7 system-ui,sans-serif";
    box.textContent = "页面骨架缺少必要元素：" + missing.join("、") + "。请检查 index.html 是否被其他编辑器覆盖。";
    document.body.insertBefore(box, document.body.firstChild);
    throw new Error("缺少页面元素: " + missing.join(", "));
  })();

  let entryById = {};
  function rebuildEntryIndex() {
    entryById = {};
    D.entries.forEach(e => { entryById[e.id] = e; });
  }
  rebuildEntryIndex();

  // ---------- 工具 ----------
  function el(tag, className, text) {
    const n = document.createElement(tag);
    if (className) n.className = className;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }
  function chip(text, cls) { return el("span", "chip " + (cls || ""), text); }
  function statusChip(st) {
    return chip(st, (st === "已核实") ? "st-done" : "st-todo");
  }
  function mapChip(mapId) {
    const m = D.maps[mapId];
    return chip(m.name, "cat-" + m.accent);
  }
  function fbId(id) { return "FB-" + String(id).padStart(4, "0"); }
  function fmtTime(iso) {
    try {
      const d = new Date(iso);
      const p = n => String(n).padStart(2, "0");
      return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
    } catch (_) { return iso; }
  }

  // ---------- 路由 ----------
  function parseHash() {
    const h = location.hash || "#/home";
    const m = h.match(/^#\/([\w-]+)(?:\?(.*))?$/);
    if (!m) return { view: "home", query: {} };
    const query = {};
    if (m[2]) m[2].split("&").forEach(kv => {
      const i = kv.indexOf("=");
      if (i > 0) query[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1));
    });
    return { view: m[1], query: query };
  }

  function navigate(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  function updateNav(view) {
    document.querySelectorAll(".site-nav a").forEach(a => {
      a.classList.toggle("active", a.dataset.nav === view);
    });
  }

  // ---------- 详情面板（侧边 / 移动端全屏） ----------
  let panelOpen = false;
  let detailStack = [];      // 跳转历史，用于“返回上一个条目”
  let lastFocused = null;    // 关闭后恢复焦点

  function openEntry(id, opts) {
    const entry = entryById[id];
    if (!entry) return;
    opts = opts || {};
    if (panelOpen) {
      // 面板已打开：把当前条目压栈，供“返回上一个查看的条目”使用
      if (currentEntryId && currentEntryId !== id) detailStack.push(currentEntryId);
    } else {
      // 首次打开：记录焦点来源（优先使用触发卡片，保证关闭后回到原位）
      lastFocused = opts.trigger || document.activeElement;
      detailStack = [];
    }
    currentEntryId = id;
    renderPanel(entry);
    if (!panelOpen) {
      panel.hidden = false;
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
      panelOpen = true;
    }
    panelClose.focus();
  }

  let currentEntryId = null;

  function renderPanel(entry) {
    panelTitle.textContent = entry.name;

    // 字段取值兼容：既支持 detail 内嵌，也支持条目顶层书写
    const det = entry.detail || {};
    const related = det.related || entry.related || [];
    const sources = det.sources || entry.sources || [];
    const understanding = det.understanding || entry.understanding || "";
    const framework = det.framework || entry.framework || null;
    const example = det.example || entry.example || null;

    const body = panelBody;
    body.textContent = "";

    // 顶部信息
    const chips = el("div", "card-chips");
    chips.appendChild(mapChip(entry.map));
    if (entry.num) chips.appendChild(chip(entry.num, "num-chip"));
    chips.appendChild(chip(entry.category, "cat-" + D.maps[entry.map].accent));
    chips.appendChild(statusChip(entry.status));
    body.appendChild(chips);

    // 返回上一个条目
    if (detailStack.length > 0) {
      const back = el("button", "rel-back", "← 返回上一个查看的条目");
      back.type = "button";
      back.addEventListener("click", () => {
        const prev = detailStack.pop();
        if (prev) { currentEntryId = prev; renderPanel(entryById[prev]); panelClose.focus(); }
      });
      const wrap = el("p");
      wrap.style.margin = "10px 0 0";
      wrap.appendChild(back);
      body.appendChild(wrap);
    }

    // 资源档案（生态条目：形式 / 语言 / 难度 / 费用 / 入口）
    const profile = entry.profile || det.profile || null;
    if (profile) {
      body.appendChild(el("h3", null, "资源档案"));
      const box = el("div", "eco-profile");
      Object.keys(profile).forEach(k => {
        const v = String(profile[k] == null ? "" : profile[k]);
        if (!v) return;
        const row = el("div", "eco-profile-row");
        row.appendChild(el("span", "eco-profile-k", k));
        if (/^https?:\/\//.test(v)) {
          const a = el("a", "eco-profile-v", v);
          a.href = v;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          row.appendChild(a);
        } else {
          row.appendChild(el("span", "eco-profile-v", v));
        }
        box.appendChild(row);
      });
      if (box.childNodes.length) body.appendChild(box);
      body.appendChild(el("p", "map-entry-hint", "档案字段为初稿，入口与费用信息待核实（见来源）。"));
    }

    // 基本说明
    body.appendChild(el("h3", null, "基本说明"));
    (det.basic || []).forEach(t => body.appendChild(el("p", null, t)));

    // 与选题的关系
    body.appendChild(el("h3", null, "与选题的关系"));
    body.appendChild(el("p", null, det.relation || ""));

    // 三条成长路线
    if (entry.role || (entry.roles && entry.roles.length)) {
      body.appendChild(el("h3", null, "三条成长路线怎么看"));
      if (entry.role) body.appendChild(el("p", null, "主要视角：" + entry.role));
      const roleList = el("div", "role-list");
      (entry.roles || []).forEach(r => {
        const item = el("div", "role-item");
        item.appendChild(el("span", "role-name", r.role));
        item.appendChild(el("span", "role-text", r.text));
        roleList.appendChild(item);
      });
      body.appendChild(roleList);
    }

    // 应用举例
    if (det.application) {
      body.appendChild(el("h3", null, "应用举例"));
      body.appendChild(el("p", null, det.application));
    }

    // 相关条目（跨地图关联，含理由）
    if (related.length) {
      body.appendChild(el("h3", null, "相关条目"));
      related.forEach(rel => {
        const target = entryById[rel.to];
        if (!target) return;
        const box = el("div", "detail-related");
        const head = el("div");
        head.appendChild(chip(D.maps[target.map].name, "cat-" + D.maps[target.map].accent));
        head.appendChild(document.createTextNode(" "));
        const nameBtn = el("button", "rel-back");
        nameBtn.type = "button";
        nameBtn.textContent = target.name + " →";
        nameBtn.addEventListener("click", () => openEntry(rel.to, { fromRelatedJump: true }));
        head.appendChild(nameBtn);
        box.appendChild(head);
        box.appendChild(el("p", "rel-reason", "关联理由：" + rel.reason));
        body.appendChild(box);
      });
    }

    // 来源或依据
    if (sources.length) {
      body.appendChild(el("h3", null, "来源或依据"));
      const ul = el("ul", "src");
      sources.forEach(s => {
        const li = el("li");
        if (s.url) {
          const a = el("a", null, s.label);
          a.href = s.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          li.appendChild(a);
        } else {
          li.textContent = s.label;
        }
        ul.appendChild(li);
      });
      body.appendChild(ul);
    }

    // 认知地图：填写框架与教学示例
    if (framework) {
      body.appendChild(el("h3", null, "填写框架"));
      const box = el("div", "framework-box");
      box.appendChild(el("h4", null, framework.title));
      const ul = el("ul");
      (framework.items || []).forEach(t => ul.appendChild(el("li", null, t)));
      box.appendChild(ul);
      if (framework.note) {
        box.appendChild(el("p", null, framework.note)).style.margin = "8px 0 0";
      }
      body.appendChild(box);
    }
    if (example) {
      body.appendChild(el("h3", null, "教学示例"));
      const box = el("div", "example-box");
      box.appendChild(el("span", "tag-unverified", "演示示例 · 未经验证"));
      box.appendChild(el("h4", null, example.title));
      const ul = el("ul");
      (example.items || []).forEach(t => ul.appendChild(el("li", null, t)));
      box.appendChild(ul);
      if (example.note) {
        box.appendChild(el("p", null, example.note)).style.margin = "8px 0 0";
      }
      body.appendChild(box);
    }

    // 当前理解与尚存问题
    body.appendChild(el("h3", null, "当前理解与尚存问题"));
    body.appendChild(el("p", null, understanding));
    if (det.questions) body.appendChild(el("p", null, "尚存问题：" + det.questions));

    if (det.learningEntry) {
      body.appendChild(el("h3", null, "后续学习入口"));
      body.appendChild(el("p", null, det.learningEntry));
    }

    // 编辑入口
    const editBtn = el("button", "btn btn-outline detail-edit-btn", "编辑此条目");
    editBtn.type = "button";
    editBtn.addEventListener("click", () => {
      closePanel();
      navigate("#/edit?entry=" + encodeURIComponent(entry.id));
    });
    body.appendChild(editBtn);

    // 反馈入口
    const fbBtn = el("button", "btn btn-primary", "对此内容提反馈");
    fbBtn.type = "button";
    fbBtn.addEventListener("click", () => {
      closePanel();
      navigate("#/feedback?map=" + encodeURIComponent(entry.map) + "&entry=" + encodeURIComponent(entry.id));
    });
    body.appendChild(fbBtn);
  }

  function closePanel() {
    if (!panelOpen) return;
    panelOpen = false;
    panel.hidden = true;
    overlay.hidden = true;
    document.body.style.overflow = "";
    currentEntryId = null;
    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }
  }

  panelClose.addEventListener("click", closePanel);
  overlay.addEventListener("click", closePanel);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && panelOpen) closePanel();
  });

  // ---------- 卡片 ----------
  function entryCard(entry) {
    const card = el("button", "entry-card");
    card.type = "button";
    card.setAttribute("aria-haspopup", "dialog");

    const chips = el("div", "card-chips");
    if (entry.num) chips.appendChild(chip(entry.num, "num-chip"));
    chips.appendChild(chip(entry.category, "cat-" + D.maps[entry.map].accent));
    chips.appendChild(statusChip(entry.status));
    card.appendChild(chips);

    card.appendChild(el("h3", "card-name", entry.name));
    card.appendChild(el("p", "card-summary", entry.summary));
    if (entry.profile) {
      const bits = [];
      if (entry.profile["形式"]) bits.push(entry.profile["形式"]);
      if (entry.profile["难度"]) bits.push(entry.profile["难度"]);
      if (bits.length) card.appendChild(el("p", "card-profile", bits.join(" · ")));
    }
    card.appendChild(el("span", "card-more", "查看详情 →"));

    card.addEventListener("click", () => openEntry(entry.id, { trigger: card }));
    return card;
  }

  // ---------- 页面：首页 ----------
  function renderHome() {
    main.textContent = "";
    const hero = el("section", "home-hero");
    hero.appendChild(el("h1", null, "选题：" + D.topic.title));
    const q = el("p", "hero-question");
    q.appendChild(el("span", "hq-label", "主线问题"));
    q.appendChild(el("span", "hq-text", "机器学习为什么需要数学"));
    hero.appendChild(q);
    hero.appendChild(el("p", null, D.topic.intro));
    hero.appendChild(el("p", null, "三张地图围绕这一主线层层递进、相互印证：先由领域地图定「学什么数学」，再由生态地图找「去哪学、用什么练」，最后由认知地图检验「是否真的懂」。带着问题出发，让每一步学习都有数学的依据。本平台为第一阶段基础原型，内容随课程学习持续更新；标注「待核实 / 待阅读」的条目尚未核实。"));
    main.appendChild(hero);

    main.appendChild(el("h2", "section-h", "三张地图入口"));
    main.appendChild(el("p", "map-entry-hint", "点击卡片进入对应地图；每张地图采用“分类 → 条目卡片 → 查看详情 → 跳转关联条目”的结构。"));

    const grid = el("div", "card-grid");
    Object.values(D.maps).forEach(m => {
      const count = D.entries.filter(e => e.map === m.id).length;
      const card = el("button", "entry-card");
      card.type = "button";
      const chips = el("div", "card-chips");
      chips.appendChild(chip(m.name, "cat-" + m.accent));
      chips.appendChild(chip(count + " 个示例条目"));
      card.appendChild(chips);
      card.appendChild(el("h3", "card-name", m.name));
      card.appendChild(el("p", "card-summary", m.purpose));
      card.appendChild(el("span", "card-more", "进入" + m.name + " →"));
      card.addEventListener("click", () => navigate("#/" + m.id));
      grid.appendChild(card);
    });
    main.appendChild(grid);

    main.appendChild(el("h2", "section-h", "平台版本"));
    const v = D.versions[0];
    const vline = el("div", "version-line");
    const s1 = el("span");
    s1.appendChild(el("strong", null, "当前版本：" + v.version));
    vline.appendChild(s1);
    vline.appendChild(el("span", null, "日期：" + v.date));
    vline.appendChild(el("span", null, "摘要：" + v.summary));
    const linkUpdates = el("a", null, "查看更新记录 →");
    linkUpdates.href = "#/updates";
    vline.appendChild(linkUpdates);
    const linkFb = el("a", null, "提交反馈与建议 →");
    linkFb.href = "#/feedback";
    vline.appendChild(linkFb);
    main.appendChild(vline);

    main.appendChild(el("h2", "section-h", "公开编辑"));
    main.appendChild(el("p", "map-entry-hint", "本站内容保存在 GitHub 仓库。任何访客都可以在「参与编辑」页本地修改、预览并复制；有 GitHub 账号可直接编辑或发起 PR，组织成员（需 Write 权限）可直接推送。"));
    const editCta = el("a", "btn btn-primary", "进入参与编辑页 →");
    editCta.href = "#/edit";
    main.appendChild(editCta);
  }

  // ---------- 页面：三张地图 ----------
  /* 资源组合路线：把生态条目串成带顺序的路线，每站一个建议的上手小任务 */
  function renderBundles() {
    const bundles = D.resourceBundles || [];
    if (!bundles.length) return;
    main.appendChild(el("h2", "section-h", "资源组合路线"));
    main.appendChild(el("p", "map-entry-hint", "三类条目怎么搭配着用：每条路线把资源串成一条顺序，每站带一个建议的上手小任务，点击直达条目。组合为本组建议的搭配顺序，尚未逐站实践。"));
    const grid = el("div", "bundle-grid");
    bundles.forEach(b => {
      const card = el("div", "bundle-card");
      card.appendChild(el("h3", "bundle-name", b.name));
      if (b.tag) card.appendChild(el("p", "bundle-tag", b.tag));
      const ol = el("ol", "bundle-steps");
      (b.steps || []).forEach((s, i) => {
        const li = el("li", "bundle-step");
        const target = entryById[s.to];
        const btn = el("button", "bundle-target");
        btn.type = "button";
        btn.textContent = (target ? (target.num ? target.num + " " : "") + target.name : s.to) + " →";
        btn.addEventListener("click", () => openEntry(s.to, { trigger: btn }));
        li.appendChild(el("span", "bundle-no", String(i + 1)));
        li.appendChild(btn);
        if (s.task) li.appendChild(el("p", "bundle-task", s.task));
        ol.appendChild(li);
      });
      card.appendChild(ol);
      grid.appendChild(card);
    });
    main.appendChild(grid);
  }

  function renderMap(mapId) {
    const m = D.maps[mapId];
    main.textContent = "";
    main.appendChild(el("h1", "page-title", m.name));
    main.appendChild(el("p", "page-lede", m.purpose));
    main.appendChild(el("p", "map-note", m.categoryNote + " · 点击卡片查看详情，详情中可跳转关联条目"));

    if (mapId === "domain" && window.DomainNetwork && typeof window.DomainNetwork.render === "function") {
      main.appendChild(window.DomainNetwork.render());
      main.appendChild(el("h2", "section-h", "全部条目（按类别）"));
      main.appendChild(el("p", "map-entry-hint", "网络中的领域节点与下方卡片是同一批条目；点击任一入口都能查看详情。"));
    }

    if (mapId === "ecology") {
      if (window.EcologyNetwork && typeof window.EcologyNetwork.render === "function") {
        main.appendChild(window.EcologyNetwork.render());
      }
      renderBundles();
      main.appendChild(el("h2", "section-h", "全部条目（按类别）"));
      main.appendChild(el("p", "map-entry-hint", "网络中的资源节点与下方卡片是同一批条目；点击任一入口都能查看详情。"));
    }

    const categories = [];
    D.entries.forEach(e => {
      if (e.map === mapId && categories.indexOf(e.category) === -1) categories.push(e.category);
    });

    categories.forEach(cat => {
      main.appendChild(el("h2", "section-h", cat));
      const grid = el("div", "card-grid");
      D.entries.filter(e => e.map === mapId && e.category === cat).forEach(e => {
        grid.appendChild(entryCard(e));
      });
      main.appendChild(grid);
    });
  }

  // ---------- 页面：更新记录 ----------
  let expandedVersions = {};

  /* 版本 → 反馈：静态 feedbackIds + 从数据库反查 related_version 的动态关联。
     管理员只需在云数据库里给反馈填 related_version / 给版本填 feedbackIds，
     无需改代码，两个方向的跳转都会自动出现。 */
  function renderVersionFeedbackRefs(box, v) {
    box.textContent = "";
    const d = v.details || {};
    const staticIds = (d.feedbackIds || []).map(String);
    const seen = {};
    const buttons = [];

    function addRef(id, label) {
      const key = String(id);
      if (seen[key]) return;
      seen[key] = true;
      const b = el("button", "fb-ref", label || fbId(id));
      b.type = "button";
      b.addEventListener("click", () => navigate("#/feedback?fbid=" + encodeURIComponent(id)));
      if (buttons.length) box.appendChild(document.createTextNode(" "));
      box.appendChild(b);
      buttons.push(b);
    }

    staticIds.forEach(id => addRef(id));

    if (!db) {
      if (!buttons.length) box.textContent = "暂无（本版本处理过的反馈编号将在此列出，并与反馈页互相跳转）";
      return;
    }
    if (!buttons.length) box.textContent = "正在读取相关反馈…";
    db.from("feedback").select("*").order("created_at", { ascending: false }).limit(200)
      .then(({ data, error }) => {
        if (error) throw error;
        if (!document.contains(box)) return;
        if (!buttons.length) box.textContent = "";
        const rows = (data || []).filter(r => r.related_version === v.version);
        rows.forEach(r => addRef(r.id));
        if (!buttons.length) box.textContent = "暂无（本版本处理过的反馈编号将在此列出，并与反馈页互相跳转）";
      })
      .catch(() => {
        if (!document.contains(box)) return;
        box.textContent = "相关反馈读取失败（网络或服务异常），请稍后重试。";
      });
  }

  function renderUpdates(query) {
    main.textContent = "";
    main.appendChild(el("h1", "page-title", "更新记录"));
    main.appendChild(el("p", "page-lede", "按时间倒序记录已经发生的修改；尚未测试的内容如实标注“待测试”。新增版本时在列表最前方追加，不覆盖历史记录。"));

    /* 从反馈卡片“对应版本”跳来时，自动展开目标版本 */
    const focusVersion = query && query.version ? String(query.version) : null;
    if (focusVersion) {
      const fi = D.versions.findIndex(x => x.version === focusVersion);
      if (fi >= 0) expandedVersions[fi] = true;
    }
    let focusCard = null;

    D.versions.forEach((v, idx) => {
      const card = el("div", "version-card");
      const head = el("button", "version-head");
      head.type = "button";
      head.setAttribute("aria-expanded", String(!!expandedVersions[idx]));
      head.appendChild(el("span", "version-no", v.version));
      head.appendChild(el("span", "version-date", "日期：" + v.date));
      head.appendChild(el("span", "version-sum", v.summary));
      card.appendChild(head);

      const isOpen = !!expandedVersions[idx];
      if (isOpen) {
        const body = el("div", "version-body");
        const d = v.details;

        body.appendChild(el("h4", null, "涉及范围"));
        body.appendChild(el("p", null, d.scope));

        body.appendChild(el("h4", null, "具体修改"));
        const ul1 = el("ul");
        d.changes.forEach(t => ul1.appendChild(el("li", null, t)));
        body.appendChild(ul1);

        body.appendChild(el("h4", null, "修改原因与依据"));
        body.appendChild(el("p", null, d.reason));

        body.appendChild(el("h4", null, "尚存问题"));
        const ul2 = el("ul");
        d.issues.forEach(t => ul2.appendChild(el("li", null, t)));
        body.appendChild(ul2);

        body.appendChild(el("h4", null, "下一步计划"));
        const ul3 = el("ul");
        d.next.forEach(t => ul3.appendChild(el("li", null, t)));
        body.appendChild(ul3);

        body.appendChild(el("h4", null, "实际分工"));
        body.appendChild(el("p", null, d.members));

        body.appendChild(el("h4", null, "检查结果"));
        body.appendChild(el("p", null, d.check));

        body.appendChild(el("h4", null, "相关反馈"));
        const refBox = el("p", "fb-ref-box");
        body.appendChild(refBox);
        renderVersionFeedbackRefs(refBox, v);

        card.appendChild(body);
      }

      head.addEventListener("click", () => {
        expandedVersions[idx] = !expandedVersions[idx];
        renderUpdates();
      });
      main.appendChild(card);
      if (focusVersion && v.version === focusVersion) focusCard = card;
    });

    if (focusCard) {
      setTimeout(() => {
        if (document.contains(focusCard)) {
          focusCard.scrollIntoView({ behavior: "smooth", block: "start" });
          focusCard.classList.add("version-focus");
        }
      }, 80);
    }
  }

  // ---------- 页面：反馈与建议 ----------
  let fbCache = { state: "idle", items: [] };   // idle | loading | ok | error
  let fbFilters = { map: "全部", status: "全部" };
  let fbCooldownUntil = 0;                       // 基本频率限制（内存级）
  let fbSubmitting = false;

  const FB_TARGET_LABELS = {
    "全站": "全站", "领域地图": "领域地图", "生态地图": "生态地图",
    "认知地图": "认知地图", "更新记录": "更新记录"
  };

  function targetLabel(item) {
    let t = FB_TARGET_LABELS[item.target_map] || item.target_map || "全站";
    if (item.target_entry_id && entryById[item.target_entry_id]) {
      t += " · " + entryById[item.target_entry_id].name;
    }
    return t;
  }

  function renderFeedback(query) {
    main.textContent = "";
    main.appendChild(el("h1", "page-title", "反馈与建议"));
    const demo = !!(window.WorkBuddyCloud && window.WorkBuddyCloud.__demoMode);
    main.appendChild(el("p", "page-lede", demo
      ? "反馈保存在本机浏览器的演示存储中（仅本机可见，未连接共享数据库）。提出反馈时请写清：哪里有问题、为什么有疑问、建议怎样修改。"
      : "反馈公开保存、跨设备可见。提出反馈时请写清：哪里有问题、为什么有疑问、建议怎样修改。"));

    const ghNote = el("p", "map-entry-hint");
    ghNote.appendChild(document.createTextNode("跨设备反馈 / 修改建议："));
    const ghLink = el("a", null, "在 GitHub 提交 Issue");
    ghLink.href = "https://github.com/three-living-maps/three-living-maps.github.io/issues/new?title=" +
      encodeURIComponent("[反馈] 三张活地图") + "&body=" +
      encodeURIComponent("请说明：哪里有问题、为什么有疑问、建议怎样修改。");
    ghLink.target = "_blank";
    ghLink.rel = "noopener noreferrer";
    ghNote.appendChild(ghLink);
    ghNote.appendChild(document.createTextNode("（跨设备公开；本页下方表单是本地演示存储）"));
    main.appendChild(ghNote);

    /* 版本记录里的反馈编号按钮会带 ?fbid=；兼容 "12" 与 "FB-0012" 两种写法 */
    let highlightFbId = null;
    if (query && query.fbid) {
      const raw = String(query.fbid);
      const fm = raw.match(/^FB-0*(\d+)$/i);
      highlightFbId = fm ? String(Number(fm[1])) : raw;
    }

    const layout = el("div", "fb-layout");

    // ===== 表单 =====
    const formPanel = el("section", "fb-panel");
    formPanel.setAttribute("aria-label", "提交反馈");
    formPanel.appendChild(el("h3", null, "提交反馈"));

    const notice = el("p", "fb-notice", "反馈内容将公开展示，请勿填写个人隐私、账号凭据或敏感信息。昵称为自行填写，不作为身份依据；无需提供学号、手机号等个人信息。");
    formPanel.appendChild(notice);

    const form = el("form");
    form.setAttribute("novalidate", "");

    // 反馈对象
    const fTarget = el("div", "field");
    const lb1 = el("label"); lb1.setAttribute("for", "fb-target"); lb1.textContent = "反馈对象";
    fTarget.appendChild(lb1);
    const selTarget = el("select"); selTarget.id = "fb-target";
    const optAll = el("option", null, "全站"); optAll.value = "全站";
    selTarget.appendChild(optAll);
    Object.values(D.maps).forEach(m => {
      const og = el("optgroup"); og.label = m.name + "（整张地图）";
      const o = el("option", null, m.name); o.value = m.name;
      og.appendChild(o); selTarget.appendChild(og);
      const ogEntry = el("optgroup"); ogEntry.label = m.name + "条目";
      D.entries.filter(e => e.map === m.id).forEach(e => {
        const oe = el("option", null, e.name); oe.value = e.id;
        oe.dataset.map = m.id;
        ogEntry.appendChild(oe);
      });
      selTarget.appendChild(ogEntry);
    });
    const ogUpd = el("option", null, "更新记录"); ogUpd.value = "更新记录";
    selTarget.appendChild(ogUpd);
    fTarget.appendChild(selTarget);
    form.appendChild(fTarget);

    // 类型
    const fType = el("div", "field");
    const lb2 = el("label"); lb2.setAttribute("for", "fb-type"); lb2.textContent = "类型";
    fType.appendChild(lb2);
    const selType = el("select"); selType.id = "fb-type";
    D.feedbackTypes.forEach(t => { const o = el("option", null, t); o.value = t; selType.appendChild(o); });
    fType.appendChild(selType);
    form.appendChild(fType);

    // 具体内容
    const fContent = el("div", "field");
    const lb3 = el("label"); lb3.setAttribute("for", "fb-content"); lb3.textContent = "具体内容（必填，2000 字以内）";
    fContent.appendChild(lb3);
    const taContent = el("textarea"); taContent.id = "fb-content";
    taContent.maxLength = 2000;
    taContent.placeholder = "哪里有问题？为什么有疑问？建议怎样修改？";
    fContent.appendChild(taContent);
    form.appendChild(fContent);

    // 参考链接
    const fUrl = el("div", "field");
    const lb4 = el("label"); lb4.setAttribute("for", "fb-url"); lb4.textContent = "依据或参考链接（选填，http/https）";
    fUrl.appendChild(lb4);
    const inUrl = el("input"); inUrl.id = "fb-url"; inUrl.type = "url";
    inUrl.placeholder = "https://…";
    fUrl.appendChild(inUrl);
    form.appendChild(fUrl);

    // 昵称
    const fNick = el("div", "field");
    const lb5 = el("label"); lb5.setAttribute("for", "fb-nick"); lb5.textContent = "昵称（选填，默认匿名）";
    fNick.appendChild(lb5);
    const inNick = el("input"); inNick.id = "fb-nick"; inNick.type = "text";
    inNick.maxLength = 50;
    fNick.appendChild(inNick);
    form.appendChild(fNick);

    const submitBtn = el("button", "btn btn-primary", "提交反馈");
    submitBtn.type = "submit";
    form.appendChild(submitBtn);

    const msg = el("p", "fb-msg");
    form.appendChild(msg);
    formPanel.appendChild(form);

    form.addEventListener("submit", async ev => {
      ev.preventDefault();
      if (fbSubmitting) return;
      msg.className = "fb-msg"; msg.textContent = "";

      const content = taContent.value.trim();
      if (!content) { msg.className = "fb-msg err"; msg.textContent = "请填写具体内容后再次提交。"; taContent.focus(); return; }
      if (content.length > 2000) { msg.className = "fb-msg err"; msg.textContent = "内容超过 2000 字，请精简后提交。"; return; }

      let urlVal = inUrl.value.trim();
      if (urlVal && !/^https?:\/\/\S+$/.test(urlVal)) {
        msg.className = "fb-msg err"; msg.textContent = "参考链接必须以 http:// 或 https:// 开头的有效地址。";
        inUrl.focus(); return;
      }

      // 对象解析：下拉框的值可能是“全站 / 更新记录 / 地图名 / 条目id”
      let targetMap = selTarget.value, targetEntry = null;
      if (D.maps[targetMap]) {
        targetMap = D.maps[targetMap].name;
      } else if (targetMap !== "全站" && targetMap !== "更新记录") {
        const e = entryById[targetMap];
        if (e) { targetEntry = e.id; targetMap = D.maps[e.map].name; }
        else { targetMap = "全站"; }
      }

      if (Date.now() < fbCooldownUntil) {
        msg.className = "fb-msg err";
        msg.textContent = "提交过于频繁，请稍候 " + Math.ceil((fbCooldownUntil - Date.now()) / 1000) + " 秒后再试。";
        return;
      }

      fbSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "提交中…";

      const payload = {
        target_map: targetMap,
        target_entry_id: targetEntry,
        category: selType.value,
        content: content,
        reference_url: urlVal || null,
        nickname: inNick.value.trim() || null
      };

      try {
        const { data, error } = await db.from("feedback").insert(payload).select();
        if (error) throw error;
        if (!Array.isArray(data) || data.length === 0) throw new Error("写入未被确认");
        msg.className = "fb-msg ok";
        msg.textContent = "提交成功，反馈编号 " + fbId(data[0].id) + "。反馈内容将公开展示，感谢你的意见。";
        taContent.value = ""; inUrl.value = "";
        fbCooldownUntil = Date.now() + 30 * 1000;
        fbCache.state = "idle";
        loadList();
      } catch (err) {
        console.error(err);
        msg.className = "fb-msg err";
        msg.textContent = "提交失败：" + (err && err.message ? err.message : "网络或服务异常") + "。表单内容已保留，可直接重试。";
      } finally {
        fbSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = "提交反馈";
      }
    });

    layout.appendChild(formPanel);

    // ===== 列表 =====
    const listPanel = el("section");
    listPanel.setAttribute("aria-label", "已有反馈");
    listPanel.appendChild(el("h3", null, "已有反馈（按时间倒序）"));

    const filters = el("div", "fb-filters");
    const lbM = el("label"); lbM.textContent = "地图：";
    const selM = el("select");
    ["全部", "领域地图", "生态地图", "认知地图", "更新记录", "全站"].forEach(t => {
      const o = el("option", null, t); o.value = t; selM.appendChild(o);
    });
    selM.value = fbFilters.map;
    selM.addEventListener("change", () => { fbFilters.map = selM.value; renderFeedbackList(); });
    lbM.appendChild(selM);
    filters.appendChild(lbM);

    const lbS = el("label"); lbS.textContent = "处理状态：";
    const selS = el("select");
    ["全部", "待处理", "处理中", "已处理"].forEach(t => {
      const o = el("option", null, t); o.value = t; selS.appendChild(o);
    });
    selS.value = fbFilters.status;
    selS.addEventListener("change", () => { fbFilters.status = selS.value; renderFeedbackList(); });
    lbS.appendChild(selS);
    filters.appendChild(lbS);
    listPanel.appendChild(filters);

    const listArea = el("div");
    listPanel.appendChild(listArea);
    layout.appendChild(listPanel);
    main.appendChild(layout);

    function renderFeedbackList() {
      listArea.textContent = "";
      if (fbCache.state === "loading") {
        listArea.appendChild(el("div", "fb-empty", "反馈加载中…"));
        return;
      }
      if (fbCache.state === "error") {
        const box = el("div", "fb-error-banner", "反馈加载失败（网络或服务异常）。这不是“暂无反馈”，请检查网络后重试。");
        const retry = el("button", "btn btn-sm", "重试");
        retry.type = "button";
        retry.style.marginLeft = "10px";
        retry.addEventListener("click", loadList);
        box.appendChild(retry);
        listArea.appendChild(box);
        return;
      }
      let items = fbCache.items;
      if (fbFilters.map !== "全部") items = items.filter(i => i.target_map === fbFilters.map);
      if (fbFilters.status !== "全部") items = items.filter(i => i.status === fbFilters.status);
      if (!items.length) {
        listArea.appendChild(el("div", "fb-empty", highlightFbId
          ? "未找到编号 " + fbId(highlightFbId) + " 的反馈（可能已被清理），或当前筛选条件下不显示。"
          : "暂无符合条件的反馈。欢迎提交第一条反馈。"));
        return;
      }
      items.forEach(item => {
        const card = el("article", "fb-card");
        card.setAttribute("data-fbid", String(item.id));
        const meta = el("div", "fb-meta");
        meta.appendChild(el("span", "fb-no", fbId(item.id)));
        meta.appendChild(chip(targetLabel(item)));
        meta.appendChild(chip(item.category));
        const st = chip(item.status, "status-chip status-" + item.status);
        meta.appendChild(st);
        meta.appendChild(el("span", null, "· " + (item.nickname || "匿名")));
        meta.appendChild(el("span", null, "· " + fmtTime(item.created_at)));
        card.appendChild(meta);

        card.appendChild(el("p", "fb-content", item.content));
        if (item.reference_url) {
          const p = el("p", "fb-link");
          p.appendChild(el("span", null, "参考链接："));
          const a = el("a", null, item.reference_url);
          a.href = item.reference_url; a.target = "_blank"; a.rel = "noopener noreferrer";
          p.appendChild(a);
          card.appendChild(p);
        }
        if (item.related_version) {
          const p = el("p", "fb-link");
          p.appendChild(document.createTextNode("对应版本："));
          const b = el("button", "fb-ref", item.related_version);
          b.type = "button";
          b.addEventListener("click", () => {
            navigate("#/updates?version=" + encodeURIComponent(item.related_version));
          });
          p.appendChild(b);
          card.appendChild(p);
        }
        if (item.reply) {
          const r = el("div", "fb-reply");
          r.appendChild(el("strong", null, "小组回复："));
          r.appendChild(el("span", null, item.reply));
          card.appendChild(r);
        }
        listArea.appendChild(card);
      });
      applyFbHighlight();
    }

    /* 从版本记录跳转到某条反馈：定位 + 高亮；若被筛选隐藏则自动放宽筛选。 */
    function applyFbHighlight() {
      if (!highlightFbId) return;
      let target = null;
      Array.prototype.forEach.call(listArea.querySelectorAll(".fb-card"), c => {
        if (c.getAttribute("data-fbid") === highlightFbId) target = c;
      });
      if (target) {
        target.classList.add("fb-highlight");
        setTimeout(() => {
          if (document.contains(target)) {
            target.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 80);
      } else if (fbFilters.map !== "全部" || fbFilters.status !== "全部") {
        fbFilters.map = "全部"; fbFilters.status = "全部";
        selM.value = "全部"; selS.value = "全部";
        renderFeedbackList();
      }
    }

    function loadList() {
      if (!db) { fbCache.state = "error"; renderFeedbackList(); return; }
      fbCache.state = "loading";
      renderFeedbackList();
      db.from("feedback").select("*").order("created_at", { ascending: false }).limit(200)
        .then(({ data, error }) => {
          if (error) throw error;
          fbCache.items = data || [];
          fbCache.state = "ok";
        })
        .catch(() => { fbCache.state = "error"; })
        .finally(renderFeedbackList);
    }

    // 预填反馈对象（从条目详情或链接进入）
    if (query && query.entry && entryById[query.entry]) {
      selTarget.value = query.entry;
      taContent.focus();
    } else if (query && query.map && D.maps[query.map]) {
      selTarget.value = D.maps[query.map].name;
    }

    loadList();
  }

  // ---------- 页面：参与编辑 ----------
  function renderEdit(query) {
    query = query || {};
    const REPO = "https://github.com/three-living-maps/three-living-maps.github.io";
    const EDIT_DATA = REPO + "/edit/main/js/data.js";
    const EDIT_HTML = REPO + "/edit/main/index.html";
    const NEW_ISSUE = REPO + "/issues/new?title=" + encodeURIComponent("[编辑建议] 三张活地图") +
      "&body=" + encodeURIComponent("请说明要改哪里、为什么改、依据是什么；也可以把导出的 data.js 粘贴到这里。");
    const CONTRIB = REPO + "/blob/main/CONTRIBUTING.md";

    main.textContent = "";
    main.appendChild(el("h1", "page-title", "参与编辑"));
    main.appendChild(el("p", "page-lede", "本站是公开的静态站点，全部内容保存在 GitHub 仓库。任何访客都可以在下面本地修改、预览并复制；要把修改公开，需要提交 GitHub 编辑 / PR，或者把导出的 data.js 发给小组。"));

    const intro = el("section", "edit-panel");
    intro.appendChild(el("h2", null, "公开编辑方式"));
    intro.appendChild(el("p", "edit-note", "直接编辑（需要 GitHub 账号）：组织成员需有仓库 Write 权限，可直接推送；其他 GitHub 用户会被自动 fork 并提交 Pull Request。匿名访客可以使用下方的本地编辑器，把改动导出后交给小组或贴到 Issue。"));
    const actions = el("div", "edit-actions");
    function extLink(href, text, primary) {
      const a = el("a", "btn " + (primary ? "btn-primary" : "btn-outline"), text);
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      actions.appendChild(a);
      return a;
    }
    extLink(EDIT_DATA, "在 GitHub 编辑 data.js", true);
    extLink(EDIT_HTML, "编辑首页 HTML");
    extLink(NEW_ISSUE, "提交修改建议 Issue");
    extLink(CONTRIB, "阅读贡献指南");
    intro.appendChild(actions);
    intro.appendChild(el("p", "edit-note", "编辑规则：保持 id 稳定；分类使用中文名；related 只能指向已存在的 id；没有来源时不要删掉「待核实 / 待阅读」。"));
    main.appendChild(intro);

    const panel = el("section", "edit-panel");
    const head = el("div", "edit-panel-head");
    head.appendChild(el("h2", null, "本地编辑 data.js"));
    head.appendChild(el("span", "edit-badge", "仅本机预览"));
    panel.appendChild(head);

    const focusEntry = query.entry ? entryById[query.entry] : null;
    if (focusEntry) {
      panel.appendChild(el("p", "edit-note", "正在编辑：" + focusEntry.name + "（" + focusEntry.id + "）。可以用下方「定位条目」跳转。"));
    }

    const jumpRow = el("div", "edit-jump");
    jumpRow.appendChild(el("label", null, "定位条目"));
    const jump = document.createElement("select");
    const optAll = document.createElement("option");
    optAll.value = "";
    optAll.textContent = "（选择条目…）";
    jump.appendChild(optAll);
    D.entries.forEach(function (e) {
      const op = document.createElement("option");
      op.value = e.id;
      op.textContent = (e.num ? e.num + " · " : "") + e.name;
      jump.appendChild(op);
    });
    jumpRow.appendChild(jump);
    panel.appendChild(jumpRow);

    const ta = document.createElement("textarea");
    ta.className = "edit-json";
    ta.spellcheck = false;
    ta.setAttribute("aria-label", "编辑 MAPS_DATA JSON");
    ta.value = JSON.stringify(D, null, 2);
    panel.appendChild(ta);

    const controls = el("div", "edit-controls");
    const applyBtn = el("button", "btn btn-primary", "应用预览（仅本机）");
    applyBtn.type = "button";
    const copyBtn = el("button", "btn btn-outline", "复制为 data.js");
    copyBtn.type = "button";
    const downloadBtn = el("button", "btn btn-outline", "下载 data.js");
    downloadBtn.type = "button";
    const resetBtn = el("button", "btn btn-outline", "重置文本");
    resetBtn.type = "button";
    const ghBtn = el("a", "btn btn-outline", "在 GitHub 编辑");
    ghBtn.href = EDIT_DATA;
    ghBtn.target = "_blank";
    ghBtn.rel = "noopener noreferrer";
    controls.appendChild(applyBtn);
    controls.appendChild(copyBtn);
    controls.appendChild(downloadBtn);
    controls.appendChild(resetBtn);
    controls.appendChild(ghBtn);
    panel.appendChild(controls);

    const msg = el("p", "edit-msg");
    panel.appendChild(msg);
    const preview = el("p", "edit-note");
    const previewLink = el("a", null, "查看领域地图预览 →");
    previewLink.href = "#/domain";
    preview.appendChild(previewLink);
    preview.hidden = true;
    panel.appendChild(preview);
    main.appendChild(panel);

    const initialJson = JSON.stringify(D, null, 2);

    function setMsg(text, cls) {
      msg.textContent = text || "";
      msg.className = "edit-msg" + (cls ? " " + cls : "");
    }
    function parseEditor() {
      let next;
      try {
        next = JSON.parse(ta.value);
      } catch (e) {
        setMsg("JSON 解析失败：" + e.message, "err");
        return null;
      }
      if (!next || !Array.isArray(next.entries) || !next.maps) {
        setMsg("数据需要包含 maps 与 entries 两个字段。", "err");
        return null;
      }
      return next;
    }
    function dataJs(next) {
      return "/* 三张活地图 · 由参与编辑页导出的 data.js */\nwindow.MAPS_DATA = " + JSON.stringify(next, null, 2) + ";\n";
    }
    function copyText(text, done) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(fallback);
      } else {
        fallback();
      }
      function fallback() {
        const t = document.createElement("textarea");
        t.value = text;
        t.style.position = "fixed";
        t.style.left = "-9999px";
        document.body.appendChild(t);
        t.select();
        let ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        document.body.removeChild(t);
        if (ok) done();
        else setMsg("复制失败，请手动选中文本复制。", "err");
      }
    }

    applyBtn.addEventListener("click", function () {
      const next = parseEditor();
      if (!next) return;
      try {
        window.ATLAS_APP.applyData(next, false);
        setMsg("已应用到本机预览；不会自动上线。请继续复制 / 下载并在 GitHub 提交。", "ok");
        preview.hidden = false;
      } catch (e) {
        setMsg("应用失败：" + e.message, "err");
      }
    });
    copyBtn.addEventListener("click", function () {
      const next = parseEditor();
      if (!next) return;
      copyText(dataJs(next), function () {
        setMsg("已复制为 data.js；粘贴到仓库的 js/data.js 并提交即可。", "ok");
      });
    });
    downloadBtn.addEventListener("click", function () {
      const next = parseEditor();
      if (!next) return;
      const blob = new Blob([dataJs(next)], { type: "text/javascript;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "data.js";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      setMsg("已下载 data.js。", "ok");
    });
    resetBtn.addEventListener("click", function () {
      ta.value = initialJson;
      setMsg("已重置文本框；如需恢复预览，请点「应用预览」。", "");
    });
    jump.addEventListener("change", function () {
      const id = jump.value;
      if (!id) return;
      const needle = '"id": "' + id + '"';
      const idx = ta.value.indexOf(needle);
      if (idx < 0) {
        setMsg("在 JSON 中没有找到该条目。", "err");
        return;
      }
      ta.focus();
      ta.setSelectionRange(idx, idx + needle.length);
      ta.scrollTop = Math.max(0, (idx / ta.value.length) * ta.scrollHeight - 60);
      setMsg("已定位到 " + id + "。", "");
    });
    if (focusEntry) {
      jump.value = focusEntry.id;
      setTimeout(function () { jump.dispatchEvent(new Event("change")); }, 0);
    }
  }

  // ---------- 总渲染 ----------
  function render() {
    closePanel();
    const { view, query } = parseHash();
    updateNav(view);
    if (view === "domain") renderMap("domain");
    else if (view === "ecology") renderMap("ecology");
    else if (view === "cognition") renderMap("cognition");
    else if (view === "updates") renderUpdates(query);
    else if (view === "feedback") renderFeedback(query);
    else if (view === "edit") renderEdit(query);
    else renderHome();
    window.scrollTo(0, 0);
  }

  window.ATLAS_APP = {
    openEntry: openEntry,
    closePanel: closePanel,
    data: D,
    maps: D.maps,
    getEntry: function (id) { return entryById[id]; },
    applyData: function (next, rerender) {
      if (!next || !Array.isArray(next.entries) || !next.maps) {
        throw new Error("数据需要包含 maps 与 entries");
      }
      Object.keys(D).forEach(function (k) { delete D[k]; });
      Object.assign(D, next);
      rebuildEntryIndex();
      if (rerender) render();
    },
    render: render,
    navigate: navigate
  };

  window.addEventListener("hashchange", render);
  render();
})();
