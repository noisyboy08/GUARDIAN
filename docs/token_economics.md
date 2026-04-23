# Guardian: $BAGS Token Economics

The Guardian ecosystem uses the `$BAGS` SPL Token to drive the utility layer natively within the platform. The economy is designed to be highly cyclical, incentivizing crowdsourced security data while capturing value from premium features. 

> **Core Concept:** Users **pay** to access premium defensive tools, and **earn** by reporting and validating structural threats.

---

## 1. Earn Mechanics (Supply Inflow)

Contributors earn `$BAGS` by providing verified intelligence to the ecosystem.

### Threat Reporting Rewards
* **Base Submission:** 10 `$BAGS` *(refunded if rejected)*
* **Verifiers:** Correct validations or disputes yield 25 `$BAGS`
* **Confirmation Bonus (Reporter):** Variable based on threat scope and multiplier stack.
    * *E.g. Drainers = 300 base | Coordinated Dump = 200 base | Fake Team = 150 base*
* **Multipliers:**
    * Magnitude of USD at risk (up to `2.0x`)
    * Time of detection (caught before rug = up to `3.0x`)
    * Reputation Tier of reporter (up to `1.5x`)

### Staking & Fee Sharing
* 40% of native protocol revenue (premium plans, API access) is redistributed.
* **Calculation:** Users share = `(Weighted Stake / Total Weighted Stake) * Revenue Pool`
* **Staking Multipliers:** Range from `0.5x` *(Bronze - 100 tokens)* to `5.0x` *(Diamond - 50,000 tokens)*.

### Referral Network
* High-incentive dual level chain. Level 1 earns base reward (50 up-front + subscription split). Level 2 earns 25% of base.

---

## 2. Spend Mechanics (Supply Outflow)

These serve as treasury inflows that allow Guardian to buy-back, burn, or redistribute the ecosystem token to high-value actors.

### Premium Workloads & Scans
* **Pricing Blocks:** 50 `$BAGS` for 100 scans, 400 `$BAGS` for 1,000.
* **Unlimited Bracket:** 900 `$BAGS` per month.
* **Specialized Telemetry:** Detailed metrics cost nominal token fees.
    * *Developer wallet deep dive: 10 `$BAGS`*
    * *Full PDF export report: 20 `$BAGS`*

### Wallet Guardian Subscriptions
* **Free:** 1 wallet check / day.
* **Basic (200 `$BAGS` / month):** 3 wallets, hourly checks.
* **Pro (500 `$BAGS` / month):** 10 wallets, 5-minute checks.
* **Special Subscriptions:** Immediate SMS limits cost an additional 200 `$BAGS`/mo to cover webhook transit.

### Elite Access Route
* Commit to **staking 2,000+ `$BAGS`** to acquire the Elite token tier.
* Unlocks unlimited monitoring, platform revenue share, and developer API limits.

---

## 3. Reputation & Anti-Abuse Hierarchy

System longevity requires curbing Sybil attacks and bad qualitative data. Reputation controls flow.

### Guardian Ranks
1. **Scout (0-499 rep):** Restricted to minimal scans and 1 daily threat report.
2. **Analyst (500-1,999 rep):** 10 free scans. Standard voting rights and community badges.
3. **Guardian (2,000-9,999 rep):** 25 daily scans; elevated voting rights and access to the Leaderboard.
4. **Elite Guardian (10,000+ rep):** Unrestricted suite access and 2.0x multipliers on threat verification payouts.

### Punishment / Decay Mechanisms
* Rejected reports carry steep consequences (`-100` reputation).
* Wrong verification vote (`-25` reputation) natively forces users to read evidence instead of blindly clicking.
* Deliberate false reporting flags the account (`-200` reputation + cool-downs).
* Protective mechanisms exist against wash-trading verification votes *(e.g. users cannot verify reports on held tokens, limit velocity anomaly limits on consensus stacking)*.
