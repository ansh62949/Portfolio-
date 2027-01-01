---
title: "HerRide"
slug: "herride"
client: "Real-Time Women-Centric Ride-Hailing Platform"
category: "Backend & Distributed Systems"
services: "Java 21, Spring Boot, Apache Kafka, Redis GEO, PostgreSQL, React"
year: "2026"
featuredImage: "./images/herride/1.jpg"
imageTwo: "./images/herride/2.jpg"
imageThree: "./images/herride/3.jpg"
imageFour: "./images/herride/4.jpg"
liveSite: "https://herride-six.vercel.app/"
github: "https://github.com/ansh62949/Herride"
description: "A women-focused ride-hailing MVP with trip management, Redis GEO driver discovery, safety workflows, Kafka event processing and an admin dispatch interface."
isFeatured: true
isDraft: false
---

## Problem

Women riders may want a ride-hailing option with verified women drivers and safety workflows. HerRide explores a mobility MVP spanning rider, driver and admin interfaces.

## What I built

- **Driver discovery:** Redis GEO indexes available driver locations. Trip matching searches within 10 km.
- **Matching:** verified, online women drivers are scored on distance (40%), rating (30%), acceptance rate (20%) and idle time (10%).
- **Event-driven trips:** Kafka carries request, acceptance, status, completion and cancellation events; local Spring events are available as a fallback.
- **Authentication:** stateless JWT security for REST APIs with refresh-token rotation.
- **Safety:** SOS alerts, trusted contacts and ride sharing.

## Architecture

```text
React rider / driver / admin
          |
       Spring Boot (JWT, trip and safety services)
          |
          +-- Redis GEO: nearby drivers
          +-- PostgreSQL: trip records
          +-- Kafka: trip and safety events
          +-- STOMP: updates to clients
```

## Engineering decision

Redis GEO supports radius-based driver discovery without repeatedly scanning relational trip data. Kafka separates lifecycle events from their consumers; Spring events provide a local fallback. The implementation is a portfolio MVP rather than a verified production-scale mobility platform.

## Limitations

The frontend demo uses simulated coordinates around Delhi, not live GPS. WebSocket paths are not JWT-protected in the same way as REST APIs. No production load or emergency-response guarantees are claimed.

[Repository](https://github.com/ansh62949/Herride) · [Live demo](https://herride-six.vercel.app/) · [API docs](https://herride.onrender.com/swagger-ui.html)
