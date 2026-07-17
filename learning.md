# TrustMesh — Educational Guide & Reference Manual
**A Comprehensive Learning Resource for Agentic Payment Trust & Compliance Firewalls**

Welcome to the **TrustMesh** complete reference and educational manual. This document is designed to walk you through the ecosystem context, core architectural components, cryptographic implementation details, and regulatory mappings of the TrustMesh platform.

---

## 1. Executive Summary & Ecosystem Context

### 1.1 The Rise of Agentic Commerce
The year 2026 represents a paradigm shift in financial technology. Major technology vendors and card networks are deploying agentic commerce protocols:
*   **Google AP2** (Agent Protocol 2)
*   **Mastercard Agent Pay**
*   **Visa Trusted Agent Protocol**

Under these standards, **AI shopping and procurement agents execute transactions autonomously**. Rather than prompting the human user to manually approve and sign every checkout cart, the user signs a high-level **intent mandate** (e.g., *"Spend up to ₹500 at Amazon for books this week"*), and the AI agent signs and clears individual payment payloads on behalf of the user.

### 1.2 The Security and Fraud Threat
Because AI agents operate independently from the human user during transaction settlement, they present a novel attack surface:
1.  **Post-Signing Cart Modification (Tampering):** A compromised merchant or man-in-the-middle attacker intercepts the payload after the agent signs it, boosting the transaction amount from ₹250 to ₹25,000.
2.  **Merchant Scope Breach:** An agent authorized to pay a utility bill (e.g., BESCOM) is hijacked to purchase luxury items at an unauthorized merchant.
3.  **Velocity Injection:** A corrupted agent goes into a loop or gets exploited to run dozens of burst checkouts in a few minutes, draining user funds.
4.  **Geographical Anomaly:** The agent issues transaction clearance from a foreign server IP while the user's home state remains domestic.

### 1.3 The Regulatory Response: RBI MRM 2026
The **Reserve Bank of India (RBI)** has published draft regulatory guidelines on **Model Risk Management (MRM)** for automated clearing systems (public feedback closing **July 24, 2026**). It mandates that financial institutions deploying automated AI decision engines enforce:
*   **Real-time Kill Switches (§4.2a):** Human compliance officers must have tools to instantly freeze clearing operations.
*   **Explainable Heuristics (§5.1):** AI risk logic must not be a "black box" deep learning model. Decisions must be transparent, audit-ready, and rule-weighted.
*   **Human-in-the-Loop Routing (§4.5):** Moderate-to-high risk clearings must be routed to human queues rather than settled autonomously.
*   **Tamper-Evident Audits (§6.3):** Every automated decision and override must be logged in an immutable, serialized ledger.

**TrustMesh is a Model Context Protocol (MCP) server built on the NitroStack framework that implements a complete compliance firewall resolving these challenges in real time.**

---

## 2. Directory Structure & Source Code Registry

The project is structured with a TypeScript-based backend MCP server (leveraging NitroStack dependency injection) and a Next.js frontend widget app.

