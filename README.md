Multi-Agent AI Coding Assistant
An agentic AI system that transforms a simple user prompt into a fully functional SaaS application using a stateful multi-agent pipeline. This is not a wrapper over LLMs — it is a production-style agent orchestration system with planning, architecture, code generation, and execution.

🧠 Overview
This project implements a multi-agent architecture where specialized agents collaborate to convert a business idea into working code.

It follows a real-world agent pipeline:

Orchestration → Planning → Architecture → Code Generation → Build Fixing → Preview → Deployment
⚙️ Architecture
🧩 Agents
Planner Agent
Understands user intent and generates a structured project plan.

Architect Agent
Converts the plan into detailed engineering tasks and file-level breakdown.

Coder Agent
Writes production-ready code, interacts with tools, and updates files.

Build/Fix Agent
Detects errors and iteratively fixes code until it works.

Deployment Agent (optional)
Deploys the generated application and returns a live URL.

🔥 Key Features
✅ Stateful LangGraph-based multi-agent pipeline

✅ Checkpointing & state persistence for recovery

✅ Multi-model LLM routing (OpenAI, Claude, Groq)

✅ Tool usage (file system, APIs, execution)

✅ Implements ReAct & Plan-and-Execute patterns

✅ Structured outputs and prompt engineering

✅ Production-style orchestration (not sequential scripts)

🛠 Tech Stack
Language: Python

Frameworks: LangGraph, LangChain

LLMs: OpenAI (GPT), Anthropic Claude, Groq

RAG: ChromaDB, embeddings, chunking

Backend: FastAPI (for API exposure)

Infra (familiar): Redis, PostgreSQL, AWS
