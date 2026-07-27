# 微信 AI「小微」产品观察页

一个基于 React、TypeScript 与 Vite 的中文单页网站，用于介绍微信团队正在小范围内测的原生 AI 助手“小微”。页面清晰区分已经确认的能力、内测中可见的能力和仍待官宣的信息。

## 本地启动

```bash
npm install
npm run dev
```

生产构建与检查：

```bash
npm run typecheck
npm run test
npm run build
```

## 主要结构

```text
src/
├── App.tsx                 # 页面区块与原创产品流程图
├── data.ts                # 展示内容、演示数据与公开来源
├── data.test.ts           # 概念演示逻辑基础测试
├── styles.css             # 视觉、动效与响应式样式
├── components/
│   ├── Header.tsx         # 响应式导航
│   ├── SectionTitle.tsx   # 通用区块标题
│   ├── XiaoweiDemo.tsx    # 小微交互概念演示
│   └── Faq.tsx            # FAQ 折叠
└── main.tsx
public/
├── og.jpg                 # 原创社交分享图（本地）
└── og.jpg.base64          # 仓库内可还原的分享图
```

## 内容口径

页面采用腾讯客服公开答复中的表述：“微信团队正在小范围内测的原生 AI 助手”。截至 2026 年 7 月 23 日，微信尚未公布全量开放日期，产品入口、能力与隐私规则均可能继续变化。

主要公开来源：

- [澎湃新闻：腾讯客服介绍微信原生 AI 助手“小微”](https://www.thepaper.cn/newsDetail_forward_33422983)
- [IT之家：腾讯客服公开答复小微灰度情况](https://www.ithome.com/0/966/534.htm)
- [IT之家：开发者接入微信 AI 生态](https://www.ithome.com/0/961/480.htm)
- [36氪：微信 AI 助手小微首批内测产品观察](https://www.36kr.com/p/3865425714795525)

本项目为非官方信息介绍页，不代表微信或腾讯官方，不提供内测资格、微信下载或账号服务。

## GitHub Pages

仓库已包含 `.github/workflows/deploy-pages.yml`。推送到
`langziyu949-cloud/wechat-ai-xiaowei` 的 `main` 分支后，GitHub Actions
会自动检查、构建并发布 `dist` 目录。

公开访问地址：

- <https://langziyu949-cloud.github.io/wechat-ai-xiaowei/>
