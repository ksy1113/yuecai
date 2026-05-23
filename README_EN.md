# YueCai — AI-Powered Personal Asset Dashboard

> See all your assets in one view. Cash, funds, stocks, real estate, loans, options — all in a beautiful dashboard, powered by AI analysis.

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript" />
  <img src="https://img.shields.io/badge/Three.js-WebGL-black?logo=three.js" />
  <img src="https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite" />
  <img src="https://img.shields.io/badge/License-MIT-green.svg" />
</p>

---

## Features

### Asset Panorama
- **Multi-platform aggregation** — Cash (multiple banks), wealth management, funds, stocks (A-shares/HK/US), real estate, vehicles, gold, receivables — all in one place
- **Real-time net worth** — Total assets - Total liabilities = Net worth, updated in real-time
- **Cross-border support** — Automatic currency conversion (CNY/HKD/USD)
- **Employee stock option tracking** — Multiple grants, vesting schedules, intrinsic value calculation

### AI Investment Advisor
- **Asset allocation diagnosis** — Concentration risk, debt coverage ratio, liquidity analysis
- **Goal-oriented planning** — Set annual return targets (e.g. 5%), get actionable advice
- **Rebalancing suggestions** — What to buy, what to sell, and why
- **20-year fund manager persona** — Prudent with slight aggressiveness

### Stock Insights Panel
- **Watchlist tracking** — Track your favorite stocks
- **52-week range indicator** — Visual position within annual range
- **Analyst consensus** — Target prices, upside potential, ratings
- **Fund manager commentary** — Contextual analysis for each holding

### 3D Immersive Experience
- **Orbital receipt cylinder** — Three.js powered 3D cylinder displaying asset history
- **Wave profit shader** — Custom GLSL shader visualizing asset returns
- **Smooth scrolling** — Butter-smooth scrolling powered by Lenis

### Security & Privacy
- **Password protection** — Session-based auth, data never leaves your browser
- **Static deployment** — Pure HTML/JS/CSS, no backend server, zero data leakage risk
- **Privacy-first** — Your financial data never touches any third-party API
- **Optional password** — Leave empty for direct access, suitable for local use

---

## Demo

<p align="center">
  <a href="https://m55hqbjhfruv4.ok.kimi.link" target="_blank">
    <b>Online Demo</b>
  </a>
</p>

> Note: The demo uses sample data. To view your own assets, deploy a private instance following the quick start guide below.

---

## How to Configure Your Assets

YueCai's core design principle: **All personal data lives in a single config file.**

You have 3 ways to configure:

### Method 1: Natural Language (Recommended)

Tell AI your asset information:

```
"I have 50,000 in Bank A checking account, bought 100 shares of Stock B
through Broker C, and have a mortgage of 800,000 remaining with monthly
payment of 5,000..."
```

AI will generate your `userConfig.ts` automatically.

### Method 2: Screenshot Upload

Send screenshots of your bank/fund/stock app to AI. AI will:
1. OCR extract numbers and account details
2. Generate your config file
3. Build and deploy automatically

### Method 3: Manual Editing

Copy the default config and fill in your data:

```bash
cp src/data/userConfig.default.ts src/data/userConfig.ts
```

Then edit `src/data/userConfig.ts` with your real asset data.

---

## Quick Start

### Prerequisites
- Node.js 20+
- npm or yarn

### Install

```bash
# Clone
git clone https://github.com/ksy1113/yuecai.git
cd yuecai

# Install dependencies
npm install

# Optional: set access password
cp .env.example .env
# Edit .env: VITE_ACCESS_PASSWORD=your_password

# Start dev server
npm run dev

# Build for production
npm run build

# Deploy dist/ to any static hosting
# (Vercel, Netlify, Cloudflare Pages, GitHub Pages, etc.)
```

---

## Architecture

```
User Input (Screenshot / Voice / Text)
    |
    v
AI Agent (Skill-based recognition)
    |
    v
Data Model (TypeScript interfaces)
    |
    v
React Dashboard (Vite + Tailwind + Three.js)
    |
    v
Static Deployment (CDN)
```

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 19 + TypeScript |
| Build | Vite 7 |
| Styling | Tailwind CSS 3.4 + shadcn/ui |
| 3D | Three.js + @react-three/fiber + @react-three/drei |
| Charts | Recharts |
| Animation | Framer Motion + Lenis |
| Fonts | Playfair Display + Inter + Roboto Mono |

