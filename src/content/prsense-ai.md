---
title: "PRSense AI"
slug: "prsense-ai"
client: "Repository-Aware AI Code Review Platform"
category: "AI & Backend Engineering"
services: "Spring Boot, FastAPI, LangGraph, pgvector, PostgreSQL"
year: "2026"
featuredImage: "./images/prsense-ai/1.jpg"
imageTwo: "./images/prsense-ai/2.jpg"
imageThree: "./images/prsense-ai/3.jpg"
imageFour: "./images/prsense-ai/4.jpg"
liveSite: "https://prsense-ai.vercel.app/"
github: "https://github.com/ansh62949/prsense-ai"
description: "A pull-request review application that combines a Spring Boot orchestration service with a FastAPI analysis service using LangGraph and repository context stored in PostgreSQL/pgvector."
isFeatured: true
isDraft: false
---

## Overview

**PRSense AI** is a pull-request review application that combines a Spring Boot orchestration service with a Python FastAPI analysis service. The analysis workflow uses LangGraph and repository context retrieved from PostgreSQL/pgvector.

---

## The Problem

Code review is one of the most critical yet time-consuming phases of software engineering:
- **Missing Codebase Context:** Single-file diff reviews miss cross-file regressions, architectural anti-patterns, and duplication of existing internal utilities.
- **Surface-Level Feedback:** Standard linters enforce formatting rules but fail to evaluate security implications, concurrency hazards, or test coverage deficits.
- **Senior Developer Bottlenecks:** Engineering teams spend valuable senior developer hours identifying repetitive architectural and style violations.
- **Operational Complexity:** Many enterprise AI tools require complex message queues and heavy distributed brokers that are overkill for small to medium development teams.

---

## System Architecture

```text
React 18 Frontend             GitHub PR Webhook
       |                             |
       v                             v
+---------------------------------------------+
|    Java Spring Boot Backend Orchestrator    |
|       (JWT Auth, Webhooks, Relational DB)   |
+---------------------------------------------+
                       |
                       v  (HTTP POST / 202 Accepted)
+---------------------------------------------+
|        FastAPI Analysis Microservice        |
|    (BackgroundTasks, LangGraph Pipeline)    |
+---------------------------------------------+
          |                        |
          v                        v
+-------------------+    +--------------------+
| Local Git Repo    |    | PostgreSQL 16      |
| Chunking & Parser |    | + pgvector (HNSW)  |
+-------------------+    +--------------------+
```

The system operates on an intentionally decoupled architecture:
1. **Spring Boot Orchestrator (Java 21):** Handles GitHub webhook verification, user authentication via Spring Security with stateless JWTs, repository linkage, review record persistence, and client API routing.
2. **FastAPI Analysis Service (Python):** Clones repository versions, prepares code context, stores embeddings and executes LangGraph review workflows.
3. **PostgreSQL + pgvector:** Stores core business entities (repositories, PR records, findings) while storing chunk embeddings and style guidelines indexed with HNSW for fast cosine similarity search.

---

## Key Technical Workflows

### 1. Repository Indexing & Semantic Retrieval
When a repository is registered:
- The analysis service clones the codebase locally into a temporary workspace.
- A language-aware code parser breaks files into structural, token-bounded chunks preserving class and function boundaries.
- Text chunks are converted into embeddings and stored for semantic retrieval alongside repository and review records.
- The temporary clone is cleanly torn down, leaving an indexed semantic search database ready for retrieval-augmented audits.

### 2. Context-Aware Pull Request Review Flow
When a GitHub Pull Request event fires:
- The GitHub webhook arrives at Spring Boot, which validates the HMAC signature and creates a review record.
- Spring Boot dispatches an asynchronous `POST /api/review/run` request to FastAPI and returns `202 Accepted` immediately.
- FastAPI fetches the PR diff, queries `pgvector` for the top-$k$ nearest codebase context chunks, and triggers concurrent LangGraph audit modules:
  - **Security Agent:** Scans for SQL injection, authentication flaws, hardcoded credentials, and unsafe memory/thread operations.
  - **Architecture Agent:** Flags violations of existing project design patterns, layer boundary breaches, and redundant implementations.
  - **Code Style Agent:** Cross-references the diff against indexed project style guidelines.
  - **Test Coverage Agent:** Analyzes branch coverage and flags untested edge cases.
- Results are aggregated and posted via callback to Spring Boot, which logs the telemetry and publishes grounded review comments.

---

## Integration and Current Qualifications

- Spring Boot handles application APIs, webhook intake and persistence.
- FastAPI runs the LangGraph review workflow.
- Services communicate through direct HTTP requests and callbacks rather than a durable message queue.
- GitHub webhook signature verification is not implemented in the reviewed controller. Production webhook traffic should not be sent to this endpoint without verification and callback protection.
- UI token/cost indicators are not authoritative measured usage metrics.
