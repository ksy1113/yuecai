# GitHub 上传文件清单 — 供 Review

> 以下列出将上传到 GitHub 的所有文件，标注内容说明和个人信息安全状态。
> **绿色 = 无个人数据风险，红色 = 需要确认**

---

## 一、不上传 GitHub 的文件（由 .gitignore 控制）

| 文件 | 原因 |
|------|------|
| `.env` | 包含访问密码等敏感环境变量 |
| `src/data/userConfig.ts` | **用户真实个人资产数据** — 需手动创建，永不提交 |
| `node_modules/` | 依赖目录 |
| `dist/` | 构建产物 |

---

## 二、数据配置文件（重点 Review）

| 文件 | 内容 | 状态 |
|------|------|------|
| `src/data/userConfig.default.ts` | 默认示例配置。所有数据为虚构示例值：银行A/B/C/D、券商A、海外银行A/B、基金F001-F006、期权授予G001-G007、房产1/2、借款人A/B。无任何真实个人信息。 | 无风险 |
| `src/data/assets.ts` | 数据模型类型定义 + 汇总计算函数。从 userConfig.default.ts 导入数据，自身不存储任何数据。 | 无风险 |
| `src/data/advisor.ts` | AI顾问分析逻辑。纯函数计算，从 assets.ts 读取数据。 | 无风险 |
| `src/data/prices.ts` | 价格刷新状态管理。从 REFERENCE_DATA 读取当前价格。 | 无风险 |

---

## 三、UI 组件文件（无个人数据，纯渲染逻辑）

| 文件 | 功能 |
|------|------|
| `src/components/PasswordGate.tsx` | 密码保护登录页。密码从环境变量读取，无硬编码。 | 无风险 |
| `src/components/ReferenceDataPanel.tsx` | 右下角实时数据编辑面板。所有数值从 Context 读取。 | 无风险 |
| `src/components/RefreshStatus.tsx` | 价格刷新浮动按钮。状态从 localStorage 读取。 | 无风险 |
| `src/components/asset/BankAccountsList.tsx` | 现金资产列表卡片。数据从 assets.ts 导入。 | 无风险 |
| `src/components/asset/EquityPortfolio.tsx` | 权益投资统一板块（基金+港股+期权）。数据驱动渲染。 | 无风险 |
| `src/components/asset/FundHoldingsList.tsx` | 基金持仓列表。数据从 fundHoldings 数组渲染。 | 无风险 |
| `src/components/asset/HKAssetCard.tsx` | 港股持仓卡片。数据驱动。 | 无风险 |
| `src/components/asset/RealEstateCard.tsx` | 房产卡片。数据驱动。 | 无风险 |
| `src/components/asset/RiskCard.tsx` | 风险配置饼图。数据驱动。 | 无风险 |
| `src/components/asset/SpouseAssetCard.tsx` | 家庭成员收入卡片。数据驱动。 | 无风险 |
| `src/components/asset/StockOptionCard.tsx` | 期权持仓卡片。数据驱动。 | 无风险 |
| `src/components/asset/WealthCard.tsx` | 稳健理财卡片。数据驱动。 | 无风险 |
| `src/components/common/ErrorBoundary.tsx` | 错误边界组件。 | 无风险 |
| `src/components/common/ScrollToTop.tsx` | 回到顶部按钮。 | 无风险 |
| `src/sections/Navigation.tsx` | 顶部导航栏。 | 无风险 |
| `src/sections/HeroSection.tsx` | 3D首屏（圆柱+着色器）。 | 无风险 |
| `src/sections/MonthlyOverview.tsx` | 月度概览卡片。 | 无风险 |
| `src/sections/AssetDetails.tsx` | 资产详情主容器。 | 无风险 |
| `src/sections/AIAdvisor.tsx` | AI投资顾问面板。 | 无风险 |
| `src/sections/StockInsights.tsx` | 股票洞察面板。从 trackedStocks 数组渲染。 | 无风险 |
| `src/sections/Footer.tsx` | 页脚。 | 无风险 |
| `src/pages/Home.tsx` | 首页路由容器。 | 无风险 |
| `src/App.tsx` | 根组件（路由+布局）。 | 无风险 |
| `src/main.tsx` | 入口文件。 | 无风险 |
| `src/contexts/DataEditContext.tsx` | 数据编辑状态管理。 | 无风险 |
| `src/hooks/useAnimatedNumber.ts` | 数字动画 Hook。 | 无风险 |
| `src/config.ts` | 全局配置。密码从环境变量读取，雇主名称为"某科技公司"。 | 无风险 |

