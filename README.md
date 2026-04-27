# 🏃 Runway: Startup Survival Simulator

> **Enterprise-grade financial runway analysis for early-stage founders.** Model scenarios, predict cash decay, and extend your startup's lifespan with precision.

[![React](https://img.shields.io/badge/React-19.2.5-61DAFB?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8.0.10-646CFF?logo=vite)](https://vitejs.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-4.2.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

## 🎯 Overview

**Runway** is a sophisticated financial simulation platform designed specifically for early-stage founders to:

- 📊 **Monitor live burn rates** against runway decay with deterministic models
- 🤖 **Get AI-powered board advice** from Claude's contextual financial insights
- 📈 **Stress-test scenarios** with percentage-based burn reductions and MRR adjustments
- 💰 **Forecast cash flow** with advanced algorithms predicting zero-cash dates
- 🎯 **Calculate "Default Alive" status** using Paul Graham's profitability framework
- 📱 **Access on any device** with full mobile/tablet/desktop responsiveness
- ⚡ **Real-time updates** that instantly reflect all scenario changes

## 🚀 Key Features

### Dashboard & Analytics
✨ **Burn Trajectory Projection** - Real-time cash flow visualization with responsive Recharts area charts
✨ **Health Score** - Automated startup health assessment (0-100 scale with animated circular progress)
✨ **Category Breakdown** - Visualize burn by expense category (Salaries, Infrastructure, Marketing, Office, Misc) with benchmark comparisons
✨ **Runway Timeline** - Interactive timeline showing critical dates and milestones
✨ **Default Alive Calculator** - Determine if you'll reach profitability before cash runs out (Paul Graham's concept)
✨ **Critical Dates Timeline** - Key milestones: Today → Fundraising Window → Last Cut Window → Critical Point → Runway Ends

### Scenario Modeling
🎮 Adjust burn rates dynamically (reduce 0-50%, increase 0-30%)
🎮 Model one-time funding injections  
🎮 Add monthly recurring revenue (MRR) projections
🎮 See instant impact on runway extension/reduction
🎮 Real-time scenario runway recalculation

### AI Board Advisor
🤖 Claude 3.5 Sonnet-powered financial insights
🤖 Contextual board advice based on real metrics
🤖 Suggested actions for fundraising, cost-cutting, and revenue growth
🤖 Market pulse with VC funding trends and SaaS multiples

### Input Management (Mobile-Optimized Tabs)
💵 **Cash Input** - Track current cash on hand with visual runway indicators
🔥 **Burn Breakdown** - Edit burn by category with live total updates
👥 **Team Panel** - Manage team members with automatic salary calculation
📱 **Mobile Tabs** - Switch between Dashboard, Inputs, and Advisor on phones

## 📱 Mobile-First Design

### Responsive Optimization
- **Mobile (375px)**: Single-column navigation with tabbed access to Dashboard/Inputs/Advisor
- **Tablet (640-1024px)**: Two-column layout with responsive spacing and font sizing
- **Desktop (1024px+)**: Three-column layout with sidebars and full feature access
- **Large Desktop (1536px+)**: Optimized for extra-large screens

### Mobile Features
✅ Tab-based navigation with Dashboard/Inputs/Advisor views
✅ All charts scale to 100% width with ResponsiveContainer
✅ Touch-friendly button sizing (min 44x44px)
✅ Responsive font sizes and spacing using Tailwind breakpoints
✅ Form inputs optimized for mobile keyboards
✅ Sidebar and RightPanel hide on mobile, show via tabs

## 🛠️ Tech Stack

### Frontend Framework
- **React 19.2.5** - Latest React with hooks and concurrent rendering
- **Vite 8.0.10** - Lightning-fast build tool with HMR (hot module replacement)
- **React Router DOM 7.14.2** - Client-side routing for navigation

### Styling & UI
- **Tailwind CSS 4.2.4** - Utility-first CSS with JIT compilation
- **Framer Motion 12.38.0** - Smooth animations and scroll effects
- **Lucide React 1.11.0** - Beautiful, customizable icon library

### Data Visualization
- **Recharts 3.8.1** - Responsive React charts with ResponsiveContainer
- **Three.js** - 3D graphics and visualization capabilities
- **tsParticles** - Particle effects for UI animations
- **Custom Canvas Renderers** - Pixel-perfect custom visualizations

### State Management
- **Custom React Hooks** - `useRunwayCalculator`, `useClaudeAdvisor`, `usePersistence`
- **localStorage** - Persistent data storage with 500ms debounce auto-sync
- **React Context** (optional) - For global state sharing

### AI Integration
- **Claude 3.5 Sonnet** - Advanced financial reasoning and startup advice
- **Anthropic SDK** - Official API integration

### Development
- **ESLint** - Code quality and consistency checking
- **npm** - Package management and script running

## 📊 Data Flow Architecture

```
useRunwayCalculator (Custom Hook)
  ├── Cash State (₹)
  ├── Burn Categories [Salaries, Infrastructure, Marketing, Office, Misc]
  ├── Team Members [{id, name, salary}]
  ├── Scenarios {burnReduction, burnIncrease, funding, mrr}
  └── Calculations
       ├── totalBurn = Sum of all categories
       ├── runwayMonths = cash / totalBurn
       ├── healthScore = Composite metric (0-100)
       ├── projectedCashBalance = 24-month forecast
       └── scenarioRunway = Projected under scenarios
            ↓
    usePersistence (Auto-saves to localStorage every 500ms)
            ↓
    App.jsx → Dashboard Component Tree
       ├── Header (Mobile tabs + Desktop menu)
       ├── Sidebar (Inputs - Cash, Burn, Team)
       ├── MainPanel (Analytics - Charts, Scenarios, Default Alive)
       └── RightPanel (Advisor - AI insights, Market data)
```

## 🎮 How to Use

### 1. Initial Setup
```bash
npm install
npm run dev
```

### 2. Onboarding
- Enter your startup's current cash balance
- Set your monthly burn rate
- System calculates runway automatically

### 3. Input Management

**Cash Input Tab:**
- Update cash on hand anytime
- See runway countdown update in real-time

**Burn Breakdown Tab:**
- Edit burn by expense category
- Add custom categories
- See total burn recalculate instantly

**Team Panel Tab:**
- Add team members by role
- Set salaries (auto-calculates team burn)
- Remove team members

### 4. Scenario Modeling

**Adjust Scenario Sliders:**
- Reduce Burn 0-50% (e.g., cost-cutting measures)
- Increase Burn 0-30% (e.g., hiring spree)
- Add One-Time Funding (e.g., bridge round, investment)
- Add Monthly Revenue (MRR) (e.g., early revenue)

**Watch Real-Time Updates:**
- Burn trajectory chart updates instantly
- New scenario runway calculation displays
- Diff shows months gained/lost vs baseline

### 5. Get AI Advice
- Click the Advisor tab
- AI reads your metrics and provides tailored advice
- Get market pulse for context on VC funding and SaaS trends

### 6. Export & Share
- Generate shareable runway analysis
- Export dashboard reports
- Share with investors or board

## 📈 Key Metrics Explained

### Runway
**Definition**: Months until cash reaches zero  
**Formula**: `Current Cash ÷ Average Monthly Burn`  
**Example**: ₹50L cash ÷ ₹5L burn = 10 months

### Health Score
**Definition**: Composite startup health metric (0-100)  
**Components**:
- Runway duration (weight: 40%) - Longer is healthier
- Burn rate trend (weight: 30%) - Decreasing is healthier
- Revenue vs burn ratio (weight: 20%) - Higher is healthier
- Cash reserves (weight: 10%) - More is healthier

**Ranges**:
- 80-100: HEALTHY ✅
- 50-79: WATCHFUL ⚠️
- 0-49: CRITICAL ❌

### Scenario Runway
**Definition**: Projected runway under modified burn/revenue assumptions  
**Calculation**:
```
Adjusted Burn = Base Burn 
  - (Base Burn × Burn Reduction %)
  + (Base Burn × Burn Increase %)

Scenario Runway = (Cash + Funding) ÷ (Adjusted Burn - MRR)
```

**Example**:
- Base: 10 months at ₹5L burn
- Reduce burn 20%: +2 months (costs ₹1L less/month)
- Add ₹50L funding: +10 months
- Add ₹2L MRR: +4 months
- **Total: 10 + 2 + 10 + 4 = 26 months**

### Default Alive
**Definition**: Paul Graham's profitability metric - Can you reach breakeven before cash dies?

**Status Options**:
- ✅ **PROFITABLE** - Already making more than you spend
- ✅ **DEFAULT ALIVE** - Will reach profitability before cash dies (with growth)
- ❌ **DEFAULT DEAD** - Will run out of cash before reaching breakeven

**Calculation**: Binary search to find minimum monthly MRR growth rate where breakeven cash > 0

## 💰 Financial Algorithms

### Runway Calculation
```javascript
const runwayMonths = (totalCash, monthlyBurn) => {
  if (monthlyBurn <= 0) return Infinity;
  return totalCash / monthlyBurn;
};
```

### Scenario Projection (24-month forecast)
```javascript
const projectScenario = (initialCash, baseBurn, months, burnReduction, burnIncrease, funding, mrr) => {
  const adjustedBurn = baseBurn * (1 - burnReduction/100 + burnIncrease/100);
  const netBurn = adjustedBurn - mrr; // Negative = profit
  
  let cash = initialCash + funding;
  const projection = [];
  
  for (let month = 0; month < months; month++) {
    projection.push({ month, cash: Math.max(0, cash) });
    cash -= netBurn;
  }
  
  return projection;
};
```

### Health Score (Composite)
```javascript
const calculateHealthScore = (runway, burnTrend, mrrRatio, cashBuffer) => {
  const runwayScore = Math.min(100, (runway / 12) * 100) * 0.4;    // 0-12mo → 0-100
  const burnScore = (burnTrend) * 0.3;                             // -100 to 100
  const mrrScore = Math.min(100, mrrRatio * 100) * 0.2;            // 0-100%
  const bufferScore = Math.min(100, (cashBuffer / 500000) * 100) * 0.1; // 0-500K
  
  return Math.round(runwayScore + burnScore + mrrScore + bufferScore);
};
```

### Default Alive (Paul Graham)
```javascript
const isDefaultAlive = (cash, burn, mrr, growthRate) => {
  // Binary search for minimum growth rate where MRR catches burn
  // Returns { status, monthsToBreakeven, breakEvenDate, mrrAtDeath, gapAtDeath }
};
```

## 📁 Project Structure

```
src/
├── components/
│   ├── dashboard/
│   │   ├── BurnChart.jsx              # Responsive AreaChart with scenarios
│   │   ├── HealthScore.jsx            # Circular SVG health indicator
│   │   ├── CategoryBreakdown.jsx       # Burn by category with benchmarks
│   │   ├── RunwayTimeline.jsx          # Runway countdown visualization
│   │   ├── ScenarioModeler.jsx         # Sliders for burn/funding adjustment
│   │   ├── DefaultAlive.jsx            # Profitability calculator
│   │   └── MilestonesTimeline.jsx      # Critical dates (fundraising, cuts, death)
│   ├── layout/
│   │   ├── Header.jsx                 # Mobile tabs + desktop menu
│   │   ├── Sidebar.jsx                # Input panels (responsive)
│   │   ├── MainPanel.jsx              # Main analytics grid
│   │   └── RightPanel.jsx             # Advisor panels (responsive)
│   ├── inputs/
│   │   ├── CashInput.jsx              # Cash entry + history
│   │   ├── BurnBreakdown.jsx          # Category burn editor
│   │   └── TeamPanel.jsx              # Team member management
│   ├── advisor/
│   │   ├── AIAdvisor.jsx              # Claude AI integration
│   │   └── MarketPulse.jsx            # VC trends, SaaS multiples
│   ├── landing/
│   │   ├── LandingPage.jsx            # Marketing landing page
│   │   ├── AboutSection.jsx
│   │   ├── FeaturedVideoSection.jsx
│   │   ├── PhilosophySection.jsx
│   │   ├── ServicesSection.jsx
│   │   └── Feature showcase
│   ├── settings/
│   │   └── SettingsPanel.jsx          # App configuration
│   ├── export/
│   │   └── ShareCard.jsx              # Export & sharing dialog
│   ├── Onboarding.jsx                 # Initial setup flow
│   └── ui/
│       ├── BlurText.jsx               # Animation effects
│       ├── HoverTypingText.jsx
│       ├── Hyperspeed.jsx
│       ├── PixelBlast.jsx
│       ├── SoftAurora.jsx
│       ├── FaultyTerminal.jsx
│       ├── Threads.jsx
│       └── Animation utilities
├── hooks/
│   ├── useRunwayCalculator.js         # Main financial state management
│   ├── useClaudeAdvisor.js            # AI integration
│   ├── usePersistence.js              # localStorage sync (500ms debounce)
│   └── useHealthScore.js              # Health metric calculations
├── utils/
│   ├── calculateRunway.js             # Core runway algorithm
│   ├── defaultAlive.js                # Profitability calculations
│   ├── formatCurrency.js              # Currency formatting (INR)
│   ├── shareCard.js                   # Export/share logic
│   └── generateHeadline.js            # AI text generation
├── pages/
│   ├── Index.jsx                      # Home page router
│   └── LandingPage.jsx                # Full marketing landing
├── data/
│   └── employees.js                   # Sample employee data
├── App.jsx                            # Root component with routing
├── main.jsx                           # Entry point
├── index.css                          # Global Tailwind styles
└── vite.config.js                     # Build configuration
```

## 🎨 Design System

### Color Palette (CSS Variables)
```css
/* Backgrounds */
--bg-base          /* #0a0a0a - Primary background */
--bg-surface       /* #111111 - Surface elements */
--bg-elevated      /* #1a1a1a - Elevated surfaces */
--bg-border        /* #222222 - Border color */
--bg-hover         /* #141414 - Hover state */

/* Text */
--text-primary     /* #ffffff - Primary text */
--text-secondary   /* #cccccc - Secondary text */
--text-muted       /* #888888 - Muted text */

/* Accent Colors */
--accent           /* #2563eb - Primary accent (blue) */
--accent-danger    /* #dc2626 - Danger state (red) */
--accent-warning   /* #f59e0b - Warning state (amber) */
--accent-success   /* #10b981 - Success state (green) */
```

### Typography
- **Headings**: Bold sans-serif, 1.3 line-height
- **Body**: Regular sans-serif, 1.5 line-height
- **Mono**: Monospace for financial data (₹ amounts, percentages, dates)

### Responsive Breakpoints (Tailwind)
- `sm`: 640px - Small devices
- `md`: 768px - Tablets
- `lg`: 1024px - Desktops (show sidebars)
- `xl`: 1280px - Large desktops (show all panels)
- `2xl`: 1536px - Extra large screens

## 🔐 Data Privacy & Storage

### Local Storage
✅ All data stored **locally in browser localStorage**
✅ No server-side data persistence (except optional Claude API calls)
✅ Data syncs every 500ms with debounce
✅ Settings can be reset anytime

### Data Structure (localStorage)
```javascript
{
  runway_cash: 5000000,
  runway_categories: [
    { id: 'salaries', name: 'Salaries', amount: 250000 },
    { id: 'infrastructure', name: 'Infrastructure', amount: 100000 },
    // ... more
  ],
  runway_team: [
    { id: 'eng1', name: 'Alice', role: 'Engineer', salary: 150000 },
    // ... more
  ],
  runway_scenarios: {
    burnReduction: 0,
    burnIncrease: 0,
    funding: 0,
    mrr: 0
  },
  runway_settings: {
    theme: 'dark',
    currency: 'INR'
  }
}
```

## ⚡ Performance Features

### Optimizations
✅ **ResponsiveContainer** - Charts scale with viewport automatically
✅ **Framer Motion** - GPU-accelerated animations
✅ **localStorage** - No network requests for data persistence
✅ **HMR** - Fast refresh during development
✅ **Code splitting** - Route-based lazy loading
✅ **Tree shaking** - Unused code removed in build

### Performance Targets
- Initial load: <2 seconds
- Chart updates: <100ms
- Scenario modeling: Real-time (<50ms)
- Mobile interaction: 60fps

## 🔧 Configuration

### Build Commands
```bash
npm install        # Install dependencies
npm run dev        # Start dev server (port 5175)
npm run build      # Build for production
npm run preview    # Preview production build
```

### Environment Variables
```bash
# .env.local
VITE_ANTHROPIC_API_KEY=your_claude_key_here
VITE_BASE_URL=/runway
```

### Vite Config
- React plugin for JSX support
- Tailwind CSS JIT compilation
- HMR for hot module replacement
- Optimized build output

## 🚀 Deployment

### Static Hosting (Vercel, Netlify, GitHub Pages)
```bash
npm run build
# Deploy dist/ folder
```

### Environment Variables (Production)
- Set `VITE_ANTHROPIC_API_KEY` for Claude integration
- Optional: Configure analytics/monitoring

### Performance Considerations
- Cache static assets (CSS, fonts)
- Enable Gzip compression
- Use CDN for fast delivery
- Monitor Core Web Vitals

## 🐛 Known Limitations

1. **Claude API** - Optional; features degrade gracefully without it
2. **localStorage Quota** - Limited to ~5-10MB per domain
3. **Historical Data** - Only current month tracked; no full history persistence
4. **Offline Mode** - Works fully offline after initial load
5. **Currency** - Hardcoded to INR (₹); can be parameterized
6. **Team Roles** - Fixed set of roles; custom roles not supported yet

## 🛣️ Roadmap

- [ ] Multi-currency support (USD, EUR, GBP, etc.)
- [ ] Historical data export (CSV/Excel)
- [ ] Team salary tiers and cost distributions
- [ ] Investor communication templates
- [ ] Fundraising timeline simulator
- [ ] Revenue forecast modeling
- [ ] Cash flow waterfall charts
- [ ] Sensitivity analysis heatmaps
- [ ] Mobile app (React Native)
- [ ] API for programmatic access
- [ ] Multi-workspace support
- [ ] Team collaboration features
- [ ] Email reports and notifications
- [ ] Integration with accounting software (Zoho, QuickBooks)

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** changes (`git commit -m 'Add amazing feature'`)
4. **Push** to branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines
- Use ES6+ JavaScript
- Follow Tailwind CSS conventions
- Keep components small and focused
- Document complex calculations
- Add comments for non-obvious logic
- Test responsive design on mobile

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💼 Author

**Sarthak**
- GitHub: [@Coderunderdevloping69](https://github.com/Coderunderdevloping69)
- Repository: [Runway](https://github.com/Coderunderdevloping69/Runway)

## 🙏 Acknowledgments

- **Paul Graham** - Default Alive concept and startup philosophy
- **Anthropic** - Claude AI for financial insights
- **React Team** - Modern frontend framework
- **Tailwind Labs** - Utility-first CSS framework
- **Recharts Team** - Composable charting library
- **Vercel** - Vite build tool and hosting
- **All Contributors** - Community feedback and improvements

## 📞 Support & Feedback

For issues, questions, or suggestions:

- 🐛 [Open an Issue](https://github.com/Coderunderdevloping69/Runway/issues)
- 💬 [Start a Discussion](https://github.com/Coderunderdevloping69/Runway/discussions)
- 📧 Email: contact@example.com (if available)
- 🐦 Twitter: [@YourHandle](https://twitter.com)

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)
- [Recharts Examples](https://recharts.org/en-US/examples)
- [Framer Motion Docs](https://www.framer.com/motion/)

---

**Made with ❤️ by founders, for founders.**

*Helping startups make better financial decisions, one runway at a time.*

**Last updated: April 27, 2026** | Version 1.0.0
