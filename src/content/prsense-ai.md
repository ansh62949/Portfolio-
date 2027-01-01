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

## Problem

Reviewing a pull-request diff in isolation can miss codebase conventions and surrounding context. PRSense AI explores repository-aware review by retrieving relevant code and running specialized reviewers.

## What I built

- **Repository indexing:** code is chunked, embedded and retrieved from PostgreSQL/pgvector during review.
- **Specialized agents:** static analysis, security, architecture and style always run; up to eight more are selected based on diff content and run concurrently.
- **Staged workflow:** LangGraph prepares context, runs reviewers, removes duplicate findings and writes a summary.
- **GitHub integration:** webhook intake, result callbacks and optional review posting.

## Architecture

```text
GitHub webhook / React UI
           |
     Spring Boot orchestration
           |
       HTTP request
           |
       FastAPI analysis
           |       +-- pgvector (repository context)
           v
      LangGraph reviewers
           |
      Aggregate and summarize
           |
       HTTP callback to Spring Boot
```

## Engineering decision

Spring Boot owns application APIs and review records, while FastAPI owns the Python AI analysis workflow. Repository retrieval makes context available to the agents. This separates orchestration and analysis without introducing a durable queue.

## Limitations

Webhook signatures are not verified; the endpoint is not suitable for sensitive production webhook traffic. There is no durable message queue. If diff retrieval falls back and finds nothing, a placeholder diff can be reviewed. UI token or cost indicators are not authoritative measurements.

[Repository](https://github.com/ansh62949/prsense-ai) · [Live demo](https://prsense-ai.vercel.app/) · [Spring API docs](https://prsense-ai-88yl.onrender.com/swagger-ui/index.html) · [FastAPI docs](https://prsense-ai-1-teia.onrender.com/docs)
