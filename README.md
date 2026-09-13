<div align="center">

# 🛡️ PERMISENSE AI

### **See the threat. Understand the risk. Simulate the attack.**

An AI-assisted security intelligence dashboard for analyzing policies, permissions, attack scenarios, and live security signals.

<br />

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-AI-8E75B2?style=for-the-badge&logo=google&logoColor=white)

</div>

---

## ⚡ What is PERMISENSE?

**PERMISENSE** is a cyber-security oriented web experience built around one idea:

> **Turn complicated security signals into decisions a human can actually understand.**

Instead of treating security as a collection of disconnected logs, the application brings several layers of security intelligence into one interactive command center.

| 🧠 Intelligence | 🔐 Control | ⚔️ Simulation | 📡 Visibility |
|---|---|---|---|
| Policy analysis | Permission analysis | Attack simulation | Live monitoring |
| Risk scoring | Access inspection | Threat scenarios | Security signals |
| AI-assisted reasoning | Exposure awareness | Adversarial thinking | Realtime dashboard |

---

## 🎯 Core Experiences

### 🔎 Policy Analyzer
Analyze security and privacy policies from multiple input types.

- 📝 Direct text input
- 📄 File-based analysis
- 🌐 URL-based analysis
- 📊 Risk scoring and severity classification
- 🧩 Highlighted risk categories
- 💡 Explanations and recommendations

### ⚡ Permission Analyzer
Inspect permission-related security decisions and surface potentially risky access patterns.

### ⚔️ Attack Simulator
Explore adversarial scenarios and understand how a system could be exposed before the threat becomes a real incident.

### 📡 Live Monitor
A realtime-oriented monitoring experience for security signals, threat levels, logs, and system activity.

### 🌐 Live Threats
A dedicated threat-oriented view designed to make active security conditions visible instead of burying them inside raw telemetry.

---

## 🧬 Product Flow

```mermaid
flowchart LR
    A[📥 Security Input] --> B[🧠 Analysis Engine]
    B --> C{Risk Assessment}
    C --> D[🔎 Policy Intelligence]
    C --> E[⚡ Permission Intelligence]
    C --> F[⚔️ Attack Simulation]
    C --> G[📡 Live Monitoring]
    D --> H[🎯 Actionable Insight]
    E --> H
    F --> H
    G --> H
```

The UI is intentionally designed like a **security operations console** rather than a conventional CRUD dashboard: dark surfaces, high-contrast signals, animated state changes, risk indicators, and realtime-oriented interactions.

---

## 🖥️ Interface

The application is organized around a persistent security command center:

```text
┌─────────────────────────────────────────────────────────────┐
│ 🟢 LIVE SIGNAL STREAMING       REAL-TIME DATA • CONNECTED  │
├──────────────┬──────────────────────────────────────────────┤
│ 🛡️ PERMISENSE │                                              │
│              │              SECURITY COMMAND CENTER          │
│ ◉ Overview   │                                              │
│ ◉ Threats    │       Risk ────────────────► ███████░░       │
│ ◉ Policies   │                                              │
│ ◉ Permissions│       Threats   Policies   Simulator         │
│ ◉ Monitor    │                                              │
│ ◉ Simulator  │       Live security signals & analysis       │
│              │                                              │
└──────────────┴──────────────────────────────────────────────┘
```

> 💡 The actual interface is animated and interactive; this diagram represents the product structure, not a screenshot.

---

## 🧱 Architecture

```mermaid
flowchart TB
    UI[⚛️ React Dashboard]
    STATE[🐻 Zustand State]
    QUERY[🔄 TanStack Query]
    API[🌐 Axios API Layer]
    BACKEND[☁️ PERMISENSE Backend]
    AI[✨ AI Analysis]

    UI --> STATE
    UI --> QUERY
    QUERY --> API
    API --> BACKEND
    BACKEND --> AI
    STATE --> UI
```

### Frontend responsibilities

