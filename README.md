# 三张活地图 · 数学与算法基础

GitHub Pages 独立站点，已脱离 WorkBuddy，不依赖云 SDK。

- **网站**：<https://three-living-maps.github.io/>
- **仓库**：<https://github.com/three-living-maps/three-living-maps.github.io>
- **反馈**：<https://github.com/three-living-maps/three-living-maps.github.io/issues>

## 目录结构

```text
.
├── index.html          # 首页
├── css/style.css
├── js/
│   ├── data.js         # 内容主文件：条目、关系、版本记录
│   ├── app.js          # 地图与关系网络
│   └── feedback.js     # GitHub Issues 反馈（无后端）
├── .nojekyll           # 让 GitHub Pages 直接提供静态文件
└── README.md
```

这是 **组织站点仓库**（`<组织名>.github.io`）：仓库根目录就是网站根目录。推送到 `main` 后，GitHub Pages 自动发布。

## 日常修改

1. 编辑 `js/data.js`：新增条目、补充 `relations`、更新 `VERSIONS`。
2. 修改 `index.html` 时同步首页版本号与日期。
3. 提交并推送到 `main`：

```bash
git add .
git commit -m "Update domain map"
git push origin main
```

通常 1 分钟内生效，地址不变。

## 本地预览

```bash
python -m http.server 4173 --bind 127.0.0.1 --directory .
```

打开 <http://127.0.0.1:4173/#domain>。

## 反馈机制

- 反馈页把内容整理成一条预填的 GitHub Issue，访问者登录 GitHub 后提交。
- 「已有反馈」通过 GitHub 公开 API 读取标题以 `[反馈]` 开头的 Issue。
- 没有 GitHub 账号时，可「复制反馈内容」把文本发给小组。
- 反馈是公开的；请勿填写隐私信息。
- 如果以后更换仓库，修改 `js/feedback.js` 顶部的 `FEEDBACK_REPO`。

## 多人维护

1. 组织 **Settings → People → Invite** 邀请组员加入组织（或只邀请到本仓库）。
2. 组员用**自己的 GitHub 账号**克隆仓库、修改 `js/data.js`，推送或提交 PR。
3. 不要共用同一个登录账号；组织/仓库协作者才是 GitHub 的多人维护方式。
4. 可以给组织增加多个 Owner，避免只依赖一个人。

## 如果 Pages 没有自动发布

1. 打开仓库 **Settings → Pages**。
2. **Build and deployment → Source** 设为 **Deploy from a branch**。
3. 分支选 `main`，目录选 `/(root)`，保存。
4. 再推送一次或等待 1 分钟。

## 迁移说明

- v0.7 从个人测试仓库迁入组织 `three-living-maps`，内容与 v0.6 一致。
- 旧地址 `https://daming27.github.io/111/` 仅作历史；后续以本仓库和上面的地址为准。
