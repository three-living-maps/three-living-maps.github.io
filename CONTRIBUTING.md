# 参与编辑指南

本站是公开的 GitHub Pages 静态站点，所有内容都在 `js/data.js`。任何人都可以提出修改；组织成员可以直接推送，其他 GitHub 用户可以通过 fork + Pull Request 贡献。

## 三种编辑方式

### 1. GitHub 网页直接编辑（推荐）

- 内容：[`js/data.js`](https://github.com/three-living-maps/three-living-maps.github.io/edit/main/js/data.js)
- 首页 / 外壳：[`index.html`](https://github.com/three-living-maps/three-living-maps.github.io/edit/main/index.html)
- 关系网络：[`js/domain-network.js`](https://github.com/three-living-maps/three-living-maps.github.io/edit/main/js/domain-network.js)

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
  entries: [ /* 29 个条目 */ ],
  versions: [ /* 版本记录，最新在前 */ ]
}
```

### 条目字段

| 字段 | 说明 |
|---|---|
| `id` | 稳定唯一 ID（如 `domain:generalization`）；跨条目关联靠它，不要随意改 |
| `map` | `domain` / `ecology` / `cognition` |
| `category` | 中文分类：基本问题 / 核心概念 / 方法与工具；学习资源 / 工具与社区；问题分析 / 学习规划 / 认识修正 |
| `name` | 完整标题 |
| `summary` | 一句话摘要（卡片显示） |
| `status` | 待深入学习 / 待核实 / 待阅读 / 待填写 / 待实验 / 已核实（只有真正核过才可改「已核实」） |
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
5. **关系网络**：`domain` 条目之间、`domain` 与 4 个生态节点之间的 `detail.related` 会自动生成连线；新增节点不需要手写坐标。
6. **不要直接编辑 `gh-pages`**：本仓库是组织根站点，Pages 直接从 `main` 根目录发布；旧的 `gh-pages` 分支与本次站点无关。

## 本地检查

```bash
python -m http.server 4173 --bind 127.0.0.1 --directory .
```

打开：

- 首页：<http://127.0.0.1:4173/#/home>
- 领域地图：<http://127.0.0.1:4173/#/domain>
- 参与编辑：<http://127.0.0.1:4173/#/edit>

提交前至少检查：

- 领域网络 22 节点 / 56 条关联；
- 18 张领域卡片可打开详情；
- 生态 5 条 / 认知 6 条；
- 更新记录能打开；
- 编辑页 JSON 可以解析、可以应用预览；
- 浏览器控制台无错误。

## 代码风格

- 原生 HTML / CSS / JavaScript，无构建步骤；
- `js/data.js` 只放数据，不写函数；
- 新增样式优先放进 `css/domain-network.css`，不要破坏底子的深空主题；
- 保持 `prefers-reduced-motion` 与键盘可访问性。
