# TrustMesh — Submission Write-up
**Amrita University MCP Hackathon 2026 | BFSI & FinTech Track**
**Team:** Akash A (AM.EN.U4CSE22001)
**External Libraries:** React, Next.js, Zod, UUID (all declared)

---

## Problem (Why This, Why Now)

Google AP2, Mastercard Agent Pay, and Visa Trusted Agent are deploying in 2026 — AI agents are beginning to sign and execute payment clearing mandates autonomously. There is no compliance layer between these agents and the payment rail. Simultaneously, the Reserve Bank of India's draft Model Risk Management (MRM) guidelines (effective July 2026) mandate real-time kill switches, non-black-box AI decision logic, and human-in-the-loop review for high-risk automated workflows.

## Solution

TrustMesh is an MCP server acting as a cryptographic and compliance firewall between AI payment agents and clearing infrastructure. It implements five tools, four resources, and two prompts:

**Cryptographic Verification:** The `verify_mandate` tool validates Ed25519 signatures on cart and payment mandates against a registered public-key registry. If a single byte is altered post-signing (e.g., an agent boosts a ₹250 purchase to ₹25,000), the signature check fails and the mandate is blocked — real crypto, not mocked.

**Explainable Risk Scoring:** The `score_transaction_risk` tool uses transparent, rule-weighted heuristics (Merchant Scope Mismatch +30, Geographic Mismatch +20, Velocity Breach +25, Invalid Signature +100) instead of opaque ML models. Every risk decision produces a human-readable justification — satisfying RBI MRM §5.1.

**Live Market Enrichment:** The `get_live_market_context` tool fetches live NSE BFSI sector data (HDFC Bank, ICICI Bank, SBI, etc.) via Yahoo Finance and live FX rates, converting multi-currency transactions to INR and adjusting risk thresholds based on macro sector sentiment (bearish BFSI → +5 risk points).

**Compliance Kill Switch:** The `kill_switch_override` tool lets compliance officers instantly suspend agents or mandates in real time, logging every action to a SHA-256 hash-chained, tamper-evident audit ledger (RBI MRM §4.2a and §6.3).

**Visual Trust Graph:** The NitroStudio widget renders the full mandate chain (User → Agent → Merchant → Issuer → RBI Clearing) as a spring-physics force graph. Tampered mandates pulse in dashed crimson; verified ones glow emerald.

## Impact

TrustMesh provides a deployable compliance infrastructure layer any Indian bank or payment network can integrate as an MCP server to govern AI agent transactions — addressing a real regulatory gap before the RBI deadline.

**Word count: 327**
