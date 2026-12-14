# 三张活地图 · 数学与算法基础（深空科技风公开版）

- **网站**：<https://three-living-maps.github.io/>
- **仓库**：<https://github.com/three-living-maps/three-living-maps.github.io>
- **反馈 / 编辑建议**：<https://github.com/three-living-maps/three-living-maps.github.io/issues>
- **版本**：v0.9（2026-12-14）

本版以新的深空科技风页面为底子，保留其路由、详情面板、首页与视觉层；领域地图换成可交互关系网络，并把全站内容统一到「数学与算法基础」的 29 个条目。v0.9 依据「Python 与线性代数」的追问，新增领域节点 D18「数值计算与性能：向量化」（领域地图只增不删），并补实 NumPy / 3Blue1Brown 来源、新增矩阵乘三写法实验 C06。

## 目录结构

```text
.
├── index.html                 # 深空科技风外壳（内联 CSS）
├── css/
│   └── domain-network.css     # 关系网络、详情扩展、参与编辑页
├── js/
│   ├── data.js                # window.MAPS_DATA：内容主文件
│   ├── app.js                 # 路由、页面、详情、反馈、参与编辑
│   ├── domain-network.js      # 领域关系网络（22 节点 / 56 关联）
│   ├── enhance.js             # 底子的视觉增强层
│   └── cloud-demo.js          # 反馈的本地演示存储（非共享）
├── CONTRIBUTING.md            # 编辑规范与数据格式
├── .github/ISSUE_TEMPLATE/    # 编辑建议模板
├── .nojekyll
└── README.md
```

## 领域地图

- 18 个领域条目 + 4 个生态节点 = 22 个网络节点，56 条关联。
- 7 个基本问题、7 个核心概念、4 个方法与工具；生态工具/资源用虚线接入。
- 点击节点或卡片打开详情；详情含「三条成长路线」「应用举例」「相关条目」「来源」「当前理解」等。
- 关系网络由 `js/data.js` 的 `detail.related` 自动生成，不需要手写坐标。

## 公开编辑

本站是 GitHub Pages 静态站点，仓库公开。编辑方式有三种：

1. **直接在 GitHub 编辑**（需要 GitHub 账号）
   - `js/data.js`：内容主文件
   - `index.html`：外壳 / 首页文案
   - 组织成员需有仓库 **Write** 权限，才可直接推送；其他人会自动 fork 并提交 PR。
2. **参与编辑页**（站内 `#/edit`）
   - 任何人都可以在浏览器里修改完整 JSON、本地预览、复制或下载 `data.js`；
   - 本地修改不会自动上线，需要提交 GitHub PR / Issue。
3. **编辑建议 Issue**
   - 通过 `.github/ISSUE_TEMPLATE/edit-suggestion.md` 模板提交；
   - 或在 `#/edit` 页点「提交修改建议 Issue」。

> 纯静态站点没有后端，无法让匿名访客直接改写线上文件；上面的方式是静态站点的“所有人可编辑”实现。若需要匿名即时写入，需要另接数据库 / 服务端。

**权限**：组织成员需要在仓库 **Settings → Collaborators** 或组织 **Member privileges → Base permissions** 获得 **Write** 权限；没有 Write 权限时，请走 fork + PR。

## 日常更新

```powershell
# 本地工作副本
cd org-site
# 编辑 js/data.js 或 index.html
git add .
git commit -m "Update data"
git push origin main
```

`<组织名>.github.io` 仓库从 `main` 根目录发布，推送后 1 分钟内生效，地址不变。

本地预览：

```powershell
python -m http.server 4173 --bind 127.0.0.1 --directory .
```

打开 <http://127.0.0.1:4173/#/domain>。

## 反馈

- 反馈页提供跨设备 GitHub Issue 入口；
- 页面下方表单使用 `cloud-demo.js`，只写入本机 localStorage，仅用于演示，不是共享数据库；
- 真实反馈请用 GitHub Issue 或在「参与编辑」页提交修改建议。

## 版本与回滚

- 当前 `main` 为 v0.9（深空科技风 + 关系网络 + 参与编辑 + 数值计算层 D18 / 实验 C06）。
- v0.7 的浅色版本保存在 git 标签 `v0.7`，需要回滚时：

```bash
git checkout v0.7 -- .
git commit -m "Rollback to v0.7"
git push origin main
```

## 验证

- 本地与线上检查：首页、关系网络 22/56、18 张领域卡片、生态 5 条 / 认知 6 条、更新记录、反馈、参与编辑页；
- 0 控制台错误；无 WorkBuddy 请求；
- 截图见 `qa/merged-*.png`。
