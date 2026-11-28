# 三张活地图 · 数学与算法基础（深空科技风公开版）

- **网站**：<https://three-living-maps.github.io/>
- **仓库**：<https://github.com/three-living-maps/three-living-maps.github.io>
- **反馈 / 编辑建议**：<https://github.com/three-living-maps/three-living-maps.github.io/issues>
- **版本**：v0.9（2026-11-19）

本版以新的深空科技风页面为底子，保留其路由、详情面板、首页与视觉层；领域地图换成可交互关系网络，并把全站内容统一到「数学与算法基础」的条目体系。v0.9 参照领域地图的样式拓展生态地图：条目从 5 个扩充到 17 个、新增资源档案与可交互资源网络（按知识反查 + 覆盖盘点）、三条资源组合路线。

## 目录结构

```text
.
├── index.html                 # 深空科技风外壳（内联 CSS）
├── css/
│   └── domain-network.css     # 关系网络（领域 + 生态）、详情扩展、参与编辑页
├── js/
│   ├── data.js                # window.MAPS_DATA：内容主文件
│   ├── app.js                 # 路由、页面、详情、反馈、参与编辑
│   ├── domain-network.js      # 领域关系网络（21 节点 / 52 关联）
│   ├── ecology-network.js     # 生态资源网络（21 节点：17 生态 + 4 领域锚点）
│   ├── enhance.js             # 底子的视觉增强层
│   └── cloud-demo.js          # 反馈的本地演示存储（非共享）
├── tools/
│   └── validate-ecology.js    # 数据完整性校验（node tools/validate-ecology.js）
├── CONTRIBUTING.md            # 编辑规范与数据格式
├── .github/ISSUE_TEMPLATE/    # 编辑建议模板
├── .nojekyll
└── README.md
```

## 领域地图

- 17 个领域条目 + 4 个生态节点 = 21 个网络节点，52 条关联。
- 7 个基本问题、6 个核心概念、4 个方法与工具；生态工具/资源用虚线接入。
- 点击节点或卡片打开详情；详情含「三条成长路线」「应用举例」「相关条目」「来源」「当前理解」等。
- 关系网络由 `js/data.js` 的 `detail.related` 自动生成，不需要手写坐标。

## 生态地图

- 17 个生态条目分三类：**学习资源**（8 个，去哪里学）、**实践工具**（6 个，用什么练）、**社区与前沿**（3 个，谁在推动）。
- 每个条目带**资源档案**（形式 / 语言 / 难度 / 费用 / 入口）：卡片显示形式与难度，详情面板显示完整档案。
- 资源网络与领域网络互为镜像：17 个生态节点 + 4 个领域知识锚点（监督学习 / 线性代数 / 概率统计 / 梯度下降，虚线接入并带「领域」标记）；锚点间连线来自领域地图自身的关联。
- 网络支持悬停高亮、点击查看详情、按类别聚焦，以及**「我想学」按知识反查资源**；网络下方有覆盖盘点行，自动标出资源最少的薄弱方向。
- 三条**资源组合路线**（数学直觉包 / 动手包 / 进阶包）把资源串成带顺序的上手路径，每站一个建议小任务，点击直达条目。
- 与另外两张地图不重复：领域地图讲「学什么」，生态地图只讲「去哪学、用什么练、谁在推动」；条目与领域条目的关系通过锚点和详情面板的关联跳转表达。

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

- 当前 `main` 为 v0.9（生态地图拓展：17 条目 + 资源档案 + 资源网络 + 组合路线）。
- v0.8 为领域关系网络版（生态地图尚为 5 条目、无网络）。
- v0.7 的浅色版本保存在 git 标签 `v0.7`，需要回滚时：

```bash
git checkout v0.7 -- .
git commit -m "Rollback to v0.7"
git push origin main
```

## 验证

- 本地与线上检查：首页、领域网络 21/52、17 张领域卡片、生态网络 21 节点（17 生态 + 4 锚点）、17 张生态卡片、认知 5 条、更新记录、反馈、参与编辑页；
- 数据完整性：`node tools/validate-ecology.js`（条目 id、关联指向、分类分布、档案字段、组合路线、版本顺序）；
- 0 控制台错误；无 WorkBuddy 请求；
- 截图见 `qa/merged-*.png`。
