---
title: "FlowInbox AI"
slug: "flowinbox-ai"
client: "Project — AI-Native Email & Workflow Automation"
category: "LLM Engineering & Agentic AI"
services: "FastAPI, LangGraph, MCP, Hybrid RAG, Qdrant, Kubernetes"
year: "2026"
featuredImage: "./images/flowinbox-ai/1.jpg"
imageTwo: "./images/flowinbox-ai/2.png"
imageThree: "./images/flowinbox-ai/3.png"
imageFour: "./images/flowinbox-ai/4.jpg"
liveSite: "https://flow-inbox.vercel.app"
github: "https://github.com/ansh62949/FlowInbox"
description: "An AI-native workspace where autonomous LangGraph agents and users collaborate on email triage, calendar scheduling, and workflow automation with hybrid RAG and Kubernetes self-healing infra."
isFeatured: true
isDraft: false
---

## Overview

**FlowInbox AI** is an AI-native workspace where people, teams, and autonomous AI agents collaborate together on email communications, thread triage, calendar scheduling, and workflow automation. 

Rather than treating AI as a superficial autocomplete plugin, FlowInbox integrates autonomous multi-agent state machines with production-grade backend infrastructure: asynchronous FastAPI microservices, Reciprocal Rank Fusion hybrid retrieval, enterprise Model Context Protocol (MCP) tool integration, and resilient Kubernetes orchestration.

---

## The Problem

Knowledge workers spend hours every day managing fragmented communication channels:
- **Email Overload:** Unstructured inboxes bury high-urgency business requests under marketing newsletters and routine notifications.
- **Ungrounded LLM Responses:** Generic AI drafting tools hallucinate information because they lack access to deep conversational context and past calendar commitments.
- **Runaway Autonomous Risk:** Allowing AI agents to send unreviewed emails or alter calendar schedules introduces serious professional liability.
- **Fragile Cloud Deployments:** Production agent workflows require resilient multi-service orchestration that can self-heal without human sysadmin intervention.

---

## System Architecture

```text
                      +---------------------------------------+
                      |          React 18 + Vite Web          |
                      |       (Tailwind CSS, Nginx Proxy)     |
                      +---------------------------------------+
                                          |
                                          v (HTTP / REST / SSE)
                      +---------------------------------------+
                      |         FastAPI Async Backend         |
                      |   (LangGraph Agent, Async SQLAlchemy) |
                      +---------------------------------------+
                                /          |          \
                               /           |           \
                              v            v            v
                 +-----------------+  +---------+  +-----------------+
                 |   PostgreSQL    |  |  Redis  |  |  Qdrant Vector  |
                 | (Relational DB) |  | (Cache) |  |   (Hybrid RAG)  |
                 +-----------------+  +---------+  +-----------------+
```

The system coordinates five core components:
1. **React 18 + Vite Frontend:** Responsive interface with dual access modes (Live OAuth 2.0 and pre-populated 1-click Evaluator Demo mode).
2. **FastAPI Async Backend:** High-throughput asynchronous API handling background sync, OAuth token encryption, and SSE streaming.
3. **LangGraph StateGraph Engine:** Stateful agent workflows orchestrating thread analysis, sentiment classification, and response drafting.
4. **Hybrid RAG Storage:** Dual-engine retrieval combining Qdrant dense vector embeddings with PostgreSQL Full-Text Search (FTS).
5. **Model Context Protocol (MCP):** Stdio and HTTP/SSE endpoints exposing inbox tools to Claude Desktop and Cursor IDE.

---

## Key Technical Features

### 1. Dual-Engine Hybrid RAG with Reciprocal Rank Fusion (RRF)
Email context retrieval merges two complementary paradigms:
- **Dense Vector Search (Qdrant):** Captures semantic intent and topical similarity across email conversations.
- **Lexical Keyword Search (PostgreSQL FTS):** Ensures exact matches on critical entities, order numbers, names, and technical terminology.
- **Reciprocal Rank Fusion:** Scores from both retrieval engines are merged into a unified relevance rank before prompting the LLM, eliminating hallucinations while ensuring precision.

### 2. Human-in-the-Loop Safety Gate
FlowInbox enforces strict safety boundaries:
- Actions categorized as read-only (reading threads, summarizing context, classifying sentiment) execute autonomously.
- Consequential actions (`send_email`, `create_calendar_event`) generate a pending approval state with explicit parameters.
- No outbound email or calendar invite is dispatched without verified human authorization in the UI.

### 3. Model Context Protocol (MCP) Tool Exposure
FlowInbox implements the Model Context Protocol (MCP), providing standardized stdio and HTTP/SSE interfaces. This allows external AI clients—such as **Claude Desktop** and **Cursor**—to securely invoke FlowInbox tools:
- `search_inbox`
- `summarize_thread`
- `stage_email_draft`
- `check_calendar_availability`

### 4. LLM Routing & Fallback
The agent workflow prioritizes Groq (`llama-3.3-70b-versatile`) as the primary low-latency tool-calling model, with automatic fallback routing to Google Gemini to prevent disruption during provider rate limits.

---

## Production Kubernetes & CI/CD Evidence

FlowInbox is packaged with production-aligned Kubernetes manifests designed for multi-service orchestration on local `kind` clusters or cloud Kubernetes environments:
- **5-Service Cluster Topology:** Backend API, Frontend SPA, PostgreSQL, Qdrant Vector Store, and Redis Cache in the dedicated `flowinbox` namespace.
- **Automated Pod Self-Healing:** Configured with liveness and readiness probes. In documented testing, terminating the backend pod triggered immediate automatic scheduling and healthy replacement within 4 seconds without service outage.
- **Automated CI/CD:** GitHub Actions executes a 16-test backend `pytest` test suite, validates Vite frontend compilation, and uses Docker Buildx with layer caching to publish multi-architecture images to GitHub Container Registry (GHCR).