```
trustmesh/
├── docs/                             # Documentation and judging files
│   ├── judging-audit.md              # Hackathon compliance checklist
│   └── submission-writeup.md         # Submission pitch and details
├── scripts/                          # Bootstrapping and demo seeding scripts
│   ├── generate-keypairs.ts          # Generates public/private Ed25519 keys
│   └── seed-demo.ts                  # Creates pre-signed valid and tampered mandates
├── src/
│   ├── app.module.ts                 # NitroStack App entry module registration
│   ├── index.ts                      # Main entrypoint initializing the stdio transport
│   ├── types/
│   │   └── index.ts                  # Shared TypeScript types and interface definitions
│   ├── data/                         # Local database representation (JSON stores)
│   │   ├── rbi-sebi-rules.json       # RBI compliance requirements database
│   │   ├── seed-keypairs.json        # Public key registry (Persisted)
│   │   └── runtime-state.json        # Transactions, kill switches, and mandates
│   ├── widgets/                      # Next.js UI frontend widgets (NitroStudio Canvas)
│   │   ├── app/
│   │   │   ├── layout.tsx            # Root widget layout
│   │   │   ├── page.tsx              # Widget home/index page
│   │   │   ├── trust-graph/
│   │   │   │   └── page.tsx          # Spring-physics mandate trust graph widget
│   │   │   └── risk-dashboard/
│   │   │       └── page.tsx          # Real-time risk factor analysis widget
│   │   ├── tsconfig.json             # Next.js TypeScript config
│   │   └── package.json              # Widget dependencies (D3, React, etc.)
│   └── modules/
│       └── trustmesh/
│           ├── trustmesh.module.ts   # Core Module declaring all Tools, Resources & Prompts
│           ├── prompts/
│           │   ├── compliance-report.prompt.ts   # Compliance Report prompt template
│           │   └── incident-brief.prompt.ts      # Incident Response Brief prompt template
│           ├── resources/
│           │   ├── audit-log.resource.ts         # audit-log://transactions resource
│           │   ├── compliance-rules.resource.ts  # compliance-rules://rbi-sebi resource
│           │   ├── fraud-patterns.resource.ts    # fraud-patterns://live resource
│           │   └── market-data.resource.ts       # market://bfsi-sector-snapshot resource
│           ├── services/
│           │   ├── audit-log.service.ts          # SHA-256 hash-chaining audit logger
│           │   ├── crypto.service.ts             # Deterministic canonicalizer and Ed25519 verify
│           │   ├── exchange-rate.service.ts      # currency exchange client (open.er-api.com)
│           │   ├── graph-builder.service.ts      # Graph model mapping for SVG visualization
│           │   ├── key-store.service.ts          # Keys directory seeding & registry
│           │   ├── market-data.service.ts        # Yahoo Finance NSE ticker client
│           │   ├── risk-engine.service.ts        # Explainable heuristic risk scoring
│           │   └── state.service.ts              # Runtime JSON-based state database manager
│           └── tools/
│               ├── verify-mandate.tool.ts        # verify_mandate tool implementation
│               ├── score-risk.tool.ts            # score_transaction_risk tool implementation
│               ├── build-trust-graph.tool.ts     # build_trust_graph tool implementation
│               ├── kill-switch.tool.ts           # kill_switch_override tool implementation
│               └── market-context.tool.ts        # get_live_market_context tool implementation
```

---

## 3. High-Level Architecture & Dependency Flow

TrustMesh is designed around clean **Dependency Injection (DI)** patterns. The core [TrustMeshModule](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/trustmesh.module.ts) coordinates all providers and controllers.

```mermaid
graph TD
    subgraph CLIENT["MCP Client (NitroChat / Claude Desktop / NitroStudio)"]
        A[AI Agent / Compliance Officer]
    end

    subgraph CONTROLLERS["Controllers (Tools, Resources, Prompts)"]
        direction TB
        T1[verify_mandate tool]
        T2[score_transaction_risk tool]
        T3[build_trust_graph tool]
        T4[kill_switch_override tool]
        T5[get_live_market_context tool]
        R1[audit-log resource]
        R2[compliance-rules resource]
        R3[fraud-patterns resource]
        R4[market-data resource]
    end

    subgraph PROVIDERS["Internal Service Layer"]
        direction TB
        KS[KeyStoreService]
        CS[CryptoService]
        SS[StateService]
        RE[RiskEngineService]
        AL[AuditLogService]
        GB[GraphBuilderService]
        MD[MarketDataService]
        FX[ExchangeRateService]
    end

    subgraph DATA["JSON Databases"]
        D1[(seed-keypairs.json)]
        D2[(runtime-state.json)]
        D3[(audit-log.json)]
        D4[(rbi-sebi-rules.json)]
    end

    A -->|Invokes| CONTROLLERS
    T1 -->|Uses| CS & SS & AL
    T2 -->|Uses| RE & AL
    T3 -->|Uses| GB & AL
    T4 -->|Uses| SS & AL
    T5 -->|Uses| MD & FX & AL
    R1 -->|Reads| AL
    R2 -->|Reads| D4
    R4 -->|Reads| MD

    CS -->|Reads Keys| KS
    KS -->|Persists| D1
    SS -->|Persists| D2
    AL -->|Chains Logs| D3
    RE -->|Tracks Velocity| SS
    GB -->|Tracks State| SS
    MD -->|Queries| YahooFinance[Yahoo Finance NSE]
    FX -->|Queries| ER_API[open.er-api.com]
```

---

## 4. Deep-Dive: Service Layer Implementation

