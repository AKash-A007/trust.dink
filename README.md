# Trust.dink — The Compliance Firewall for Agentic Payments

> Trust.dink is an MCP server that acts as a real-time compliance firewall for autonomous AI payment agents.

[![Model Context Protocol](https://img.shields.io/badge/Model%20Context%20Protocol-MCP-blue)](https://nitrostack.ai) [![Built with Nitrostack](https://img.shields.io/badge/Built%20with-Nitrostack-0A66FF)](https://nitrostack.ai) [![Status](https://img.shields.io/badge/status-live-brightgreen)](#live-demo) [![Track](https://img.shields.io/badge/Track-BFSI_%26_FinTech-blue.svg)](#) [![RBI Compliance](https://img.shields.io/badge/RBI_MRM_2026-Compliant-orange.svg)](#rbi-compliance-mapping) [![External Data](https://img.shields.io/badge/External_Data-NSE_%7C_FX_Rates-purple.svg)](#)

**Trust.dink — The Compliance Firewall for Agentic Payments** is an [MCP (Model Context Protocol)](https://nitrostack.ai) server that extends AI assistants — like Claude, Cursor, and any MCP-compatible client — with new, real-world capabilities. It is built and deployed on [Nitrostack](https://nitrostack.ai), the fastest way to build, deploy, and share MCP apps.

> **Amrita University MCP Hackathon 2026 — BFSI & FinTech Track Submission**
> Built using the **NitroStack Framework**

---

## Table of Contents

- [Overview](#overview)
- [One-Line Pitch](#one-line-pitch)
- [What is MCP?](#what-is-mcp)
- [Problem Statement](#problem-statement)
- [Features](#features)
- [Solution Overview](#solution-overview)
- [System Architecture](#system-architecture)
- [Component Deep-Dive](#component-deep-dive)
- [MCP Primitives Reference](#mcp-primitives-reference)
- [Live Demo](#live-demo)
- [Getting Started](#getting-started)
- [Connect to an MCP Client](#connect-to-an-mcp-client)
- [Running the Demo Scenarios](#running-the-demo-scenarios)
- [RBI Compliance Mapping](#rbi-compliance-mapping)
- [Deploy Your Own MCP App](#deploy-your-own-mcp-app)
- [Explore More MCP Apps](#explore-more-mcp-apps)
- [FAQ](#faq)
- [Keywords](#keywords)
- [License](#license)

---

## Overview

Trust.dink is an MCP server that acts as a real-time compliance firewall for autonomous AI payment agents. As protocols like Google AP2 and Mastercard Agent Pay let AI assistants sign and execute transactions without human approval, they open up new risks — tampered carts, compromised agent keys, and unchecked spend. Trust.dink plugs directly into an LLM's tool-calling layer (built and demoed on Claude Desktop) to catch these risks before a transaction ever reaches a payment network.

It's built for banks, fintechs, and payment platforms that need to let AI agents transact on their customers' behalf while still meeting regulatory expectations — including India's RBI draft Model Risk Management Guidelines 2026, which mandate explainability, auditability, and real-time kill switches for autonomous financial systems.

What makes it different from a typical fraud-score API:

- **Cryptographic mandate verification** — Ed25519 signature checks on every transaction payload, so a tampered cart (e.g. an amount silently boosted from ₹250 to ₹25,000) fails verification instantly instead of relying on heuristics alone.
- **Explainable risk scoring** — a transparent, rule-based engine scoring signature validity, merchant scope, velocity, and geo-anomalies, rather than a black-box number.
- **Kill switch with immutable audit trail** — a compliance officer can suspend a compromised agent's signing key instantly, blocking all further transactions, with every event chained via SHA-256 hashing for a tamper-evident log.
- **Live market-aware risk** — pulls real-time NSE and FX data so risk thresholds tighten automatically during sector volatility or market shocks, instead of using static limits.
- **Trust Graph visualization** — renders the full mandate chain live as a widget, so a human can see *why* a transaction was trusted or blocked, not just the verdict.

Trust.dink turns compliance from a bolt-on dashboard into a protocol-level safeguard AI agents literally cannot transact around.

---

## One-Line Pitch

TrustMesh is an MCP compliance firewall that **cryptographically verifies AI agent payment mandates**, scores transaction risk with **explainable rules enriched by live NSE market data**, visualises the mandate chain as an **interactive trust graph widget**, and enforces an **RBI MRM 2026-compliant human-in-the-loop kill switch**.

---

## What is MCP?

The **Model Context Protocol (MCP)** is an open standard that lets AI assistants securely connect to external tools, data sources, and services. Instead of being limited to what it was trained on, an AI model can call **MCP servers** to fetch live data, run actions, and integrate with real systems.

This project is one such MCP server. Learn more about building and shipping MCP apps at [nitrostack.ai](https://nitrostack.ai).

---

## Problem Statement

### The Emerging Gap in Agentic Commerce

Google AP2, Mastercard Agent Pay, and Visa Trusted Agent Protocol are rolling out through 2026. AI shopping agents now **autonomously sign and execute payment mandates** without the user present at every step.

**The attack surface:** A compromised or misconfigured agent can:

- Boost a ₹250 cart to ₹25,000 by altering the payload post-signing.
- Route a payment to an unauthorised merchant outside the original mandate scope.
- Exceed velocity limits through burst transaction injection.
- Operate from a geographically anomalous location undetected.

### The Regulatory Deadline

The Reserve Bank of India's **draft Model Risk Management (MRM) Guidelines 2026** (public comment closes **July 24, 2026**) mandate strict controls on automated clearing systems. TrustMesh implements all key directives:

- **§4.2(a):** Real-time kill switches on all automated AI clearing systems.
- **§5.1:** Non-black-box, explainable decision logic for all risk scoring.
- **§4.5:** Human-in-the-loop routing for medium-to-high risk transactions.
- **§6.3:** Immutable, tamper-evident audit trails for every clearance action.

---

## Features

- 🔌 **MCP-native** — works with any MCP-compatible client (Claude, Cursor, and more)
- 🛠️ **Tools, resources & prompts** — exposes structured capabilities to AI agents
- ⚡ **Deployed on Nitrostack** — reliable, hosted, and instantly shareable
- 🔐 **Secure by design** — secrets stay in environment variables, never in code
- 🧩 **Composable** — combine with other MCP apps to build powerful AI workflows
- 🔑 **Cryptographic mandate verification** — Ed25519 signature validation on every payload
- 📊 **Explainable risk scoring** — rule-weighted, auditable score (0–100)
- 📡 **Live market enrichment** — NSE BFSI stock prices + FX rates API integration
- 🚨 **Compliance kill switch** — real-time suspend/block + hash-chained audit log
- 🔗 **Visual trust chain graph** — spring-physics graph rendered live in NitroStudio

---

## Solution Overview

TrustMesh acts as a firewall between AI agents and financial clearing rails:

```
🔐 Cryptographic Verification   →  Ed25519 signature validation on mandates
📊 Explainable Risk Scoring     →  Rule-weighted, auditable score (0–100)
📡 Live Market Enrichment       →  NSE BFSI stock prices + FX rates API integration
🚨 Compliance Kill Switch       →  Real-time suspend/block + hash-chained audit log
🔗 Visual Trust Chain Graph     →  Spring-physics graph rendered in NitroStudio
```

### Primitives Exposed to Models

| Primitive | Count | Details |
|-----------|-------|---------|
| **Tools** | 5 | verify_mandate, score_transaction_risk, build_trust_graph, kill_switch_override, get_live_market_context |
| **Resources** | 4 | compliance-rules, fraud-patterns, audit-log, market-bfsi-snapshot |
| **Prompts** | 2 | compliance_explanation_report, incident_response_brief |

---

## System Architecture

### High-Level Component Map

```mermaid
graph TB
    subgraph CLIENT["MCP Client (NitroChat / Claude / GPT)"]
        A[AI Agent / Compliance Officer]
    end

    subgraph MCP["TrustMesh MCP Server — NitroStack"]
        direction TB

        subgraph TOOLS["Tools  ×5"]
            T1[verify_mandate]
            T2[score_transaction_risk]
            T3[build_trust_graph]
            T4[kill_switch_override]
            T5[get_live_market_context]
        end

        subgraph RESOURCES["Resources  ×4"]
            R1["compliance-rules://rbi-sebi"]
            R2["fraud-patterns://live"]
            R3["audit-log://transactions"]
            R4["market://bfsi-sector-snapshot"]
        end

        subgraph PROMPTS["Prompts  ×2"]
            P1[compliance_explanation_report]
            P2[incident_response_brief]
        end

        subgraph SERVICES["Service Layer  ×8"]
            S1[KeyStoreService]
            S2[CryptoService]
            S3[StateService]
            S4[RiskEngineService]
            S5[GraphBuilderService]
            S6[AuditLogService]
            S7[MarketDataService]
            S8[ExchangeRateService]
        end

        subgraph DATA["Persistence — src/data/"]
            D1[(seed-keypairs.json)]
            D2[(audit-log.json)]
            D3[(runtime-state.json)]
            D4[(rbi-sebi-rules.json)]
        end
    end

    subgraph EXT["External APIs"]
        E1[Yahoo Finance NSE]
        E2[open.er-api.com]
    end

    subgraph WIDGET["NitroStudio Widget Canvas"]
        W1[Trust Graph Widget]
        W2[Risk Dashboard Widget]
    end

    A -->|tool calls| TOOLS
    A -->|resource reads| RESOURCES
    A -->|prompt requests| PROMPTS
    TOOLS --> SERVICES
    RESOURCES --> SERVICES
    SERVICES --> DATA
    S7 -->|HTTPS| E1
    S8 -->|HTTPS| E2
    T3 -.->|"@Widget"| W1
    T2 -.->|data feed| W2
```

### Module Dependency Graph

```mermaid
graph LR
    AppModule --> TrustMeshModule

    subgraph PROVIDERS["providers"]
        KS[KeyStoreService]
        CS[CryptoService] --> KS
        SS[StateService]
        AL[AuditLogService]
        RE[RiskEngineService] --> SS
        GB[GraphBuilderService] --> SS
        GB --> CS
        MD[MarketDataService]
        FX[ExchangeRateService]
    end

    subgraph CONTROLLERS["controllers"]
        T1[VerifyMandateTool] --> CS & SS & AL
        T2[ScoreRiskTool] --> RE & AL
        T3[BuildTrustGraphTool] --> GB & AL
        T4[KillSwitchTool] --> SS & AL
        T5[MarketContextTool] --> MD & FX & AL
        R3[AuditLogResource] --> AL
        R4[MarketDataResource] --> MD
    end

    TrustMeshModule --- PROVIDERS
    TrustMeshModule --- CONTROLLERS
```

### Data Flow — Normal Verify & Clear

```mermaid
sequenceDiagram
    participant AG as AI Agent
    participant TM as TrustMesh MCP
    participant SS as StateService
    participant CS as CryptoService
    participant RE as RiskEngineService
    participant AL as AuditLogService

    AG->>TM: verify_mandate(payload, sig, keyId)
    TM->>SS: isSuspended("agent", keyId)?
    SS-->>TM: false ✅
    TM->>CS: verify(payload, sig, pubKeyPem)
    CS->>CS: canonicalize → crypto.verify()
    CS-->>TM: true ✅
    TM->>SS: storeMandate(mandate)
    TM->>AL: log("verify", keyId, valid=true)
    TM-->>AG: valid=true · mandateId="man_xxx"

    AG->>TM: score_transaction_risk(mandateId, ...)
    TM->>RE: scoreTransaction(input)
    RE->>SS: getVelocity1h(agentId) → 2
    RE->>RE: 4 rules evaluated → score=0
    RE->>SS: recordTransaction(tx)
    TM->>AL: log("score", agentId, score=0)
    TM-->>AG: riskScore=0 · recommendation="approve"

    AG->>TM: build_trust_graph("tx_xxx")
    TM-->>AG: all 4 edges status="verified" 🟢
```

### Data Flow — Kill Switch Triggered

```mermaid
sequenceDiagram
    participant CO as Compliance Officer
    participant TM as TrustMesh MCP
    participant SS as StateService
    participant AL as AuditLogService
    participant AG as AI Agent

    CO->>TM: kill_switch_override(agent, key-agent-shopping-1, suspend)
    TM->>AL: log("kill_switch", officerId, {...})
    AL->>AL: SHA-256 hash-chain entry appended
    AL-->>TM: auditLogEntryId="entry_abc"
    TM->>SS: applyKillSwitch(entry)
    SS->>SS: killSwitches.set("agent:key-agent-shopping-1")
    SS->>SS: persist → runtime-state.json
    TM-->>CO: confirmed=true · auditLogEntryId="entry_abc"

    Note over CO,AG: Agent now attempts new transaction

    AG->>TM: verify_mandate(payload, sig, "key-agent-shopping-1")
    TM->>SS: isSuspended("agent", "key-agent-shopping-1")?
    SS-->>TM: true 🔴
    TM->>AL: log("verify", keyId, status="blocked_by_kill_switch")
    TM-->>AG: valid=false · agentSuspended=true
```

---

## Component Deep-Dive

### KeyStoreService

Auto-generates 5 Ed25519 keypairs on first boot:

| Key ID | Entity | Role |
|--------|--------|------|
| `key-issuer-mastercard` | Mastercard Clearing | issuer |
| `key-issuer-visa` | Visa Trusted Agent | issuer |
| `key-agent-shopping-1` | ShopBuddy AI Agent | agent |
| `key-agent-shopping-2` | ProcureBot Agent | agent |
| `key-merchant-amazon` | Amazon Web Stores | merchant |

Public keys are stored in `seed-keypairs.json`. Private keys are stored in `dev-private-keys.json` (gitignored).

### CryptoService

- `canonicalize(payload)` — deterministically sorts JSON keys alphabetically before stringifying.
- `verify(payload, sig, keyId)` — looks up the key in the store, re-canonicalizes the payload, and performs an asymmetric cryptographic check. Changing a single character breaks verification.

### StateService

Persists real-time states to `runtime-state.json`:

- **Kill-switch registry:** Maps active overrides (`agent`, `mandate`, or `transaction`).
- **Transaction registry:** Velocity ledger used to check transaction rates.
- **Mandate registry:** Caches verified mandates for cross-check analysis.

### AuditLogService

Produces a sequentially chained SHA-256 hash ledger in `audit-log.json`:

```
entryHash = SHA-256(id + timestamp + action + actorId + details + previousEntryHash)
```

Any tampering breaks the chain. Served via `audit-log://transactions`.

### RiskEngineService

Evaluates transaction anomalies using rule-based metrics:

| Factor | Weight | Trigger |
|--------|--------|---------|
| **Signature Check Failed** | +100 | Crypto verification returns false (auto-block) |
| **Merchant Scope Mismatch** | +30 | Cart mandate merchant ≠ clearing merchant |
| **Geographic Mismatch** | +20 | Agent request region ≠ user home region |
| **Velocity Limit Exceeded** | +25 | Agent transaction count in last 1 hour > 5 |

### MarketDataService & ExchangeRateService

- **Market Data:** Connects to Yahoo Finance to fetch live stock statuses for major Indian banks (HDFC, ICICI, SBI). Computes overall sector sentiment (`bullish` / `bearish`). If market sentiment is bearish, risk thresholds tighten by 5 points.
- **Exchange Rates:** Calls `open.er-api.com` to fetch live currency conversion rates, converting USD/EUR transactions to INR before running limits evaluation.

---

## MCP Primitives Reference

### Tools (Actions)

#### `verify_mandate`

Cryptographically verifies an agent mandate signature.

```json
// Input
{
  "mandateType": "cart",
  "payload": { "merchant": "Amazon Web Stores", "amount": 250, "currency": "INR" },
  "signature": "<base64-signature>",
  "signerPublicKeyId": "key-agent-shopping-1"
}

// Output (Success)
{ "valid": true, "signatureVerified": true, "mandateId": "man_abc", "agentSuspended": false }
```

#### `score_transaction_risk`

Computes rule-weighted risk assessment.

```json
// Input
{
  "mandateId": "man_abc", "amount": 250, "merchantCategory": "Amazon Web Stores",
  "agentId": "key-agent-shopping-1", "requestGeo": "IN-TN", "userHomeGeo": "IN-TN"
}

// Output
{
  "riskScore": 0,
  "recommendation": "approve",
  "explanation": "Transaction exhibits clean parameters and normal agent velocity."
}
```

#### `build_trust_graph`

Returns the full chain graph. Emits to the `trust-graph` widget.

```json
// Input: { "transactionId": "tx_abc123" }
```

#### `kill_switch_override`

Enforces emergency compliance overrides.

```json
// Input
{
  "targetType": "agent", "targetId": "key-agent-shopping-1",
  "action": "suspend", "reason": "Suspected API compromise", "actorId": "officer-01"
}
```

#### `get_live_market_context`

Queries external APIs for live stock indices and currency conversions.

```json
// Input: { "transactionCurrency": "USD", "transactionAmount": 50 }
```

### Resources (Context Data)

- `compliance-rules://rbi-sebi` — RBI MRM guidelines.
- `fraud-patterns://live` — List of active threat indicators and weights.
- `audit-log://transactions` — Chained compliance ledger.
- `market://bfsi-sector-snapshot` — Live stock lists and calculated market indices.

### Prompts (Templates)

- `compliance_explanation_report` — Drafts regulatory audit brief.
- `incident_response_brief` — Drafts official kill-switch escalation reports.

---

## Live Demo

🚀 **Live MCP endpoint:** https://dinktrustmain-6a59-error108-amrita-university-amritapuri-campus.app.nitrocloud.ai

Point your MCP client at the endpoint above to try it instantly. Prefer a hosted setup? Deploy your own in minutes on [Nitrostack](https://nitrostack.ai).

---

## Getting Started

### Prerequisites

- Node.js 18+ (or your project runtime)
- An MCP-compatible client (Claude Desktop, Cursor, etc.)

### Installation

```bash
git clone https://github.com/your-username/your-mcp-project.git
cd trust-dink-the-compliance-firewall-for-agentic-payments
npm install
```

### Configuration

Copy the example environment file and add your own values:

```bash
cp .env.example .env
```

### Run

```bash
npm run start
```

---

## Connect to an MCP Client

Add this server to your MCP client configuration. A typical entry looks like:

```json
{
  "mcpServers": {
    "trust-dink-the-compliance-firewall-for-agentic-payments": {
      "url": "https://dinktrustmain-6a59-error108-amrita-university-amritapuri-campus.app.nitrocloud.ai"
    }
  }
}
```

Restart your client and the tools from this MCP server will be available to your AI assistant.

---

## Running the Demo Scenarios

### Step 1 — Install dependencies

```bash
npm install
```

### Step 2 — Run Key Setup & Seeding

```bash
npm run setup
```

This generates public/private Ed25519 keys and compiles the cryptographically pre-signed mandates inside `src/data/seed-mandates.json`.

### Step 3 — Run Development Server

```bash
npm run dev
```

The server will boot locally using the **stdio transport** layer. Link it inside your **NitroStack Studio** or **Desktop Client** to test the tools.

### Step 4 — Run Demo Scenarios

**Scenario A: Valid Transaction Clearing**

1. In NitroStudio, call `verify_mandate` using the `mandate-cart-amazon` payload from `seed-mandates.json`.
2. Call `score_transaction_risk` using the returned mandate ID.
3. Call `build_trust_graph` → Nodes and links render in solid green.

**Scenario B: Tampered Mandate Block**

1. Call `verify_mandate` using the `mandate-cart-tampered` payload.
2. Cryptographic signature check will fail (`valid: false`).
3. Call `score_transaction_risk` with `signatureInvalid: true` → Score flags as `100/100` (Block).
4. Call `build_trust_graph` → The Agent-to-Merchant link pulses as a dashed crimson line in the widget.

**Scenario C: Kill Switch Enactment**

1. Call `kill_switch_override` targeting `key-agent-shopping-1` with action `suspend`.
2. Re-run Scenario A → The transaction is blocked instantly (`agentSuspended: true`).

**Scenario D: Cross-Currency Market Context**

1. Call `get_live_market_context` with `USD` currency and amount `50` to pull live FX conversion and macro BFSI sector indicators.

---



## RBI Compliance Mapping

| Section | Requirement | TrustMesh Implementation | Source Code |
|---|---|---|---|
| **§4.2(a)** | Real-time operational kill switches | `kill_switch_override` suspends target instantly | [kill-switch.tool.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/tools/kill-switch.tool.ts) |
| **§5.1** | Non-black-box explainable AI (XAI) | Explicit rule weight scores (+100, +30, +25) | [risk-engine.service.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/services/risk-engine.service.ts) |
| **§4.5** | High-risk manual escalation queues | Score 50–74 routed to manual `review` state | [risk-engine.service.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/services/risk-engine.service.ts) |
| **§6.3** | Immutable audit logging | Sequentially hashed append-only SHA-256 log | [audit-log.service.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/services/audit-log.service.ts) |

---

## Deploy Your Own MCP App

Want to build and ship an MCP server like this one? **[Nitrostack](https://nitrostack.ai)** lets you create, deploy, and host MCP apps in minutes — no infrastructure to manage.

👉 **Start building:** [https://nitrostack.ai](https://nitrostack.ai)

---

## Explore More MCP Apps

- 🌙 Discover and share MCP projects with the community on [r/mcptothemoon](https://www.reddit.com/r/mcptothemoon/)
- 🧰 Browse a growing catalog of MCP apps on [Nitrostack](https://nitrostack.ai/apps)

---

## FAQ

### What is an MCP server?

An MCP server implements the Model Context Protocol to expose tools, resources, and prompts that AI assistants can call. It lets an AI model take real actions and access live data.

### What does Trust.dink — The Compliance Firewall for Agentic Payments do?

Trust.dink is an MCP server that acts as a real-time compliance firewall for autonomous AI payment agents. It cryptographically verifies agent payment mandates, scores transaction risk with explainable rules enriched by live NSE market data, visualises the mandate chain as an interactive trust graph widget, and enforces an RBI MRM 2026-compliant human-in-the-loop kill switch.

### Which AI clients does this work with?

Any MCP-compatible client, including Claude Desktop and Cursor. New clients are adding MCP support regularly.

### How do I deploy my own MCP app?

Use [Nitrostack](https://nitrostack.ai) to build, deploy, and host MCP apps without managing infrastructure.

---

## Keywords

`BFSI & FinTech` · `Trust.dink — The Compliance Firewall for Agentic Payments` · `TrustMesh` · `MCP` · `Model Context Protocol` · `MCP server` · `MCP app` · `AI tools` · `AI agents` · `LLM tools` · `Claude MCP` · `Nitrostack` · `deploy MCP server` · `build MCP app` · `Ed25519 signature verification` · `agentic commerce` · `AI payment agents` · `Google AP2` · `Mastercard Agent Pay` · `Visa Trusted Agent Protocol` · `RBI Model Risk Management Guidelines 2026` · `kill switch` · `immutable audit log` · `SHA-256 hash chain` · `explainable risk scoring` · `trust graph`

---

## License

MIT © 2026

---

Built with ❤️ using the Model Context Protocol on [Nitrostack](https://nitrostack.ai). Share your MCP app on [r/mcptothemoon](https://www.reddit.com/r/mcptothemoon/).