---

## 四、3D 组件（纯技术实现）

| 文件 | 功能 |
|------|------|
| `src/components/three/CurvedPlaneGeometry.ts` | 自定义 Three.js 几何体。 | 无风险 |
| `src/components/three/OrbitalCylinder.tsx` | 3D轨道圆柱。纹理从 public/images/ 加载。 | 无风险 |
| `src/components/three/WavyYieldShader.tsx` | GLSL波浪着色器。 | 无风险 |

---

## 五、shadcn/ui 组件（框架生成，无修改）

`src/components/ui/` 目录下的所有组件（accordion.tsx, button.tsx, card.tsx 等共40+个）均为 shadcn/ui 框架自动生成的通用UI组件，**无任何业务逻辑或个人数据**。

---

## 六、文档文件

| 文件 | 内容 |
|------|------|
| `README.md` | 中文版项目介绍。无个人信息。 |
| `README_EN.md` | 英文版项目介绍。无个人信息。 |
| `LICENSE` | MIT 开源协议。 |
| `CONTRIBUTING.md` | 贡献者指南。 |
| `docs/community.md` | 社区运营指南（含文案模板）。 |
| `.env.example` | 环境变量模板（示例值，无真实密码）。 |
| `.gitignore` | Git忽略规则（已排除 userConfig.ts 和 .env）。 |

---

## 七、配置文件（纯技术配置）

| 文件 | 用途 |
|------|------|
| `package.json` | 依赖管理。 |
| `vite.config.ts` | 构建配置。 |
| `tsconfig.json` / `tsconfig.app.json` / `tsconfig.node.json` | TypeScript配置。 |
| `tailwind.config.js` | Tailwind CSS 主题配置。 |
| `postcss.config.js` | PostCSS 配置。 |
| `components.json` | shadcn/ui 配置。 |
| `eslint.config.js` | ESLint 配置。 |
| `index.html` | HTML 入口模板。 |
| `src/index.css` | 全局样式 + CSS变量。 |
| `src/App.css` | 页面特定样式。 |
| `src/lib/utils.ts` | 工具函数（cn 等）。 |

---

## 八、静态资源

| 文件 | 用途 |
|------|------|
| `public/images/texture-green.jpg` | 3D圆柱纹理图。 |
| `public/images/receipt-coffee.jpg` | 3D圆柱装饰图。 |
| `public/images/payment-phone.jpg` | 3D圆柱装饰图。 |

---

## Review 结论

| 类别 | 文件数 | 风险状态 |
|------|--------|---------|
| 数据配置 | 5 | 全部脱敏，无风险 |
| UI组件 | 25 | 纯渲染逻辑，无风险 |
| 3D组件 | 3 | 纯技术实现，无风险 |
| shadcn/ui | 40+ | 框架生成，无风险 |
| 文档 | 7 | 无个人信息 |
| 配置 | 11 | 纯技术配置 |
| 静态资源 | 3 | 通用图片 |
| **总计** | **90+** | **全部无个人数据风险** |

**关键设计**：所有个人数据抽离到 `userConfig.ts`，该文件被 `.gitignore` 排除，永不进入 Git。代码中不存在任何硬编码的个人资产信息。

---

## 用户使用方法

1. Clone 仓库
2. `cp src/data/userConfig.default.ts src/data/userConfig.ts`
3. 编辑 `userConfig.ts` 填入自己的真实资产数据
4. （可选）`cp .env.example .env` 设置访问密码
5. `npm install && npm run build`
6. 部署 `dist/` 文件夹

用户也可以通过自然语言或截图让 AI 自动生成 `userConfig.ts`。