### 4.1 KeyStoreService
*   **Source File:** [key-store.service.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/services/key-store.service.ts)
*   **Role:** Manages the asymmetric keypairs used across the clearing ecosystem.
*   **Details:** On the first server boot or setup execution, it automatically generates 5 unique Ed25519 keypairs representing the key stakeholders:
    1.  `key-issuer-mastercard` (Mastercard Clearing Gateway)
    2.  `key-issuer-visa` (Visa Clearing Network)
    3.  `key-agent-shopping-1` (ShopBuddy consumer AI agent)
    4.  `key-agent-shopping-2` (ProcureBot enterprise procurement agent)
    5.  `key-merchant-amazon` (Amazon Web Stores Checkout platform)
*   The public keys are written to `seed-keypairs.json`. The private keys are output to `dev-private-keys.json` (which is gitignored in production) to allow local signing of testing scripts.

### 4.2 CryptoService
*   **Source File:** [crypto.service.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/services/crypto.service.ts)
*   **Role:** Performs cryptographic assertions.
*   **Details:**
    *   **Deterministic Canonicalization:** Normal JSON serialization is order-sensitive. If an object is signed as `{"a":1,"b":2}` and verified as `{"b":2,"a":1}`, signature verification fails. `CryptoService.canonicalize` recursively sorts all keys alphabetically before converting the object to a string.
    *   **Native Verification:** It wraps Node.js's native `crypto.verify(null, Buffer, publicKey, signature)` to execute standard, non-mocked Ed25519 public-key signature validations.

### 4.3 StateService
*   **Source File:** [state.service.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/services/state.service.ts)
*   **Role:** Runtime operational registry database.
*   **Details:** Manages the mapping of state values to `runtime-state.json`. It tracks:
    *   **Kill Switch Registry:** Maps active block overrides (`agent`, `mandate`, or `transaction`).
    *   **Transaction Registry:** Chronological ledger of all cleared transactions.
    *   **Velocity Ledger:** Checks transaction rates dynamically within the last hour.
    *   **Mandate Cache:** Temporarily holds verified mandates to verify parameters during subsequent risk engine checks.

### 4.4 AuditLogService
*   **Source File:** [audit-log.service.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/services/audit-log.service.ts)
*   **Role:** Produces a tamper-evident compliance history ledger.
*   **Details:** To align with RBI MRM §6.3, it implements a blockchain-style sequentially chained SHA-256 ledger:
    $$\text{entryHash} = \text{SHA256}(\text{id} + \text{timestamp} + \text{action} + \text{actorId} + \text{details} + \text{previousEntryHash})$$
    If any historic log entry is modified in `audit-log.json`, the cryptographic hash chain breaks, immediately exposing the tampering to compliance auditors.

### 4.5 RiskEngineService
*   **Source File:** [risk-engine.service.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/services/risk-engine.service.ts)
*   **Role:** Explainable AI (XAI) transaction risk scoring.
*   **Details:** Evaluates the transaction against a set of four rules, computing a composite score capped at 100:
    
    | Evaluated Factor | Weight | Trigger Logic |
    | :--- | :--- | :--- |
    | **Signature Check Failed** | +100 | Mandate cryptographic signature fails verification. |
    | **Merchant Scope Mismatch** | +30 | Target transacting merchant differs from the cart mandate merchant scope. |
    | **Geographic Mismatch** | +20 | Agent request region is different from the user's home state. |
    | **Velocity Limit Exceeded** | +25 | Agent transaction count within the last 1 hour exceeds 5. |

    *   **Recommendation Mapping:**
        *   `Score < 50`: **Approve** (Clears instantly).
        *   `Score 50 – 74`: **Review** (Routes to human compliance officer queue).
        *   `Score >= 75` or `Invalid Signature`: **Block** (Hard stop).

### 4.6 MarketDataService & ExchangeRateService
*   **Source Files:** [market-data.service.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/services/market-data.service.ts) and [exchange-rate.service.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/services/exchange-rate.service.ts)
*   **Role:** Enrichment from live external macroeconomic channels.
*   **Details:**
    *   **Yahoo Finance Integration:** `MarketDataService` fetches live quotes from the Yahoo Finance API for the leading Indian BFSI tickers: `HDFCBANK.NS`, `ICICIBANK.NS`, `KOTAKBANK.NS`, `AXISBANK.NS`, and `SBIN.NS`. It averages the daily change to determine the sector sentiment (`bullish`, `bearish`, or `neutral`).
    *   **Dynamic Risk Tightening:** If the Indian banking market is **bearish**, the risk engine tightens controls by applying a **+5 risk penalty modifier**, lowering the threshold for routing transactions to human review.
    *   **Live FX Conversions:** `ExchangeRateService` queries `open.er-api.com` for current exchange rates. If a transaction is submitted in foreign currencies (e.g., USD or EUR), it is dynamically converted to INR before velocity and limit checks run.
    *   *Resilience:* Both services use try/catch blocks with cached static fallbacks, ensuring the server never crashes if the system is offline or endpoints rate-limit requests.

