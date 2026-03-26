# 🤖 AutoFlow AI: The Self-Healing Multi-Agent Workflow Engine

[![Hackathon Submission](https://img.shields.io/badge/Hackathon-Submission-blue)](https://autoflow-ai.com)
[![Status](https://img.shields.io/badge/Status-Operational-green)](https://autoflow-ai.com)
[![LLM](https://img.shields.io/badge/LLM-Groq%20Llama--3-orange)](https://groq.com)

**AutoFlow AI** is an autonomous orchestration platform that executes complex, multi-step workflows using specialized AI agents. Unlike traditional automation, AutoFlow AI is **Self-Healing**: it detects failures, classifies errors, and autonomously patches workflow context to resume execution without human intervention.

---

## 🏗️ System Architecture

```mermaid
graph TB
    subgraph "Frontend"
        UI["React Dashboard"]
        Track["Live Execution Tracker"]
    end

    subgraph "Orchestration Engine"
        FastAPI["FastAPI Orchestrator"]
        Watchdog["Recovery Watchdog"]
        Redis[("Redis Event Bus")]
    end

    subgraph "Agent Fleet (Groq)"
        Mgr["Manager Agent"]
        Worker["Specialist Worker"]
        Auditor["Verification Agent"]
    end

    UI --> |Trigger| FastAPI
    FastAPI --> |Assign Task| Mgr
    Mgr --> Worker
    Worker --> Auditor
    Worker -.-> |Failure| Watchdog
    Watchdog --> |Context Patch| Mgr
    FastAPI --> Redis
    Redis -.-> |Real-time Sync| Track
```

## 🌟 Key Features

- **🚀 Sub-Second Reasoning:** Powered by Groq Llama-3.3 for near-instant agent decision making.
- **⚕️ Autonomous Recovery:** A dedicated "System Watchdog" that intercepts failures and applies context-patches to heal broken workflows.
- **📜 Truth Ledger:** Full audit traceability with Chain-of-Thought (CoT) logs for every agent decision.
- **📡 Live Observation:** Real-time event synchronization via Redis for a "Bloomberg Terminal" style execution view.
- **🛠️ Extensible Toolkit:** Plug-and-play architecture for adding new agent personas and custom tools.

## 🛠️ Tech Stack

- **Frontend:** React 18, Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend:** FastAPI (Python 3.10+), Pydantic, Motor (Async MongoDB).
- **Intelligence:** Groq Llama-3 (70B/8B), Custom Agent Manager.
- **Infrastructure:** MongoDB (Audit Persistence), Redis (Event Messaging).

---

## 📂 Project Structure

- `/backend`: FastAPI orchestrator and agent logic.
- `/frontend`: React dashboard and execution visualizers.
- `/docs`: Technical architecture and enterprise whitepapers.

## 🚀 Quick Start

### 1. Prerequisites
- Python 3.10+
- Node.js 18+
- MongoDB & Redis (Local or Cloud)

### 2. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
# Set GROQ_API_KEY and MONGO_URI in .env
python src/main.py
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## 📄 Documentation

For deep technical insights, please refer to our submission dossiers in the [docs/](./docs) folder:
- [Technical Architecture Suite](./docs/technical_architecture.html)
- [Enterprise Whitepaper & Use Case Gallery](./docs/business_whitepaper.html)

---

**Built with ❤️ for the Hackathon 2026.**
