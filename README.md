# FashionLab AI

<p align="center">
  <img src="https://img.shields.io/badge/React-18-blue" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-blue" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind-4-06B6D4" alt="Tailwind" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF" alt="Vite" />
</p>

**FashionLab AI** 是一个面向专业服装设计师的 AI 服装设计工作台。

核心理念：**不是普通的 AI 生图工具，而是服装设计师真正可以使用的专业数字工作台。**

---

## 功能特性

- **全品类服装 AI 出图** — 平铺图、挂杆图、模特图、正反面图、细节工艺图、系列看板
- **上传参考图改款** — 上传服装照片作为参考，AI 自动分析廓形、面料、颜色、细节
- **结构化参数控制** — 品类 / 廓形 / 风格 / 面料 / 细节 / 色彩体系全参数化
- **自动 Design Brief** — AI 自动生成设计简报、英文提示词、中文设计说明、工艺参考
- **快捷改款** — 一键更换颜色、面料、添加细节，自动生成新版本
- **项目管理** — 保存项目、版本历史、设计笔记、素材管理
- **模板库** — 10+ 专业服装设计模板，一键填充参数开始创作
- **多格式导出** — 支持 PNG / JPG / PDF 导出

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 18 + TypeScript |
| 样式 | Tailwind CSS v4 |
| 构建 | Vite 6 |
| 路由 | React Router v6 |
| 图标 | Lucide React |
| 状态管理 | React Context |

## 页面

```
/               Landing Page    首页
/login          登录页
/dashboard       项目首页
/workspace       核心创作工作台（三栏布局）
/project/:id     项目详情
/templates       模板库
/pricing         定价页
/settings        设置页
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 项目结构

```
src/
├── types/          # TypeScript 类型定义 + 中文标签映射
├── data/           # Mock 数据和示例项目
├── store/          # 全局状态管理 (React Context)
├── components/
│   └── layout/     # 导航栏、侧边栏、布局
└── pages/
    ├── LandingPage.tsx          # 首页
    ├── LoginPage.tsx            # 登录页
    ├── DashboardPage.tsx        # 项目首页
    ├── WorkspacePage.tsx        # 核心工作台（~1000行）
    ├── ProjectDetailPage.tsx    # 项目详情
    ├── TemplateGalleryPage.tsx  # 模板库
    ├── PricingPage.tsx          # 定价页
    └── SettingsPage.tsx         # 设置页
```

## License

MIT