---

## 5. MCP Controllers: Tools, Resources, and Prompts

### 5.1 Tools (Actions)
Tools represent the actionable operations that an LLM client or compliance interface can invoke.

#### 1. `verify_mandate`
*   **Source File:** [verify-mandate.tool.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/tools/verify-mandate.tool.ts)
*   **Arguments:**
    *   `mandateType`: `'intent' | 'cart' | 'payment'`
    *   `payload`: JSON object (merchant, amount, currency, items, etc.)
    *   `signature`: Base64-encoded string
    *   `signerPublicKeyId`: ID of public key in store
*   **Logic:**
    1.  Checks if the signer key is suspended via the kill switch. If yes, blocks instantly.
    2.  Verifies the Ed25519 signature of the payload.
    3.  Runs basic structural checks (presence of merchant, positive amount).
    4.  Caches the mandate metadata in the state registry and commits verification details to the hash-chained audit log.

#### 2. `score_transaction_risk`
*   **Source File:** [score-risk.tool.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/tools/score-risk.tool.ts)
*   **Arguments:**
    *   `mandateId`: Target mandate ID
    *   `amount`: Transaction amount
    *   `merchantCategory`: Merchant identity
    *   `agentId`: Key ID of the transacting agent
    *   `requestGeo`: Geographical state code of request (e.g., `'IN-KA'`)
    *   `userHomeGeo`: Geographical home state code of user (e.g., `'IN-TN'`)
*   **Logic:** Invokes `RiskEngineService` to evaluate rules, log the transaction to the state ledger for velocity tracking, and return the decision payload.

#### 3. `build_trust_graph`
*   **Source File:** [build-trust-graph.tool.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/tools/build-trust-graph.tool.ts)
*   **Arguments:** `transactionId`
*   **Logic:** Interrogates state to assemble nodes and edges modeling the trust chain. If an agent is suspended or a mandate is flagged as tampered, it updates the visual state edges (`verified`, `tampered`, `suspended`, `unverified`) rendered by widgets.

#### 4. `kill_switch_override`
*   **Source File:** [kill-switch.tool.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/tools/kill-switch.tool.ts)
*   **Arguments:**
    *   `targetType`: `'agent' | 'mandate' | 'transaction'`
    *   `targetId`: Identifier of target entity
    *   `action`: `'suspend' | 'resume' | 'block'`
    *   `reason`: String justification for audit logs
    *   `actorId`: Officer ID initiating override
*   **Logic:** Immediately logs the override to the immutable audit trail and registers the frozen entity in state to block subsequent validation calls.

#### 5. `get_live_market_context`
*   **Source File:** [market-context.tool.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/tools/market-context.tool.ts)
*   **Arguments:**
    *   `transactionCurrency` (default: `'INR'`)
    *   `transactionAmount` (optional)
    *   `enrichRiskAssessment` (default: `true`)
*   **Logic:** Pulls Yahoo Finance stock changes and exchange rates, computes conversion estimates, and determines the banking sector risk premium.

---

### 5.2 Resources (Data Streams)
Resources expose structured static or dynamic system data to the LLM agent context.

1.  **`compliance-rules://rbi-sebi`**
    *   *Handler:* [compliance-rules.resource.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/resources/compliance-rules.resource.ts)
    *   *Content:* Exposes [rbi-sebi-rules.json](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/data/rbi-sebi-rules.json). Gives the AI model access to the text of the draft regulatory policies to generate compliant reports.
2.  **`fraud-patterns://live`**
    *   *Handler:* [fraud-patterns.resource.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/resources/fraud-patterns.resource.ts)
    *   *Content:* Lists active threat indicators and risk weights representing known attack paths.
3.  **`audit-log://transactions`**
    *   *Handler:* [audit-log.resource.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/resources/audit-log.resource.ts)
    *   *Content:* Serves the entire cryptographically hash-chained log from `audit-log.json`.
