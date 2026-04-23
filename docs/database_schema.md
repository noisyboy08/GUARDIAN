# Guardian: Database Schema Design

The following schema underpins the Guardian platform using a robust PostgreSQL environment (Supabase). This design scales linearly across standard user operations and high-volume background telemetry reads.

## 1. Users & Authentication

**Table:** `users`
* `id` *(UUID, PK)*
* `wallet_address` *(VARCHAR, Unique)*
* `email`, `display_name`, `privy_user_id`
* `tier` *(ENUM: scout, analyst, guardian, elite)*
* `bags_balance`, `bags_staked` *(BIGINT)*
* `reputation_score` *(INT)*
* `reports_submitted`, `reports_verified`, `total_scans`

## 2. Core Scanning & Data

**Table:** `token_scores`
* `token_address` *(VARCHAR, PK)*
* `current_score`, `previous_score`, `risk_level`
* `market_cap_usd`, `volume_24h_usd`, `price_usd`
* `score_history` *(JSONB)*
* `community_risk` *(ENUM: none, low, medium, high)*
* _Tracks aggregate historical data and market metrics sourced from the Bags API._

**Table:** `scans`
* `id` *(UUID, PK)*
* `token_address` *(FK -> token_scores)*
* `guardian_score`, `risk_level`, `ai_verdict`
* `contract_signals`, `liquidity_signals`, `holder_signals`, `trading_signals`, `social_signals` *(JSONB)*
* `scanned_by` *(FK -> users, nullable for anonymous)*

**Table:** `scan_cache`
* `token_address` *(VARCHAR, PK)*
* `scan_result` *(JSONB)*, `expires_at` *(TIMESTAMPTZ)*
* _Utilizes 5 to 30-minute TTLs based on the token's initial score risk vector._

## 3. Real-Time Tracking & Alerts

**Table:** `monitored_wallets`
* `id` *(UUID, PK)*
* `user_id` *(FK -> users)*
* `wallet_address`
* `holdings` *(JSONB cache)*
* `portfolio_score`, `portfolio_risk`
* `alert_score_drop`, `alert_whale_dump` *(Preferences)*

**Table:** `alerts`
* `id` *(UUID, PK)*
* `user_id` *(FK -> users)*
* `token_address`
* `severity` *(ENUM)*, `alert_type` *(ENUM)*
* `message`, `score_before`, `score_after`
* `is_read`, `is_dismissed`

## 4. Community Intelligence & Reporting

**Table:** `threat_reports`
* `id` *(UUID, PK)*
* `token_address`
* `reporter_id` *(FK -> users)*
* `threat_type` *(ENUM: rug_pull, honeypot, drainer...)*
* `evidence_links`, `screenshots` *(JSONB arrays)*
* `status` *(ENUM: pending, confirmed, disputed...)*
* `reward_amount`, `score_impact`

**Table:** `report_verifications`
* `id` *(UUID, PK)*
* `report_id` *(FK -> threat_reports)*
* `verifier_id` *(FK -> users)*
* `vote` *(ENUM: verify, dispute)*
* `confidence`, `reward_amount`

## 5. Token Economy ($BAGS)

**Table:** `bags_transactions`
* `id` *(UUID, PK)*
* `user_id` *(FK -> users)*
* `type` *(ENUM: earned_report, spent_premium, staked, fee_share...)*
* `amount`, `balance_before`, `balance_after`
* `tx_hash` *(VARCHAR - On-chain Solana matching)*

## 6. AI Interactions & Chat Context

**Table:** `companion_conversations`
* `id` *(UUID, PK)*
* `user_id` *(FK -> users)*
* `wallet_snapshot` *(JSONB)*
* `messages` *(JSONB array structure)*
* `total_tokens` *(For LLM operational cost tracking)*

## 7. Metrics

**Table:** `platform_analytics`
* `id` *(UUID, PK)*
* `date` *(DATE, Unique)*
* `total_scans`, `unique_users`, `new_users`
* `wallets_monitored`, `reports_submitted`
* `rugs_caught`, `revenue_usd`
