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

## Overview

**SafeShare AI** is a local-first AI security assistant that helps individuals and small businesses review files before external sharing. It inspects explicitly authorized folders, surfaces candidate sensitive information with masked previews, applies recipient-specific YAML policies, requires human approval on a file-by-file manifest, and verifies generated archives before enabling download.

Original files remain untouched, and security-critical rules are enforced by deterministic Python code rather than delegated to an LLM.

---

## The Problem

When developers, freelancers, HR teams, and small businesses share project folders, spreadsheets, invoices, resumes, or source code externally:
- **Accidental Credential & PII Exposure:** A single overlooked `.env` file, database URI, bank account number, PAN/Aadhaar-like identifier, or salary column creates unnecessary exposure.
- **Manual Review Fatigue:** Checking mixed file types (`.pdf`, `.csv`, `.txt`, `.md`, source code, configs) by hand is slow and inconsistent.
- **Cloud Privacy Trade-offs:** Uploading sensitive documents to hosted LLM APIs defeats the goal of protecting them before sharing.
- **Local LLM Latency:** Running a local CPU model on every straightforward security command adds avoidable delay.

---

## System Architecture

```text
+----------------------------------+     +----------------------------------+
|     React + TypeScript Web UI    |---->|         FastAPI Backend          |
|    (Tailwind CSS, Nginx Proxy)   |     | (Loopback-only, Host/Origin chk) |
+----------------------------------+     +----------------------------------+
                                                          |
                                                          v
                                         +----------------------------------+
                                         |     LangGraph Central Agent      |
                                         |    (6 skills, 12 typed tools)    |
                                         +----------------------------------+
                                              /                       \
                                             v                         v
                              +---------------------+    +--------------------+
                              | Smart Intent Router |    |   Optional Local   |
                              | (Deterministic fast |--->|  Ollama qwen2.5:3b |
                              |  path for known cmd)|    | (Ambiguous prompts)|
                              +---------------------+    +--------------------+
                                             |
                                             v
             +---------------------------------------------------------------+
             | Hybrid Detection (Presidio + spaCy + regex + Luhn/Verhoeff)   |
             | + Deterministic Policy Engine (8 YAML recipient presets)      |
             | + Human Approval Gate (SHA-256 hash-bound invalidation)       |
             | + Clean Regeneration (ReportLab PDF, CSV formula guarding)    |
             | + Post-Generation Verifier -> Verified ZIP Download           |
             +---------------------------------------------------------------+
```

The system runs locally on a CPU-only laptop without microservices, vector databases, Kubernetes, Kafka, or external cloud AI APIs.

---

## Key Technical Features

### 1. Smart Intent Routing
Calling a local CPU model (`qwen2.5:3b`) for every straightforward command introduced ~12 seconds of avoidable latency. SafeShare routes recognized commands deterministically, escalates ambiguous natural-language requests to optional local Ollama when reachable, and asks for clarification when scope remains uncertain.

Measured on a 7-command synthetic suite (`evaluation/results/smart_routing_benchmark.json`):
- **Forced `rule_only`:** 7/7 completion, 7/7 intent accuracy, **223.5 ms** average latency.
- **Forced local Ollama (`qwen2.5:3b`):** 7/7 completion, 6/7 intent accuracy, **12,122.1 ms** average latency.
- **Smart `auto` routing (recognized commands):** 7/7 handled deterministically, 7/7 intent accuracy, **191.0 ms** average latency (~98.4% reduction on that specific suite). An ambiguous prompt escalated to local `qwen2.5:3b` (`34,270.9 ms` cold CPU).

### 2. Hybrid Detection & Deterministic Sharing Policies
- Combines Microsoft Presidio, spaCy (`en_core_web_sm`), custom regex/contextual rules, Luhn/Verhoeff checks, private key blocks, and database connection URI detection (`postgresql://`, `mysql://`, `mongodb+srv://`, `redis://`, `mssql://`).
- Measured **0.9333 F1** across 7 synthetic code/configuration snippets (`TP 14 / FP 1 / FN 1`) and **1.0000 F1** across 55 synthetic text samples (`56/56` mandatory entities removed).
- Enforces **8 versioned YAML policies** (`external_client`, `external_vendor`, `external_recruiter`, `external_ai_tool`, `public_report`, `internal_employee`, `internal_payroll`, `custom_org`). LLM output never overrides mandatory redaction rules or locked exclusions.

### 3. Approval-Gated Sharing Packages & Clean Output Regeneration
- Classifies each file into `Include`, `Create clean copy`, `Leave out`, or `Needs review`; locks `.env`, key files, and secret-bearing code/config files instead of rewriting executable code.
- Neutralizes spreadsheet formula prefixes in `.csv` outputs and rebuilds text-based `.pdf` files from scratch with ReportLab (zero source objects, scripts, attachments, or metadata copied).
- Binds approvals to SHA-256 source and policy hashes; any modification invalidates approval and blocks download (HTTP `403`).

### 4. Security Boundaries & Testing
- Enforces `Path.relative_to()` containment, symlink chain rejection, loopback-only binding (`127.0.0.1`), non-local `Host`/`Origin` HTTP `403` rejection, and `trust_env=False` / `follow_redirects=False` local Ollama calls.
- Verified with **21 passing `pytest` tests**, **2 passing Playwright E2E tests**, **`0` `npm audit` vulnerabilities** (`react-router-dom` `7.18.8`), Docker Compose, and passing GitHub Actions CI.

---

## Current Limitations

- Single-user loopback tool — not enterprise-certified DLP, antivirus, SIEM, or multi-user production software.
- Benchmarks use small synthetic suites and do not establish general intent accuracy, exhaustive secret detection, or production-scale latency.
- Detection false negatives remain possible; passing verification checks does not guarantee zero sensitive information remains.
- Regenerated ReportLab PDFs do not preserve original layout, fonts, or images.
- Watchdog monitoring covers explicitly enabled folders only; OCR, DOCX/XLSX, and authentication/RBAC are outside v1.0.0 scope.