4.  **`market://bfsi-sector-snapshot`**
    *   *Handler:* [market-data.resource.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/resources/market-data.resource.ts)
    *   *Content:* Exposes live stock changes, volumes, and sector averages calculated from Yahoo Finance.

---

### 5.3 Prompts (Templates)
Prompts act as pre-configured instructions and formatting guides, assisting models in generating structured compliance assessments.

1.  **`compliance_explanation_report`**
    *   *Handler:* [compliance-report.prompt.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/prompts/compliance-report.prompt.ts)
    *   *Purpose:* Standardizes audit summaries for compliance inspectors, compiling transaction scopes, risk scoring breakdowns, and trust statuses.
2.  **`incident_response_brief`**
    *   *Handler:* [incident-brief.prompt.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/prompts/incident-brief.prompt.ts)
    *   *Purpose:* Drafts formal escalation notifications when a kill switch override is triggered, linking the event to its specific regulatory justification (§4.2a) and detailing post-override operations.

---

## 6. Next.js Frontend Widgets

TrustMesh packages interactive, visual frontends rendered inside the NitroStudio canvas. They reside in the `/src/widgets` workspace directory.

### 6.1 Trust Graph Widget
*   **Source File:** [app/trust-graph/page.tsx](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/widgets/app/trust-graph/page.tsx)
*   **Design:** A lightweight, browser-native spring-physics layout simulating node repulsion and edge tension.
*   **Visual Indicators:**
    *   **Green Solid Line:** A cryptographically verified mandate link.
    *   **Orange Solid Line:** A suspended agent/mandate link resulting from a kill switch.
    *   **Dashed Crimson Line:** A tampered mandate link (e.g., cryptographic verification failed).
    *   **Grey Line:** Unverified clearing stages pending verification.

### 6.2 Risk Dashboard Widget
*   **Source File:** [app/risk-dashboard/page.tsx](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/widgets/app/risk-dashboard/page.tsx)
*   **Design:** Real-time compliance monitoring interface showing:
    *   Overall risk score gauge (Green $\rightarrow$ Yellow $\rightarrow$ Red).
    *   A table indicating the status of the four checked risk rules.
    *   Heuristic logs showing transaction velocities.

---

## 7. Step-by-Step System Workflows (Sequence Diagrams)

### 7.1 Normal Transaction Flow (Verify and Score)
Shows how a clean checkout mandate is verified cryptographically, checked against risk rules, recorded in state, and registered in the hash-chained audit log.

```mermaid
sequenceDiagram
    participant AG as AI Agent
    participant TM as TrustMesh MCP
    participant SS as StateService
    participant CS as CryptoService
    participant RE as RiskEngineService
    participant AL as AuditLogService

    AG->>TM: verify_mandate(payload, signature, keyId)
    TM->>SS: isSuspended("agent", keyId)?
    SS-->>TM: false (Agent active)
    TM->>CS: verify(payload, signature, publicKeyPem)
    CS->>CS: Canonicalize payload & run crypto.verify()
    CS-->>TM: true (Signature verified)
    TM->>SS: storeMandate(mandateDetails)
    TM->>AL: log("verify", keyId, { valid: true })
    AL->>AL: Append to SHA-256 hash chain
    TM-->>AG: valid: true, mandateId: "man_abc"

    AG->>TM: score_transaction_risk(mandateId, amount, merchant, agentId, geo...)
    TM->>RE: scoreTransaction(inputs)
    RE->>SS: getVelocity1h(agentId)
    SS-->>RE: 2 transactions (Within threshold)
    RE->>RE: Evaluate 4 risk factors (Merchant matches, Geo matches, Velocity ok)
    RE->>SS: recordTransaction(txDetails)
    TM->>AL: log("score", agentId, { riskScore: 0, recommendation: "approve" })
    TM-->>AG: riskScore: 0, recommendation: "approve", explanation: "Clean parameters..."
```

---

### 7.2 Detection of Tampered Mandate Payload
Illustrates the flow when a malicious actor alters a mandate payload post-signing.

