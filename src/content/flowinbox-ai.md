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
description: "An AI-assisted email workspace using LangGraph workflows for email analysis, hybrid retrieval, reply drafting and human-approved email and calendar actions."
isFeatured: true
isDraft: false
---

## Problem

Important emails and calendar requests often require time-consuming reading and context gathering. Letting an agent send a reply or change an event without review creates avoidable risk.

## What I built

- **Classification and drafting:** needs-reply analysis provides a decision, confidence, reason and urgency.
- **Hybrid retrieval:** dense vector search and PostgreSQL keyword matching are combined using Reciprocal Rank Fusion.
- **Human approval:** sending emails and creating or updating events require explicit approval.
- **MCP tools:** HTTP and stdio transports expose workflow capabilities.
- **Delivery:** user-isolation and approval tests, GitHub Actions workflows, Docker and Kubernetes configuration.

## Architecture

```text
React / MCP tools
      |
    FastAPI
      |
  LangGraph workflow
      +-- Qdrant in-memory dense search
      +-- PostgreSQL ILIKE keyword matching
      |
  Reciprocal Rank Fusion
      |
  Classify / draft
      |
  Approval required for consequential actions
```

## Engineering decision

Lexical and dense retrieval complement each other. The workflow drafts and proposes, while an explicit approval boundary controls consequential actions.

## Limitations

Vector data is in-memory and not persisted. Redis and a Qdrant service appear in infrastructure configuration, but the application does not connect to them. SSE transport is not implemented.

[Repository](https://github.com/ansh62949/FlowInbox) · [Live demo](https://flow-inbox.vercel.app/) · [Full-stack deployment](https://flowinbox-f93i.onrender.com)
