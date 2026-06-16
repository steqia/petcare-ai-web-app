# 宠愈 PetCare AI

移动端优先的宠物健康智能助手 Web App 原型，使用 Vite + React 构建。

## 运行

```bash
npm install
npm run dev
```

当前验证时 Vite 自动分配到了：

```text
http://127.0.0.1:5174/
```

## 手机 App 式预览

同一 Wi-Fi 下可用局域网地址打开，例如：

```text
http://10.39.186.177:5175/
```

打开后在手机浏览器中选择“添加到主屏幕”。原型已包含 PWA manifest、图标、主题色和独立窗口显示配置。

注意：完整 PWA 安装能力通常要求 HTTPS。局域网 HTTP 地址在部分 Android 浏览器中可能只能添加为桌面快捷方式；iPhone Safari 的“添加到主屏幕”通常可以获得更接近 App 的全屏体验。

## 永久链接部署

推荐任选一种：

1. GitHub Pages：推送到 GitHub 仓库后，在仓库 Settings -> Pages 中把 Source 设置为 GitHub Actions。本项目已包含 `.github/workflows/pages.yml`，推送 `main` 分支后会自动构建 `dist` 并发布。
2. Vercel：导入 GitHub 仓库，Framework 选择 Vite，Build Command 使用 `npm run build`，Output Directory 使用 `dist`。
3. Netlify：导入 GitHub 仓库，使用本项目的 `netlify.toml` 自动构建并发布。

GitHub Pages 生成的永久链接通常是：

```text
https://你的用户名.github.io/仓库名/
```

## 页面

- 首页 Dashboard
- 宠物档案
- AI 饮食管家
- AI 症状分诊
- 急救中心
- 附近医院匹配
- 检查单解释
- 健康日历
- 宠物社区
- Skill 中心
- 会员订阅

## 医疗边界

原型中的 AI 内容只用于风险分级、护理参考、问诊准备和附近资源匹配，不构成诊断或处方建议。紧急情况请立即联系执业兽医或附近宠物医院。
