---
title: "AI Mock Interview Coach"
slug: "ai-mock-interview-coach"
client: "Multi-Agent AI Technical Interview Platform"
category: "LLM Engineering & Agentic AI"
services: "Python 3.11, LangGraph, FastAPI, ChromaDB, Streamlit, Pydantic V2"
year: "2026"
featuredImage: "./images/ai-mock-interview-coach/1.jpg"
imageTwo: "./images/ai-mock-interview-coach/2.png"
imageThree: "./images/ai-mock-interview-coach/3.png"
imageFour: "./images/ai-mock-interview-coach/4.png"
liveSite: null
github: "https://github.com/ansh62949/AI-Mock-Interview-Coach"
description: "An adaptive technical interview platform powered by a 6-agent LangGraph workflow, 5-state candidate answer classification, ReAct vector retrieval, and strict Pydantic schemas."
isFeatured: true
isDraft: false
---

## Overview

**AI Mock Interview Coach** (also known as HirePractice AI) is an adaptive multi-agent interview preparation platform engineered with **LangGraph**, **FastAPI**, **ChromaDB**, **Streamlit**, and **Pydantic V2**.

Unlike generic interview chatbots that follow static question lists or provide vague, congratulatory feedback, this platform models technical interviews as non-linear, adaptive conversations. A reflection and routing agent classifies each response into one of five states, adjusting technical depth, probing misconceptions, or breaking down concepts dynamically based on demonstrated candidate knowledge.

---

## The Problem

- **Linear, Fragile Question Scripts:** Most mock interview tools step sequentially through a fixed list of questions regardless of whether the candidate answered brilliantly or was completely stuck.
- **Unstructured LLM Outputs:** Unconstrained text generation often produces inconsistent grading criteria, missing actionable improvement roadmaps.
- **Surface-Level Praising:** Generic chatbots offer superficial encouragement rather than holding candidates to realistic technical evaluation standards.
- **Opaque Candidate Feedback:** Candidates receive numerical scores without insight into specific concept gaps or tailored follow-up recommendations.

---

## System Architecture

```text
+-----------------------------------------------------------------+
|                    Streamlit UI SaaS Dashboard                  |
|   Resume/JD Upload  ·  6-Round Blueprint  ·  Live Chat Console  |
+-----------------------------------------------------------------+
                                |
                                v (HTTP REST)
+-----------------------------------------------------------------+
|                    FastAPI Backend Microservice                 |
|       Parsers  ·  Match Engine  ·  Session State Controller     |
+-----------------------------------------------------------------+
                                |
                                v
+-----------------------------------------------------------------+
|                 LangGraph Multi-Agent StateGraph                |
|                                                                 |
|  [Planner] -> [Interviewer] <--> [ChromaDB Vector Store]        |
|                    ^                                            |
|                    |                                            |
|              [Reflection] <--- [5-State Evaluator]              |
|                    |                                            |
|                    v                                            |
|             [Coach Agent] -> [Coaching Report]                  |
+-----------------------------------------------------------------+
```

---

## Core Technical Innovations

### 1. 5-State Candidate Answer Classification Engine
Every candidate answer is evaluated by an objective **Evaluator Agent** that assigns a structured score and categorizes the response into one of five distinct states:
- `unknown`: Triggers `teach_then_probe` adaptive follow-ups (*"No problem. Let's break this down into a simpler scenario..."*)
- `incorrect`: Targets the candidate's specific misconception (*"You mentioned X, but in distributed systems..."*)
- `partial`: Probes missing components of the concept to test understanding depth.
- `correct`: Dynamically increases difficulty and shifts to architectural tradeoffs (`increase_depth`).
- `off_topic`: Gently redirects the candidate back to the core question.

### 2. ReAct Agentic Tool Calling with ChromaDB
The Interviewer agent operates in a ReAct loop:
- It evaluates candidate skill gaps against target job requirements.
- When an identified knowledge gap needs testing, it invokes the `search_interview_questions` tool over a **ChromaDB vector store**.
- Retrieved technical scenarios are synthesized seamlessly into context-grounded interview questions.

### 3. Strict Typed Contracts via Pydantic V2
The LangGraph workflow communicates across nodes using strictly enforced Pydantic V2 schemas:
- `InterviewStrategy`: Dictates routing rules, target difficulty, and topic objectives.
- `EvaluationResult`: Enforces normalized technical scores (1–10) and extracted misconceptions.
- `ReflectionOutput`: Directs conditional edges (whether to probe, adjust difficulty, or advance).
- `FinalReport`: Structures candidate performance analytics across problem solving, system design, and communication.

### 4. Transparent Resume-to-Job Match Engine
Before initiating the interview, the platform calculates an explainable match score (0–100%) broken down into:
- Required Skill Coverage (35%)
- Project Relevance (25%)
- Experience Depth (20%)
- Preferred Skills (10%)
- Education Alignment (10%)
Generating a personalized 6-round technical interview roadmap targeting detected skill gaps.

---

## Quality & Test Coverage

The repository maintains strict engineering quality with **13/13 passing Pytest automated tests** verifying:
- Individual agent node executions and prompts.
- Pydantic schema validation and JSON serialization.
- LangGraph conditional edge routing logic and follow-up caps (`probe_count <= 2`).
- FastAPI endpoint request/response contracts.
