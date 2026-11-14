/* ============================================================
 * cloud-demo.js —— 本地预览专用的“云服务”演示替身
 * ------------------------------------------------------------
 * 作用：让 index.html 在本地直接双击打开也能完整体验
 *       （反馈提交 / 列表 / 筛选全部可用），
 *       数据只保存在本机浏览器 localStorage，绝不联网、
 *       绝不写入原网站的线上数据库。
 *
 * 部署回原网站时：删除 index.html 中对本文件的引用，
 * 换回 WorkBuddy 云 SDK 与原站配置即可（见 README）。
 * ============================================================ */
(function () {
  "use strict";

  var STORAGE_KEY = "three-maps-demo-feedback-v1";

  function loadAll() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveAll(rows) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
    } catch (e) { /* 存储满 / 隐私模式：忽略，仅内存可用 */ }
  }

  var mem = loadAll();

  function nextId(rows) {
    var max = 0;
    rows.forEach(function (r) { if (r.id > max) max = r.id; });
    return max + 1;
  }

  /* 模拟网络延迟，让“提交中…”等状态真实可见 */
  function delay(ms) {
    return new Promise(function (res) { setTimeout(res, ms); });
  }

  function makeQuery(rows) {
    /* 支持 .select(sel) / .order(col, opts) / .limit(n) 链式调用，
       且链的任意位置都可以直接 await（thenable）。 */
    var q = {
      _rows: rows,
      select: function () { return makeQuery(rows); },
      order: function (col, opts) {
        var asc = !(opts && opts.ascending === false);
        q._rows = q._rows.slice().sort(function (a, b) {
          var va = a[col], vb = b[col];
          if (va === vb) return 0;
          return (va > vb ? 1 : -1) * (asc ? 1 : -1);
        });
        return q;
      },
      limit: function (n) {
        q._rows = q._rows.slice(0, n);
        return q;
      },
      then: function (onOk, onErr) {
        return delay(160).then(function () {
          return { data: q._rows.slice(), error: null };
        }).then(onOk, onErr);
      }
    };
    return q;
  }

  function insertQuery(payload) {
    return {
      select: function () {
        return delay(260).then(function () {
          var row = {
            id: nextId(mem),
            target_map: payload.target_map || "全站",
            target_entry_id: payload.target_entry_id || null,
            category: payload.category || "其他建议",
            content: payload.content || "",
            reference_url: payload.reference_url || null,
            nickname: payload.nickname || null,
            status: "待处理",
            reply: null,
            related_version: null,
            created_at: new Date().toISOString()
          };
          mem.push(row);
          saveAll(mem);
          return { data: [row], error: null };
        });
      }
    };
  }

  var database = {
    from: function (table) {
      if (table !== "feedback") {
        return makeQuery([]);
      }
      return {
        insert: function (payload) { return insertQuery(payload); },
        select: function () { return makeQuery(mem); }
      };
    }
  };

  window.WorkBuddyCloud = {
    __demoMode: true,   /* 供 enhance.js 识别并显示“本地演示模式”提示 */
    createWorkBuddyCloud: function () {
      return { database: database };
    }
  };
})();
