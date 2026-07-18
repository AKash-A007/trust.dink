# Dink.Trust (TrustMesh) — Video Showcase Strategy & Script

> **Amrita University MCP Hackathon 2026 — BFSI & FinTech Track Submission**
> **Goal:** Create a 2-3 minute presentation video showcasing the integration of the TrustMesh MCP server with **Claude Desktop** and the **NitroStack Widget Canvas** to win first prize.

---

## 1. The Strategy for 100% First Prize

To achieve first prize, the showcase video must not just show raw JSON tool calls. It needs to tell a compelling story centered around **trust, security, and regulation in the future of autonomous commerce**.

### 💡 Core Pillars of a Winning Demo:
1. **The Hook (The "Why"):** Explain that in 2026, AI shopping agents (like Google AP2 or Mastercard Agent Pay) execute payments autonomously. This introduces a major attack surface (compromised/tampered orders) and regulatory deadlines (RBI's Model Risk Management Guidelines 2026).
2. **The Integration (Claude + MCP):** Show Claude Desktop *actually acting as the agent/compliance assistant*, calling tools dynamically in natural conversation, rather than just clicking buttons in a developer panel.
3. **The Visual Punch (Next.js Widgets):** NitroStack allows tools to return rich UI widgets. Run the Next.js widget development server side-by-side with Claude so that as Claude calls a tool, the **Trust Graph**, **Risk Dashboard**, or **Kill Switch Panel** updates in real-time.
4. **The Drama (An Actual Attack):** Show a "before and after". First, a valid transaction that clears cleanly. Second, a tampered transaction (e.g. cart manipulation boosting amount from ₹250 to ₹25,000) that is blocked cryptographically.
5. **The Control (Human-in-the-Loop):** Show a compliance officer using the kill switch to suspend a compromised agent, followed by an immediate block of subsequent transactions, logged to an immutable SHA-256 hash-chain.

---

## 2. Technical Setup: Connecting WSL MCP to Claude Desktop

Since your workspace is running inside **WSL (Ubuntu)** and your host OS is **Windows**, you must configure Claude Desktop on Windows to start the server inside the WSL environment.

### Step 1: Build the MCP Server
Inside your WSL terminal, run the following to build the TypeScript files:
```bash
cd /home/akasharunkumar/trust.dink
npm run build
```
Verify that the `dist/index.js` file is generated.

### Step 2: Configure Claude Desktop
Open your Claude Desktop configuration file on Windows. This is located at:
`%APPDATA%\Claude\claude_desktop_config.json`

Add the following config under `mcpServers`. This uses `wsl.exe` to trigger node inside Ubuntu:

```json
{
  "mcpServers": {
    "trustmesh-mcp": {
      "command": "wsl.exe",
      "args": [
        "-d",
        "Ubuntu",
        "-e",
        "bash",
        "-c",
        "cd /home/akasharunkumar/trust.dink && node dist/index.js"
      ],
      "env": {
        "NODE_ENV": "development",
        "LOG_LEVEL": "info"
      }
    }
  }
}
```

### Step 3: Run the Widgets Dev Server (Next.js)
To display the visual widgets during the demo, run the Next.js widget server inside WSL:
```bash
cd /home/akasharunkumar/trust.dink/src/widgets
npm run dev
```
This will start the widget server at `http://localhost:3000` (or `3001`).

### Step 4: Restart Claude Desktop
Close and restart Claude Desktop. Look for the **plug icon** in the input field, confirming that the `trustmesh-mcp` tools are loaded!

---

## 3. Side-by-Side Screen Layout

Arrange your windows side-by-side on a 1080p or 4K monitor:
- **Left 60% of Screen:** Claude Desktop client showing a new conversation window.
- **Right 40% of Screen:** Web Browser displaying the **NitroStack Widget Canvas** or the local Next.js homepage at `http://localhost:3000` (which lists the widgets: **Trust Graph**, **Risk Dashboard**, **Kill Switch**, and **Market Context**).

---

## 4. Word-For-Word Demo Script (2:30 Minutes)

### ⏱️ 0:00 – 0:25 (Introduction & Problem Statement)
*   **Visuals:** Start with a high-quality title slide: *"TrustMesh: Agentic Payment Trust & Compliance Firewall."* Then cut to the side-by-side screen layout showing Claude Desktop and the Web Browser.
*   **Voiceover:**
    > *"In 2026, autonomous commerce is here. Under protocols like Google AP2 and Mastercard Agent Pay, AI assistants are now authorized to sign and execute payment mandates. But this autonomy introduces a dangerous attack surface: prompt injections, cart-tampering, and anomalous spending.*
    > 
    > *To safeguard financial rails, the Reserve Bank of India issued the draft Model Risk Management Guidelines 2026, mandating explainability, auditability, and real-time operational kill switches. Meet TrustMesh: an MCP compliance firewall that implements these safeguards directly inside LLM runtime contexts."*

### ⏱️ 0:25 – 0:55 (Scenario 1: Happy Path & Cryptographic Mandates)
*   **Visuals:** In Claude, type:
    `"I want to process a valid transaction. Let's load the mandate 'mandate-cart-amazon' from seed-mandates.json and verify it."`
    (Claude will invoke the `verify_mandate` tool. The browser widget on the right updates to show the cryptographic signature validation passing green).
*   **Voiceover:**
    > *"Let's see it in action. An AI assistant attempts to purchase a textbook on Amazon for ₹250. We ask Claude to verify the transaction. Behind the scenes, Claude invokes our `verify_mandate` tool.* 
    > 
    > *TrustMesh takes the payload, sorts it canonically, and performs an Ed25519 cryptographic signature verification. The signature is valid. On the right, our Next.js Trust Graph widget dynamically renders the mandate chain: the connection from the shopping agent to the payment gateway glows solid green."*

### ⏱️ 0:55 – 1:25 (Scenario 2: Explainable Risk Engine & Fraud Block)
*   **Visuals:** In Claude, type:
    `"Now, let's try to verify the tampered mandate 'mandate-cart-tampered' from the seed data and assess its risk."`
    (Claude runs `verify_mandate`. It fails because the amount was boosted to ₹25,000 without a new signature. Then Claude calls `score_transaction_risk`. The risk dashboard on the right flashes bright red, showing a score of 100/100 and a recommendation to `block`).
*   **Voiceover:**
    > *"But what if a malicious actor boosts the shopping cart amount from ₹250 to ₹25,000 post-signing? We verify the tampered mandate. The cryptographic check fails instantly because the signature doesn't match the new payload.*
    > 
    > *Next, our Risk Engine scores the transaction. It evaluates rule-based metrics in real-time, including signature status, merchant scope, velocity limits, and geo-anomalies. The score spikes to 100, recommending an immediate block. The Trust Graph widget immediately highlights the compromised connection as a dashed crimson line, quarantine-blocking the transaction before it hits the clearing network."*

### ⏱️ 1:25 – 1:55 (Scenario 3: RBI 2026 Kill Switch & Immutable Ledger)
*   **Visuals:** In Claude, type:
    `"As a compliance officer (ID: officer-01), invoke a kill switch to suspend agent key 'key-agent-shopping-1' due to suspected credential compromise."`
    (Claude runs `kill_switch_override`. Show the browser's Kill Switch panel registering the suspension. Then type: `"Now try to verify the first valid cart mandate 'mandate-cart-amazon' again."` Claude calls it, showing it is blocked instantly).
*   **Voiceover:**
    > *"Under RBI MRM 2026 Section 4.2, human oversight must have immediate operational control. We act as a compliance officer and ask Claude to trigger the Kill Switch tool to suspend the agent's signing key. The suspension is registered instantly.*
    > 
    > *When the agent tries to run the valid ₹250 purchase again, it is blocked immediately. Crucially, this event is recorded in our tamper-evident audit log. Each event is linked via a SHA-256 hash-chain, creating an immutable compliance trail matching RBI Section 6.3."*

### ⏱️ 1:55 – 2:20 (Scenario 4: Live NSE Market Enrichment)
*   **Visuals:** In Claude, type:
    `"Get the live market context for a USD 50 transaction and check the sector sentiment."`
    (Claude calls `get_live_market_context`. The market widget shows live NSE quotes for HDFC, SBI, etc. Then run `"Simulate a market shock"` using `simulate_market_shock(enabled: true)`. Claude shows banking sentiment turning Bearish, and explains that risk limits have tightened).
*   **Voiceover:**
    > *"Finally, TrustMesh enriches risk logic with macroeconomic intelligence. We fetch live banking sector performance from the National Stock Exchange of India and real-time FX rates. *
    > 
    > *When we simulate a market shock or a sector crash, TrustMesh detects the bearish sentiment and automatically tightens transaction thresholds on the fly, demonstrating a dynamic, stress-tested compliance model."*

### ⏱️ 2:20 – 2:30 (Outro)
*   **Visuals:** Show the final slide summarizing the 4 core RBI mappings.
*   **Voiceover:**
    > *"TrustMesh delivers cryptography, explainability, live market enrichment, and emergency control. It is the ultimate compliance firewall for agentic commerce. Thank you."*

---

## 5. Winning Presentation Tips (Amrita Hackathon Criteria)

1. **Perfect Audio Quality:** Use a decent external microphone. Background noise or low-quality laptop audio instantly degrades a submission.
2. **Smooth Transitions:** Use a screen recording tool like **OBS Studio** or **ShareX**. Zoom in slightly on the Claude tool calls and Next.js widgets so the text is highly readable on mobile screens.
3. **No Dead Air:** Edit out loading screens or typing pauses. Speed up the typing segments in your video editor.
4. **Emphasize the Regulatory Impact:** Indian hackathons highly value RBI compliance. Make sure the words "RBI Model Risk Management Guidelines 2026" and sections "§4.2", "§5.1", "§6.3" are clearly visible or highlighted in your visuals.
5. **Polished Widgets:** Open the Next.js app in the browser at the correct routes before filming to ensure the UI looks clean, modern, and has a sleek minimalist design.
