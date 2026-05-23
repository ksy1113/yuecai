# 悦财 YueCai — AI-Powered Personal Asset Dashboard

> 一张图看清你的全部资产。现金、基金、股票、房产、贷款、期权 — 全部汇聚在一个精美的仪表盘，由 AI 驱动分析。

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript" />
  <img src="https://img.shields.io/badge/Three.js-WebGL-black?logo=three.js" />
  <img src="https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite" />
  <img src="https://img.shields.io/badge/License-MIT-green.svg" />
</p>

<p align="center">
  <a href="#features">功能</a> &bull;
  <a href="#demo">在线演示</a> &bull;
  <a href="#quick-start">快速开始</a> &bull;
  <a href="#architecture">架构</a> &bull;
  <a href="#community">社区</a> &bull;
  <a href="#roadmap">路线图</a>
</p>

---

## Features

### 资产全景
- **多平台聚合** — 现金（多家银行）、理财、基金、股票（A股/港股/美股）、房产、车辆、黄金、债权 — 一网打尽
- **实时净值计算** — 总资产 - 总负债 = 净资产，实时更新
- **跨境支持** — 自动汇率转换（CNY/HKD/USD）
- **员工期权追踪** — 多笔授予、归属时间表、内在价值计算

### AI 投资顾问
- **资产配置诊断** — 集中度风险、负债覆盖率、流动性分析
- **目标导向规划** — 设定年化收益目标（如 5%），获取可执行建议
- **再平衡建议** — 该买什么、该卖什么、为什么
- **20年经验基金经理人格** — 稳健略偏激进风格

### 股票洞察面板
- **自选追踪** — HSAI、NVDA、0700.HK（可自定义）
- **52周位置指示器** — 价格在年度区间中的位置
- **分析师共识** — 目标价、上涨空间、评级
- **基金经理点评** — 针对每个持仓的 contextual 分析

### 3D 沉浸式体验
- **轨道收据圆柱** — Three.js 驱动的 3D 圆柱展示消费历史
- **波浪收益着色器** — 自定义 GLSL 着色器可视化资产收益
- **丝滑滚动** — Lenis 驱动的黄油般滚动体验

### 安全与隐私
- **密码保护** — 基于 session 的认证，数据不离开浏览器
- **静态部署** — 纯 HTML/JS/CSS，无后端服务器，零数据泄露风险
- **隐私优先** — 你的财务数据不会触碰任何第三方 API
- **可选密码** — 不设置密码则直接访问，适合本地使用

---

## Demo

<p align="center">
  <a href="https://m55hqbjhfruv4.ok.kimi.link" target="_blank">
    <b>在线演示</b>
  </a>
</p>

> 提示：演示站点使用示例数据，如需查看自己的资产，请按下方快速开始部署私有版本。

---

## Quick Start

### 前置要求
- Node.js 20+
- npm 或 yarn

### 安装

```bash
# 克隆仓库
git clone https://github.com/ksy1113/yuecai.git
cd yuecai

# 安装依赖
npm install

# 配置环境变量（可选：设置访问密码）
cp .env.example .env
# 编辑 .env 文件，设置 VITE_ACCESS_PASSWORD=你的密码

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 部署 dist/ 文件夹到任意静态托管
# (Vercel, Netlify, Cloudflare Pages, GitHub Pages, 等)
```

### 配置你的资产

编辑 `src/data/assets.ts`，填入你自己的资产数据：

```typescript
// 1. 现金账户
export const assetAccounts: AssetAccount[] = [
  { id: 'bank-1', name: '招商银行', type: 'cash', balance: 50000, ... },
  // ... 添加你的账户
];

// 2. 基金持仓
export const fundHoldings: FundHolding[] = [
  { id: 'fund-1', name: '某基金', code: '000001', value: 10000, ... },
  // ... 添加你的基金
];

// 3. 期权（如有）
export const stockOptionList: StockOption[] = [
  // ... 添加你的期权授予
];

// 4. 房产
export const realEstateList: RealEstate[] = [
  // ... 添加你的房产
];

// 5. 贷款
export const loanList: Loan[] = [
  // ... 添加你的贷款
];
```

### 设置密码（可选）

```bash
# 在 .env 文件中设置
VITE_ACCESS_PASSWORD=your_password_here
```

留空则不启用密码保护。

---

## Architecture

```
用户输入（截图 / 语音 / 文字）
    |
    v
AI Agent（基于 Skill 的识别）
    |
    v
数据模型（TypeScript 接口）
    |
    v
React 仪表盘（Vite + Tailwind + Three.js）
    |
    v
静态部署（CDN）
```

### 技术栈

| 层级 | 技术 |
|------|------|
| 框架 | React 19 + TypeScript |
| 构建 | Vite 7 |
| 样式 | Tailwind CSS 3.4 + shadcn/ui |
| 3D | Three.js + @react-three/fiber + @react-three/drei |
| 图表 | Recharts |
| 动画 | Framer Motion + Lenis |
| 字体 | Playfair Display + Inter + Roboto Mono |

