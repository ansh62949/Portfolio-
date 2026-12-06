---
title: "Nutrify"
slug: "nutrify"
client: "Indian Food Intelligence & Nutrition Estimation"
category: "AI/ML & Deep Learning"
services: "FastAPI, React, PyTorch, Transformers, PEFT, QLoRA, IFCT 2017"
year: "2026"
featuredImage: "./images/nutrify/1.jpg"
imageTwo: "./images/nutrify/2.jpg"
imageThree: "./images/nutrify/3.jpg"
imageFour: "./images/nutrify/4.jpg"
liveSite: null
github: "https://github.com/ansh62949/Nutrify"
description: "An Indian-food nutrition application with a React frontend and FastAPI backend, combining a 72-dish Indian-food taxonomy with IFCT-based nutrition records, portion correction, and reproducible model experimentation."
isFeatured: true
isDraft: false
---

## Overview

Nutrify is an Indian-food nutrition application with a React frontend and FastAPI backend. It combines a 72-dish Indian-food taxonomy with IFCT-based nutrition records, portion editing and recalculation. The default demo mode uses a mock vision adapter; the fine-tuned Qwen experiment is separate from the application runtime.

---

## The Problem

Most generic nutrition tracking applications fail on Indian dietary workflows:
- **Multi-Dish Complexity:** A typical Indian thali or meal incorporates multiple distinct preparations in varying spatial configurations.
- **Portion & Density Variations:** Estimating volume and nutritional density from 2D images requires nuanced volumetric reasoning.
- **Lack of Localized Taxonomies:** Western nutrition databases lack accurate mappings for Indian preparation styles, cooking mediums, and localized ingredients.
- **Uncertainty & Hallucination Risk:** Black-box vision models frequently misclassify visually similar curries, necessitating human review.

---

## Intended Product Vision & End-to-End Workflow

1. **Meal Photograph Ingestion:** The user captures or uploads a meal photograph via the React/Vite interface.
2. **Food Identification:** Multi-item segmentation and classification algorithms propose candidate dishes.
3. **Portion & Quantity Estimation:** Volumetric estimation routines approximate portions scaled to standard serving units.
4. **Structured Nutrition Lookup:** The backend queries ICMR-NIN Indian Food Composition Tables (IFCT 2017) records to calculate calories, macronutrients, and micronutrients.
5. **Interactive User Correction:** If an automated prediction is uncertain or mistaken, the user directly edits dish identities and portion quantities in the UI.
6. **Dynamic Recalculation:** The FastAPI backend instantly recalculates total meal nutrition deterministically based on verified user inputs.

---

## System Architecture

```text
React 18 + Vite Web Client
        |
        v  (HTTP / REST)
FastAPI REST Backend
        |
        +---> Domain Services: Taxonomy & Nutrition Lookup (IFCT 2017)
        +---> Local Lexical Retrieval Engine
        +---> Configurable Model Adapter Interfaces
                  |---> Mock Adapter (Verified local test execution)
                  +---> Remote / PyTorch Inference (Experimental)
```

The application cleanly decouples deterministic nutrition calculations from experimental machine learning adapters. The domain service handles nutrition lookup, quantity scaling, and taxonomy searches deterministically, ensuring that calculation integrity never relies on unverified model outputs.

---

## Implementation Status & Engineering Honesty

To maintain strict engineering credibility, the project explicitly differentiates verified, working code from planned experimental stages:

### Currently Implemented
- **Nutrition calculation:** calculates energy and macronutrients from per-100 g food records scaled by the selected portion weight.
- **Correction workflow:** the `/correct` API accepts dish and weight edits and recalculates meal totals.
- **Indian Food Taxonomy:** includes a structured 72-dish taxonomy and IFCT-based nutrition mappings.
- **Mock demonstration workflow:** the default adapter returns a fixed sample meal and does not perform image recognition.
- **Backend API:** FastAPI endpoints provide health diagnostics, taxonomy search, nutrition lookup, mock analysis and correction.

### Partially Implemented / Experimental / Future Roadmap
- **Real-Image Multi-Dish Recognition:** Reliable segmentation and identification from arbitrary unconstrained real-world meal photographs remains in active research and development.
- **Real Portion Estimation:** Reliable volumetric portion estimation from 2D smartphone photographs is under experimental modeling.
- **Pretrained LISA, SAM 2, and CLIP Integrations:** Upstream model architectures (LISA, SAM, SAM 2, CLIP, and Qwen vision) are retained in experimental branches and research notebooks, but are not yet bundled into an end-to-end production inference pipeline.
- **Persistent User History:** Database persistence for user meal histories and tracking over time is planned for future product releases.

---

## PyTorch & Fine-Tuning Workflows

The repository includes ten workflow and validation notebooks covering model experimentation and fine-tuning:
- **PyTorch Modeling:** Exploratory notebooks setting up image feature extraction with CLIP and segmentation with Segment Anything (SAM / SAM 2).
- **LoRA & QLoRA Adaptation:** Parameter-efficient fine-tuning experimentation targeting multimodal models with 4-bit quantization.
- **Supervised Fine-Tuning (SFT):** Training pipelines configured with YAML manifests, validation loss evaluation, and GPU preflight guards.
- **Dataset Validation Contracts:** Automated JSON manifest checkers validating image references, split boundaries, and annotation integrity prior to training.

---

## Quality & Testing Verification

The CPU test suite covers the entire core backend and data validation pipelines:
- **62 Core CPU Tests Passed:** Unit tests validating taxonomy search, nutrient arithmetic, and adapter contracts.
- **10 Backend API Tests Passed:** Comprehensive endpoint testing covering `/health`, `/taxonomy/foods`, `/nutrition/lookup`, `/analyze`, and `/correct`.
- **Manifest & Notebook Validators:** Python utilities verifying training YAML configurations, notebook cell syntax, and split manifest integrity.

### Model Experiment Results

- Fine-tuned `Qwen2.5-VL-3B-Instruct` using 4-bit NF4 QLoRA, PEFT and LoRA on a Tesla T4.
- On a 125-image, 40-class holdout, constrained-decoding accuracy increased from **29.6% to 56.0%** after fine-tuning; a CLIP linear probe reached **66.4%**.
- The holdout labels were keyword-derived from recipe titles and used single-dish thumbnails with one seed. These results do not establish multi-dish or portion-estimation accuracy on real meal photographs.
