# Guardian: Technical Architecture Blueprint

## System Overview

The Guardian platform is a comprehensive suite of tools designed to protect crypto users. It is composed of a web application, browser extensions, and community bots, all powered by a robust API gateway.

```mermaid
graph TD
    A[Web App - React/TS] --> E
    B[Extension - Chrome MV3] --> E
    C[Telegram Bot] --> E
    D[Discord Bot] --> E
    
    E[API Gateway - Supabase + Edge Fns]
    
    E --> F[Scanner Engine]
    E --> G[Wallet Guardian]
    E --> H[Community Network]
    
    F --> I[External APIs]
    G --> I
    H --> I
    
    I --> J[Helius]
    I --> K[Bags]
    I --> L[Claude]
    I --> M[Privy, RDAP, etc]
```

## Layer 1: Frontend Architecture (Web Application)

* **Framework:** React + TypeScript
* **Styling:** Tailwind CSS + Framer Motion
* **State Management:** Zustand
* **Routing:** App Router

### Core Directories

* `src/app/`: Application routes including dashboard, scanner, wallet, companion, etc.
* `src/components/`: Reusable UI components categorized by feature (scanner, wallet, ai, community).
* `src/hooks/`: Custom hooks for scanner logic, wallet state, alerts, user auth.
* `src/utils/`: Core utilities for scoring, text analysis, blockchain interactions, and AI parsing.
* `src/store/`: Zustand stores for global state.

## Layer 2: Backend Architecture (Supabase Edge Functions)

The backend relies on serverless edge functions to handle complex processing, database operations, and real-time features.

* `scan-token`: Coordinates the end-to-end scanning process.
* `monitor-wallet`: Manages continuous monitoring and scoring of user portfolios.
* `process-alert`: Processes threshold changes and routes notifications.
* `ai-companion`: Handles AI conversational logic using Claude context windows.
* `verify-report`: Logic to evaluate crowdsourced threats and assign reputation.
* `distribute-rewards`: Triggers on-chain operations to transfer `$BAGS` rewards.

## Layer 3: Scanner Engine Deep Dive

The Guardian Score is calculated using a 47-signal parallel analysis.

1. **Validation & Cache:** Validation of Solana pubkey forms followed by checking recent cached results (5-minute TTL).
2. **Parallel Data Fetch:** Simultaneous data gathering from Helius (Token Metadata, TXns), Bags API (Market Data), Social and RDAP.
3. **Signal Analysis:**
   * **Contract Signals (25%):** Mint/freeze authority, honeypot potential, etc.
   * **Liquidity Signals (25%):** Amount, lock duration, LP burn percentage.
   * **Holder Signals (20%):** Top concentration, developer wallet holdings, gini coefficient.
   * **Trading Signals (15%):** Volume, wash trading detection, price impact.
   * **Social Signals (15%):** Verified presence, community reports, domain age.
4. **Scoring Compilation:** Calculates final score, factoring in automated fail-states (e.g. Honeypot = max 15).
5. **AI Verdict Generation:** Raw outputs sent to Claude to generate a plain-English verdict.

## Layer 4: Real-Time Alert System

* **Trigger Sources:** 5-minute interval crons and Helius webhook events (live transaction detection).
* **Thresholds:**
    * 🔴 **Critical:** Sub-25 scores, >5% developer supply movements, >50% liquidity pulls.
    * 🟡 **Warning:** 15-point drop, >10% whale dumps, lock expiration warning.
    * 🔵 **Info:** <5 point migrations, verified reports, rank shifts.
* **Channels:** Supabase Realtime (In-App), Telegram push, Discord webhooks.

## Layer 5: Extension Architecture (Chrome MV3)

* **Background Worker:** Manages scheduled scans, API routes, and score caching.
* **Content Script:** Token address regex listener. Detects occurrences on known DEXs and injects DOM overlay scores.
* **UI:** A lightweight, glassmorphic floating module triggered on hover.

## Layer 6: Chatbot Automations

**Commands:** `/scan`, `/alert`, `/wallet`, `/report`
* **Group Integrations:** Allows communities to set bot-level scan thresholds for auto-flagging bad contracts within their servers.