- 🎨 Product interface and visual system
- 🧭 Navigation between security modules
- 📊 Risk visualization
- ⚡ Animated state transitions
- 🔔 Security notifications
- 📡 Realtime monitoring hooks
- 🧠 AI-result presentation

### Backend boundary

The frontend communicates with a dedicated PERMISENSE backend for analysis and security operations rather than embedding the complete processing pipeline inside the UI.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| 🎨 UI | React 19 + TypeScript |
| ⚡ Build | Vite |
| 🎞️ Motion | Motion |
| 🎯 Icons | Lucide React |
| 🧠 State | Zustand |
| 🔄 Data | TanStack Query + Axios |
| 📊 Visualization | Recharts |
| 🧩 3D / Immersive UI | Three.js + React Three Fiber + Drei |
| 🤖 AI | Google Gemini / GenAI integration |
| 🎨 Styling | Tailwind CSS |
| 🔔 Notifications | Sonner |

---

## 🗂️ Project Structure

```text
src/
├── components/
│   ├── Dashboard.tsx
│   ├── LandingPage.tsx
│   ├── modules/
│   │   ├── PolicyAnalyzer.tsx
│   │   ├── PermissionAnalyzer.tsx
│   │   ├── AttackSimulator.tsx
│   │   ├── LiveMonitor.tsx
│   │   └── LiveThreats.tsx
│   └── ui/
├── hooks/
│   └── useRealtimeMonitor.ts
├── lib/
│   └── utils.ts
├── services/
│   └── api.ts
├── store/
│   └── useAppStore.ts
└── App.tsx
```

The component structure mirrors the product itself: each major security capability has a dedicated module rather than becoming one oversized dashboard component.

---

## 🔌 API Surface

The frontend's API layer is organized around security operations including:

```text
GET   /health
POST  /api/analyze-policy
POST  /analyze-permissions
POST  /simulate-attack
GET   /monitor-behavior
GET   /logs
```

The policy analyzer can work with **text, files, and URLs**, while the monitoring and simulation modules provide the broader security-console experience.

---

## 🚀 Run Locally

### 1️⃣ Clone

```bash
git clone https://github.com/manikumarkundena/permisense-ai.git
cd permisense-ai
```

### 2️⃣ Install

```bash
npm install
```

### 3️⃣ Configure environment

Create `.env.local` and provide the required Gemini credential:

```env
GEMINI_API_KEY=your_gemini_api_key
```

> 🔒 Never commit API keys or other secrets to the repository.

### 4️⃣ Start development server

```bash
npm run dev
```

Then open the local Vite URL shown in your terminal.

---

## 🎨 Design Direction

PERMISENSE deliberately uses a **cyber-operations visual language**:

- 🌑 Deep black command-center surfaces
- 🩵 Cyan security signals
- 🟣 Violet intelligence accents
- 🔴 High-risk / critical states
- 🟡 Warning states
- 🟢 Healthy system states
- ✨ Motion-driven transitions
- 📟 Monospace telemetry-style labels
- 🧊 Layered glass / backdrop effects

The goal is not decoration for its own sake — the visual hierarchy reinforces the meaning of security state throughout the interface.

---

## 🧪 Current State

PERMISENSE AI is an **active prototype / engineering project** exploring an integrated security-intelligence experience across policy analysis, permissions, attack simulation, and monitoring.

Some capabilities depend on the connected backend and configured AI services.

---

## 🔭 Possible Next Steps

- [ ] 🔐 Expand permission-risk reasoning
- [ ] 🧠 Improve policy extraction and categorization
- [ ] ⚔️ Expand adversarial simulation scenarios
- [ ] 📡 Strengthen realtime event streaming
- [ ] 📊 Add richer historical threat analytics
- [ ] 🧪 Add automated evaluation datasets
- [ ] 🚢 Harden deployment and observability

---

<div align="center">

### 🛡️ PERMISENSE
**Security intelligence, presented as a decision system.**

</div>