```mermaid
sequenceDiagram
    participant AG as AI Agent (Compromised)
    participant TM as TrustMesh MCP
    participant CS as CryptoService
    participant RE as RiskEngineService
    participant AL as AuditLogService

    Note over AG,TM: Agent signs ₹250 purchase, but alters amount to ₹25000 post-signing
    AG->>TM: verify_mandate(payload {amount: 25000}, signature, keyId)
    TM->>CS: verify(payload {amount: 25000}, signature, publicKeyPem)
    CS->>CS: Canonicalize & verify (Signature was generated for ₹250)
    CS-->>TM: false (Signature invalid)
    TM->>AL: log("verify", keyId, { signatureVerified: false })
    TM-->>AG: valid: false, signatureVerified: false, mandateId: "man_tamper"

    Note over AG,TM: If agent attempts to proceed to risk scoring
    AG->>TM: score_transaction_risk(mandateId: "man_tamper", amount: 25000, signatureInvalid: true, ...)
    TM->>RE: scoreTransaction(...)
    RE->>RE: Rule 1: Signature Check Failed (Triggered: +100 risk)
    RE-->>TM: riskScore: 100, recommendation: "block"
    TM->>AL: log("score", agentId, { riskScore: 100, recommendation: "block" })
    TM-->>AG: riskScore: 100, recommendation: "block", explanation: "Mandate signature invalid"
```

---

### 7.3 Human-in-the-Loop Emergency Kill Switch
Demonstrates a compliance officer triggering the kill switch to instantly freeze a suspected agent.

```mermaid
sequenceDiagram
    participant CO as Compliance Officer
    participant TM as TrustMesh MCP
    participant AL as AuditLogService
    participant SS as StateService
    participant AG as AI Agent

    CO->>TM: kill_switch_override(agent, "key-agent-shopping-1", suspend, reason, actorId)
    TM->>AL: log("kill_switch", actorId, { action: "suspend", target: "agent:key-agent-shopping-1" })
    AL->>AL: Append override entry to SHA-256 hash chain
    AL-->>TM: auditLogEntryId: "entry_hash_123"
    TM->>SS: applyKillSwitch(overrideEntry)
    SS->>SS: Write "agent:key-agent-shopping-1" to freeze registry
    SS->>SS: Persist to runtime-state.json
    TM-->>CO: confirmed: true, auditLogEntryId: "entry_hash_123"

    Note over AG,TM: Suspended Agent attempts a subsequent transaction
    AG->>TM: verify_mandate(payload, signature, "key-agent-shopping-1")
    TM->>SS: isSuspended("agent", "key-agent-shopping-1")?
    SS-->>TM: true (Target frozen)
    TM->>AL: log("verify", "key-agent-shopping-1", { status: "blocked_by_kill_switch" })
    TM-->>AG: valid: false, signatureVerified: false, agentSuspended: true
```

---

## 8. RBI Compliance Matrix

To align with the Reserve Bank of India's draft Model Risk Management (MRM) Guidelines (effective July 2026), the code maps requirements directly:

| RBI MRM Requirement | Regulation Target | TrustMesh Code Mapping | Source File Links |
| :--- | :--- | :--- | :--- |
| **Real-time Kill Switches** | **§4.2(a)** | The `kill_switch_override` tool registers blocks in `StateService`. `VerifyMandateTool` checks this registry *first* before running any logic, blocking operations immediately. | [kill-switch.tool.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/tools/kill-switch.tool.ts)<br>[state.service.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/services/state.service.ts) |
| **Explainable AI (No Black Box)** | **§5.1** | `RiskEngineService` uses transparent rule scoring (+100 signature failure, +30 merchant mismatch, +25 velocity breach, +20 geography mismatch) instead of opaque neural models. | [risk-engine.service.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/services/risk-engine.service.ts) |
| **Human-in-the-Loop Reviews** | **§4.5** | Transactions with risk scores between 50 and 74 are marked with the `'review'` recommendation, routing them to human operator dashboards. | [risk-engine.service.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/services/risk-engine.service.ts) |
| **Immutable Audit Trails** | **§6.3** | `AuditLogService` uses SHA-256 hash chaining to link every verification, risk score, and human override action sequentially. | [audit-log.service.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/src/modules/trustmesh/services/audit-log.service.ts) |

---

## 9. Bootstrapping & Setup Instructions

To get TrustMesh running in your development environment:

### Step 1: Install Dependencies
Install all package configurations, core modules, and Next.js widget libraries:
```bash
npm install
```