### Project Structure

```
app/
 src/
  data/
   userConfig.default.ts   # Default sample config (de-identified)
   userConfig.ts           # Your personal config (NOT in git)
   assets.ts               # Type definitions & calculations
  contexts/
   DataEditContext.tsx      # Data editing state management
  components/
   three/                   # 3D components
   PasswordGate.tsx         # Auth gate
   RefreshStatus.tsx        # Price refresh float button
   ReferenceDataPanel.tsx   # Real-time reference data edit panel
  sections/
   Navigation.tsx
   HeroSection.tsx          # 3D hero
   MonthlyOverview.tsx      # Monthly overview cards
   AssetDetails.tsx         # Asset details
   AIAdvisor.tsx            # AI investment advisor
   StockInsights.tsx        # Stock insights
   Footer.tsx
  App.tsx
 public/
  images/
```

### How Personal Data is Handled

| File | Purpose | GitHub? |
|------|---------|---------|
| `userConfig.ts` | **Your real asset data** | **No** |
| `userConfig.default.ts` | Sample/demo data | Yes |
| `assets.ts` | Type definitions + calculations | Yes |
| All `.tsx` components | UI rendering (no hardcoded data) | Yes |

**To switch to your own data:** Simply create `userConfig.ts` (copied from `userConfig.default.ts`) and fill in your data. All components automatically pick it up.

---

## Community

### Join Discussion

| Platform | Method | Purpose |
|----------|--------|---------|
| **WeChat Group** | Scan QR code | Daily chat, Q&A |
| **Lark/Feishu Group** | [Join](https://www.feishu.cn/) | Deep discussion, feature voting |
| **GitHub Discussions** | [Discussions](../../discussions) | Feature suggestions, tech talk |
| **GitHub Issues** | [Issues](../../issues) | Bug reports, feature requests |

### Contributing

We welcome all forms of contribution:

- **Report bugs** — Use GitHub Issues
- **Feature suggestions** — Start a Discussion
- **Code contributions** — Read [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Share your experience** — Post your dashboard screenshots on social media

---

## Roadmap

### V1.1 (Near-term)
- [ ] Automatic price refresh via Cloudflare Workers
- [ ] Annual financial report auto-generation
- [ ] Mortgage prepayment simulator
- [ ] Net worth accumulation curve chart

### V1.2 (Mid-term)
- [ ] Multi-currency display (HKD/USD keep original currency)
- [ ] Asset target tracking (net worth progress bar)
- [ ] Data import/export (CSV/JSON)
- [ ] PWA support (installable as desktop/mobile app)

### V2.0 (Long-term)
- [ ] Backend service (user accounts, data sync)
- [ ] Bank/broker API integration (auto-sync balances)
- [ ] Family sharing (multi-person asset merged view)
- [ ] Mobile App (React Native)

---

## How AI Works

This project is designed to work with **AI Agents** (Kimi, GPT-4, etc.):

### 1. You Provide Data
- Send screenshots of your bank/fund/stock apps
- Or verbally describe changes ("I bought 1000 shares of X")

### 2. AI Processes
- OCR reads numbers from screenshots
- Natural language understanding extracts transaction details
- Auto-generates TypeScript config file

### 3. AI Deploys
- Rebuilds project (`npm run build`)
- Deploys to static hosting
- Returns your private URL

### 4. You View
- Open password-protected URL
- View fully updated financial panorama

**You don't need to write any code.** AI handles all technical operations.

---

## License

[MIT License](./LICENSE) — Free for personal or commercial use.

**Important Disclaimer**: This tool is for personal financial tracking only and does not constitute investment advice. For investment decisions, please consult a licensed financial advisor.

---

<p align="center">
  <b>If you find this useful, please Star!</b> <br>
  <a href="https://github.com/ksy1113/yuecai">GitHub</a> &bull;
  <a href="#community">Join Community</a>
</p>
