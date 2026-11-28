# 参与编辑指南

本站是公开的 GitHub Pages 静态站点，所有内容都在 `js/data.js`。任何人都可以提出修改；组织成员可以直接推送，其他 GitHub 用户可以通过 fork + Pull Request 贡献。

## 三种编辑方式

### 1. GitHub 网页直接编辑（推荐）

- 内容：[`js/data.js`](https://github.com/three-living-maps/three-living-maps.github.io/edit/main/js/data.js)
- 首页 / 外壳：[`index.html`](https://github.com/three-living-maps/three-living-maps.github.io/edit/main/index.html)
- 领域关系网络：[`js/domain-network.js`](https://github.com/three-living-maps/three-living-maps.github.io/edit/main/js/domain-network.js)
- 生态资源网络：[`js/ecology-network.js`](https://github.com/three-living-maps/three-living-maps.github.io/edit/main/js/ecology-network.js)

组织成员需要有仓库 **Write** 权限才可直接提交；其他人会被自动 fork，提交 Pull Request 后由维护者合并。

权限入口：仓库 **Settings → Collaborators**，或组织 **Settings → Member privileges → Base permissions** 设为 **Write**。

### 2. 站内「参与编辑」页

打开 <https://three-living-maps.github.io/#/edit>：

- 可在浏览器里直接修改完整 JSON；
- 「应用预览」只在本机生效；
- 「复制为 data.js / 下载 data.js」把改动带出；
- 「在 GitHub 编辑」打开仓库网页编辑器；
- 匿名访客不能直接改写线上文件，需要把导出的文件提交到 GitHub。

### 3. 编辑建议 Issue

用 [编辑建议模板](https://github.com/three-living-maps/three-living-maps.github.io/issues/new?template=edit-suggestion.md) 描述要改哪里、为什么改、依据是什么。

## 数据格式（js/data.js）

`window.MAPS_DATA` 的结构：

```js
{
  topic: { title, intro },
  maps: {
    domain:    { id, name, accent, purpose, categoryNote },
    ecology:   { id, name, accent, purpose, categoryNote },
    cognition: { id, name, accent, purpose, categoryNote }
  },
  feedbackTargetOptions: [...],
  feedbackTypes: [...],
  resourceBundles: [ /* 资源组合路线（生态地图） */ ],
  entries: [ /* 39 个条目 */ ],
  versions: [ /* 版本记录，最新在前 */ ]
}
```

### 条目字段

| 字段 | 说明 |
|---|---|
| `id` | 稳定唯一 ID（如 `domain:generalization`）；跨条目关联靠它，不要随意改 |
| `map` | `domain` / `ecology` / `cognition` |
| `category` | 中文分类：基本问题 / 核心概念 / 方法与工具；学习资源 / 实践工具 / 社区与前沿；问题分析 / 学习规划 / 认识修正 |
| `name` | 完整标题 |
| `summary` | 一句话摘要（卡片显示） |
| `profile` | 生态条目：`{ "形式", "语言", "难度", "费用", "入口" }`；卡片显示形式与难度，详情面板显示完整档案；入口须为纯 URL 或说明文字，待核实的费用注明 |
| `status` | 待深入学习 / 待核实 / 待阅读 / 待填写 / 已核实（只有真正核过才可改「已核实」） |
| `num` | 可选短编号（D01、E01、C01） |
| `short` | 关系网络节点标签；不填则用 `name` |
| `role` / `roles` | 主要视角与三条成长路线 |
| `detail.basic` | 段落数组 |
| `detail.relation` | 与选题的关系 |
| `detail.related` | `[{ to: "目标 id", reason: "关联理由" }]`；关系网络从这里生成 |
| `detail.sources` | `[{ label, url }]`；没有来源就写「待核实」 |
| `detail.understanding` | 当前理解与尚存问题 |
| `detail.application` | 可选：应用举例 |
| `detail.questions` | 可选：尚存问题 |
| `detail.learningEntry` | 可选：后续学习入口 |
| `detail.framework` | 认知地图可选：`{ title, items, note }` |

### 规则

1. **ID 稳定**：新增条目用新的唯一 id；不要让已有 `related.to` 指向不存在的 id。
2. **分类用中文名**：与 `maps` 的分区保持一致。
3. **不编造来源**：没有核对过的内容继续标「待核实 / 待阅读」，不要改成「已核实」。
4. **版本记录**：每次有意义的更新，在 `versions` 数组最前面加一条，写清 changes / reason / issues / next。
5. **关系网络**：两张网络的连线都由 `detail.related` 自动生成，不需要手写坐标。
   - **领域网络**：`domain` 条目之间、`domain` 与 4 个生态节点（3B1B / 吴恩达课程 / NumPy / Kaggle，即 `E02–E05`）之间的关联会生成连线。⚠️ 这 4 个条目与 17 个领域条目之间的**新增**关联会改变领域网络的 52 条连线——如需给领域条目挂新资源，请把 `related.to` 指向 `E06` 及以后的生态条目（它们不在领域网络的节点池里，只在详情面板展示）。
   - **生态网络**：全部生态条目（`E01–E17`）+ 4 个领域锚点（D01 监督学习 / D02 线性代数 / D03 概率统计 / D04 梯度下降）为节点；锚点用虚线接入。生态条目之间、生态条目与锚点之间的关联都会生成连线；指向其他领域条目（D05–D17）的关联只在详情面板展示、不进网络。
6. **资源档案**：生态条目要填 `profile` 五个字段；没有把握的写「待核实」，不编造阅读体验。
7. **组合路线**：`resourceBundles` 的 `steps.to` 必须指向生态条目；每站写一个具体的小任务。
8. **不要直接编辑 `gh-pages`**：本仓库是组织根站点，Pages 直接从 `main` 根目录发布；旧的 `gh-pages` 分支与本次站点无关。

## 本地检查

```bash
python -m http.server 4173 --bind 127.0.0.1 --directory .
```

打开：

- 首页：<http://127.0.0.1:4173/#/home>
- 领域地图：<http://127.0.0.1:4173/#/domain>
- 生态地图：<http://127.0.0.1:4173/#/ecology>
- 参与编辑：<http://127.0.0.1:4173/#/edit>

数据完整性（需要本机装有 Node.js）：

```bash
node tools/validate-ecology.js
```

提交前至少检查：

- 领域网络 21 节点 / 52 条关联（不能变）；
- 生态网络 21 节点（17 生态 + 4 锚点）、「我想学」反查与覆盖盘点行正常；
- 17 张领域卡片、17 张生态卡片可打开详情；
- 认知 5 条；
- 更新记录能打开；
- 编辑页 JSON 可以解析、可以应用预览；
- 浏览器控制台无错误。

## 代码风格

- 原生 HTML / CSS / JavaScript，无构建步骤；
- `js/data.js` 只放数据，不写函数；
- 新增样式优先放进 `css/domain-network.css`，不要破坏底子的深空主题；
- 保持 `prefers-reduced-motion` 与键盘可访问性。
