---
title: "SafeShare AI"
slug: "safeshare-ai"
client: "Project — Local-First Agentic Data Security Assistant"
category: "Applied AI & Security Engineering"
services: "FastAPI, LangGraph, Ollama, Presidio, React, Docker"
year: "2027"
featuredImage: "./images/safeshare-ai/1.png"
imageTwo: "./images/safeshare-ai/2.png"
imageThree: "./images/safeshare-ai/3.png"
imageFour: "./images/safeshare-ai/4.png"
liveSite: ""
github: "https://github.com/ansh62949/SafeShare-AI"
description: "A local-first AI security assistant that discovers sensitive information in authorized folders, applies deterministic sharing policies, and creates verified sharing packages without sending documents to cloud services."
isFeatured: true
isDraft: false
---

## Problem

Sharing a folder with a recruiter, vendor, client or AI tool can accidentally expose private identifiers, credentials or financial information. Reviewing files manually is slow, and masking visible text alone does not remove underlying information.

## What I built

- Inspects authorized folders locally, detects candidate sensitive information using Presidio, spaCy and custom rules, and applies eight deterministic recipient policies.
- Uses smart intent routing: known commands run deterministically, ambiguous requests may escalate to optional local Ollama.
- Creates a file-by-file sharing manifest, with locked exclusions and SHA-256 hash-bound human approval.
- Generates clean copies, neutralizes CSV formula prefixes, rebuilds text-based PDFs and checks the resulting ZIP before enabling download.

## Workflow

```text
Authorized folder / React UI
          |
       FastAPI
          |
       LangGraph intent router
          +-- known command: deterministic tools
          +-- ambiguous request: optional local Ollama
          |
       Hybrid detection + policy rules
          |
       Human approval
          |
       Regenerate and verify sharing ZIP
```

## Measured results

On a seven-command synthetic benchmark, forced local qwen2.5:3b averaged 12,122.1 ms. Smart routing handled all seven recognized commands deterministically at 191.0 ms average, about 98.4% lower latency on that suite. Forced Ollama classified six of seven intents correctly.

Hybrid detection reached 0.9333 F1 across seven synthetic code/config snippets. The release reports 21 passing pytest tests and two passing Playwright E2E tests.

## Engineering decision

The LLM interprets ambiguous intent, but deterministic code controls mandatory removals, approvals and file operations. Security rules do not depend on trusting the model's output. Original input files remain untouched.

## Limitations

This is a single-user, loopback MVP, not enterprise DLP. Detection false negatives remain possible, and checks cannot guarantee that a file contains no sensitive data. Regenerated PDFs lose original layout and images. OCR, DOCX/XLSX, authentication and RBAC are out of scope.

[Repository and local setup](https://github.com/ansh62949/SafeShare-AI)
