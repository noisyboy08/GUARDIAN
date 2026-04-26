# GUARDIAN // BUREAU

<div align="center">
  <img src="https://raw.githubusercontent.com/guardian-bureau/platform/main/public/og-image.png" alt="GUARDIAN // BUREAU Platform" width="800">
</div>

## Military-Grade Threat Intelligence for the Solana Ecosystem

GUARDIAN operates as a high-fidelity, brutally fast web application that cross-references smart contract patterns against 47 verified threat vectors. Designed with command-line aesthetics and execution speed in mind.

### Core Capabilities

- **`SCANNER.EXE`**: 10-second contract threat analysis. Paste an address, run the engine, and get a unified Guardian Score. Automatically detects mint authorities, honeypots, LP lock thresholds, and developer wallet dumps.
- **`VAULT.LOGS`**: 24/7 wallet surveillance. Connect a wallet address for live P&L generation and automated portfolio scanning. Execute `EXIT_POSITION` directly from the dashboard if a monitored asset's Guardian Score collapses.
- **`THREAT.NET`**: Collective intelligence network. A decentralized ledger of community-submitted threat reports. Earn `$BAGS` by verifying rugged contracts or submitting active honeypot alerts before they execute.
- **`INTEL.AI`**: Direct interface to the Guardian natural language engine. Request plain-English risk assessments, ask questions about specific threat vectors, or trigger a full contextual portfolio breakdown.

---

## 🚀 Getting Started

Deploy Guardian locally or via Vercel. 

### Local Development

1. Clone and install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

### 🌍 Vercel Deployment

This project is fully optimized for zero-config Vercel deployment. 

1. Push your repository to GitHub.
2. Import the project using Vercel Dashboard.
3. The root directory is `./` and the Build Command is `npm run build`.

Vercel configuration (`vercel.json`) is already included to manage proper Single-Page Application (SPA) routing, asset caching, and security headers.

---

## 🛠️ Stack & Architecture

- **Framework**: React 18 
- **Build Tool**: Vite 8 (with Turbopack capabilities via Rolldown/esbuild)
- **Styling**: Tailwind CSS v4 (vanilla CSS variables + system integrations)
- **Animations**: Framer Motion + standard HTML5 Canvas implementations
- **Routing**: React Router DOM (v6)
- **State**: Ephemeral component-level state mimicking backend execution

### Design Philosophy

Guardian employs a "brutalist military" aesthetic. The entire UI uses exactly one border thickness (`1px solid #1a1a1a` / `#333333`), a pure `#080808` background, and system default monospace fonts. It leverages keyframes for glitching and particle canvas rendering for dynamic text.

No fluff. Just execution.

---

## ⚡ Key Commands (Platform Simulation)

* **[ DEPLOY_SCANNER ]**: Executes the 5-stage contract scan simulation.
* **[ INIT_SCAN ]**: Universally placed fast-action command that routes user immediately to Scanner input.
* **[ EXECUTE_EXIT ]**: Simulates calculating slippage, executing an on-chain transaction, and clearing a critical position from `VAULT.LOGS`.
* **[ TRANSMIT_REPORT ]**: Uploads a vector flag to the community `THREAT.NET` feed.

---

*Property of GUARDIAN // BUREAU.*
*UNAUTHORIZED ACCESS LOGGED AND TRACED.*