### Step 2: Bootstrap Cryptographic Keys & Seed Mandates
Execute the automated setup script. This script:
1.  Calls [generate-keypairs.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/scripts/generate-keypairs.ts) to populate `src/data/seed-keypairs.json` and generate `src/data/dev-private-keys.json`.
2.  Calls [seed-demo.ts](file:///c:/Users/Akash%20A/OneDrive/Desktop/trustmesh/scripts/seed-demo.ts) to sign test payloads, generating `src/data/seed-mandates.json` which contains ready-to-test JSON payloads for demo runs.
```bash
npm run setup
```

### Step 3: Run the Local Development Server
Boot the server locally. By default, it will launch the NitroStack daemon using standard input/output (stdio) transport rails:
```bash
npm run dev
```

### Step 4: Run Type-Checking and Linters
Ensure TypeScript compliance and rule cleanliness:
```bash
npm run type-check
npm run lint
```

---

## 10. Walkthrough of Hackathon Demo Scenarios

Four specific test cases have been pre-seeded to demonstrate the compliance features of the firewall.

### Scenario A: Valid Mandate Clearing (Standard Path)
*   **Goal:** Demonstrate a successful autonomous purchase.
*   **Inputs:** Copy the valid mandate payload from `src/data/seed-mandates.json` where `id === "mandate-cart-amazon"`.
*   **Steps:**
    1.  Call `verify_mandate` with the cart payload, base64 signature, and `key-agent-shopping-1`.
        *   *Result:* Returns `valid: true`, caching `mandate-cart-amazon`.
    2.  Call `score_transaction_risk` targeting `mandate-cart-amazon` with amount `250`, merchant category `"Amazon Web Stores"`, and matching regions (`requestGeo: "IN-TN"`, `userHomeGeo: "IN-TN"`).
        *   *Result:* Returns `riskScore: 0`, recommendation: `"approve"`.
    3.  Call `build_trust_graph` for the transaction.
        *   *Result:* All 4 connecting graph links return with status `"verified"` (rendering as emerald in the widget).

### Scenario B: Post-Signing Payload Tampering (Security Block)
*   **Goal:** Prove that post-signing alterations are caught cryptographically.
*   **Inputs:** Use the pre-seeded `mandate-cart-tampered` payload from `src/data/seed-mandates.json`.
*   **Description:** The payload has an altered amount (₹25,000 instead of the original ₹250) but keeps the original agent signature.
*   **Steps:**
    1.  Call `verify_mandate` with the tampered cart payload.
        *   *Result:* Cryptographic signature check fails. Returns `valid: false`, `signatureVerified: false`.
    2.  Call `score_transaction_risk` targeting the mandate with the `signatureInvalid: true` override.
        *   *Result:* Risk score immediately outputs `100`, recommendation: `"block"`.
    3.  Inspect `build_trust_graph`.
        *   *Result:* The node link connecting `ShopBuddy Agent` and `Amazon Web Stores` displays status `"tampered"`, triggering a pulsing crimson outline in the visualizer.

### Scenario C: Emergency Compliance Kill Switch (Regulatory Override)
*   **Goal:** Demonstrate compliance officer override capabilities (§4.2a).
*   **Steps:**
    1.  Call `kill_switch_override` targeting agent `key-agent-shopping-1` with action `"suspend"`.
        *   *Result:* State updates to freeze the agent key, and the action logs to the SHA-256 chained audit file.
    2.  Attempt to run **Scenario A** again by calling `verify_mandate` with agent `key-agent-shopping-1`.
        *   *Result:* The check aborts immediately before checking signatures. Returns `valid: false`, `agentSuspended: true`.
    3.  Read resource `audit-log://transactions` to inspect the logged event.

### Scenario D: Market-Enriched Risk Normalization (Enrichment)
*   **Goal:** Show currency normalization and risk tightening using live external feeds.
*   **Steps:**
    1.  Call `get_live_market_context` setting currency to `"USD"` and amount to `50`.
        *   *Result:* Fetches the current INR conversion rate from open.er-api.com, converting USD 50 to its INR equivalent (approx. ₹4,175) for evaluation.
    2.  Check the return values. It returns live banking ticker prices (HDFC, ICICI, SBI) fetched from Yahoo Finance.
    3.  If the average BFSI stock price trend is down (bearish sentiment), it returns `riskModifier: 5`. The caller passes this modifier to adjust risk thresholds dynamically.