### 项目结构

```
app/
 src/
  contexts/
   DataEditContext.tsx      # 数据编辑状态管理
  data/
   assets.ts                # 核心资产数据模型
   prices.ts                # 价格配置与刷新逻辑
   advisor.ts               # AI 顾问分析逻辑
  components/
   three/                   # 3D 组件
   PasswordGate.tsx         # 认证门
   RefreshStatus.tsx        # 价格刷新浮动按钮
   ReferenceDataPanel.tsx   # 实时参考数据编辑面板
  sections/
   Navigation.tsx           # 顶部导航
   HeroSection.tsx          # 3D 首屏
   MonthlyOverview.tsx      # 月度概览卡片
   AssetDetails.tsx         # 资产详情
   AIAdvisor.tsx            # AI 投资顾问
   StockInsights.tsx        # 股票洞察
   Footer.tsx
  App.tsx
 public/
  images/                   # 3D 圆柱纹理图片
```

---

## Community

### 加入讨论

| 平台 | 方式 | 用途 |
|------|------|------|
| **微信群** | 扫描下方二维码 | 日常讨论、问题求助 |
| **飞书群** | [点击加入](https://www.feishu.cn/) | 深度交流、功能投票 |
| **GitHub Discussions** | [进入讨论区](../../discussions) | 功能建议、技术讨论 |
| **GitHub Issues** | [提交问题](../../issues) | Bug 报告、功能请求 |

### 二维码

<p align="center">
  <img src="./docs/wechat-qr.png" width="200" alt="微信群二维码" />
  <br/>
  <sub>微信交流群 — 扫码加入</sub>
</p>

### 参与贡献

我们欢迎所有形式的贡献：

- **报告 Bug** — 使用 GitHub Issues
- **功能建议** — 在 Discussions 中讨论
- **代码贡献** — 阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)
- **分享使用经验** — 在社交媒体分享你的仪表盘截图

---

## Roadmap

### V1.1 (近期)
- [ ] Cloudflare Workers 自动价格刷新
- [ ] 年度财务报告自动生成
- [ ] 房贷提前还款模拟器
- [ ] 更多图表类型（净值累积曲线）

### V1.2 (中期)
- [ ] 多币种独立显示（HKD/USD 保留原币种）
- [ ] 资产目标追踪（净值进度条）
- [ ] 数据导入导出（CSV/JSON）
- [ ] PWA 支持（可安装为桌面/手机应用）

### V2.0 (长期)
- [ ] 后端服务（用户账户、数据同步）
- [ ] 银行/券商 API 对接（自动同步余额）
- [ ] 家庭共享（多人资产合并视图）
- [ ] 移动端 App（React Native）

---

## How AI Works

本项目设计为与 **AI Agent**（如 Kimi、GPT-4）协同工作：

### 1. 你提供数据
- 发送银行/券商/基金 App 的截图
- 或口头描述变更（"我买了 1000 股 X"）

### 2. AI 处理
- OCR 从截图中读取数字
- 自然语言理解提取交易细节
- 自动更新 TypeScript 数据模型

### 3. AI 部署
- 重新构建项目（`npm run build`）
- 部署到静态托管
- 返回你的私有 URL

### 4. 你查看
- 打开密码保护的 URL
- 查看完整更新的财务全景

**你不需要写任何代码。** AI 处理所有技术操作。

---

## Customization

### 添加新资产类型

编辑 `src/data/assets.ts`：

```typescript
export interface AssetAccount {
  id: string;
  name: string;
  type: 'cash' | 'fund' | 'wealth' | 'stock' | 'your-new-type';
  balance: number;
  // ...
}
```

### 添加追踪股票

编辑 `src/sections/StockInsights.tsx`：

```typescript
const trackedStocks = [
  // ... 现有股票
  {
    ticker: 'YOUR_TICKER',
    name: '公司名称',
    priceUSD: 100,
    week52Low: 80,
    week52High: 120,
    // ...
  },
];
```

### 修改配色主题

编辑 `src/index.css` CSS 变量：

```css
:root {
  --yuecai-deep: #083C2F;      /* 主深色 */
  --yuecai-green: #1A705C;     /* 正向 */
  --yuecai-orange: #FF7A3D;    /* 警示 */
  --yuecai-bg: #F2F4F3;        /* 背景 */
  --yuecai-mint: #B9C9C5;      /* 次要 */
}
```

---

## License

[MIT License](./LICENSE) — 可自由用于个人或商业目的。

**重要声明**：本工具仅用于个人财务追踪，不构成投资建议。投资决策请咨询持牌财务顾问。

---

<p align="center">
  <b>如果觉得有用，请 Star 支持！</b> <br>
  <a href="https://github.com/ksy1113/yuecai">GitHub</a> &bull;
  <a href="#community">加入社区</a>
</p>
