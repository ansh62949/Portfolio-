---
title: "HerRide"
slug: "herride"
client: "Real-Time Women-Centric Ride-Hailing Platform"
category: "Backend & Distributed Systems"
services: "Java 21, Spring Boot 3.5, Apache Kafka, Redis GEO, PostgreSQL 16, STOMP"
year: "2026"
featuredImage: "./images/herride/1.jpg"
imageTwo: "./images/herride/2.jpg"
imageThree: "./images/herride/3.jpg"
imageFour: "./images/herride/4.jpg"
liveSite: "https://herride-six.vercel.app/"
github: "https://github.com/ansh62949/Herride"
description: "A safety-first ride-hailing MVP connecting verified female drivers with passengers, powered by Redis GEO driver matching, Kafka event streaming, and STOMP WebSockets."
isFeatured: true
isDraft: false
---

## Overview

**HerRide** is a safety-first mobility startup MVP concept and real-time ride-hailing platform engineered exclusively for women in India. The platform addresses urban transportation safety by connecting female passengers with verified female drivers, backed by real-time spatial proximity matching, emergency SOS telemetry pipelines, and command-center GPS shielding.

To deliver real-time responsiveness without blocking critical request threads, HerRide is built on a distributed backend architecture combining **Java 21**, **Spring Boot 3.5**, **Redis 7 GEO spatial indexing**, **Apache Kafka 3.x event streams**, and **STOMP WebSockets**.

---

## The Problem

Women across Indian urban centers face persistent safety anxieties during daily commutes:
- **Unverified Driver Identities:** Conventional ride platforms do not guarantee verified female drivers for late-night or solitary rides.
- **Database Proximity Bottlenecks:** Querying driver locations within a 3–5 km radius using SQL relational databases causes expensive, high-latency table scans.
- **Slow Emergency Escalation:** Traditional monoliths process SOS alerts synchronously on API request threads, risking timeouts during high-load traffic spikes.
- **High-Frequency Chat Overhead:** Writing transient in-ride driver/passenger messaging directly to persistent disk storage degrades database I/O performance.

---

## System Architecture

```text
+----------------------------------------------------------------+
|                   Client Layer (React 18 + Zustand)             |
|       Rider Web App  ·  Driver Web App  ·  Admin Safety Board   |
+----------------------------------------------------------------+
                         |
                         v (HTTPS REST / WSS STOMP)
+----------------------------------------------------------------+
|                   Spring Boot 3.5 Core Gateway                  |
|     Spring Security (JWT) · Trip Service · Safety Service      |
+----------------------------------------------------------------+
             /                     |                    \
            /                      |                     \
           v                       v                      v
+--------------------+   +-------------------+   +---------------+
|     Redis 7 GEO    |   |   Apache Kafka    |   | PostgreSQL 16 |
|  Spatial In-Memory |   | 4 Decoupled Topics|   | Relational DB |
+--------------------+   +-------------------+   +---------------+
                                   |
                                   v (trip.sos)
                         +-------------------+
                         | Termii SMS Alerts |
                         | & Admin Dispatch  |
                         +-------------------+
```

---

## Core Engineering Implementations

### 1. Sub-Second Driver Proximity Matching with Redis GEO
- Online drivers broadcast coordinate pings every 8 seconds via `POST /api/v1/drivers/location`.
- The backend writes coordinates directly to a Redis geospatial index using `GEOADD drivers:geo <longitude> <latitude> <driverId>`.
- When a rider requests nearby vehicles, the backend performs a radial query using `GEORADIUS drivers:geo <lng> <lat> 5 km`.
- This eliminates all SQL geometric full-table scans, returning nearby active drivers in sub-milliseconds to render animated moving icons on the client map.

### 2. Decoupled Event-Driven Pipeline via Apache Kafka
Key lifecycle events are published asynchronously to four dedicated Kafka topics:
- `trip.requested`: Decouples driver dispatch matching algorithms from API request threads.
- `trip.accepted`: Alerts riders that a driver has matched.
- `trip.completed`: Triggers dashboard metrics calculation and asynchronous invoice generation.
- `trip.sos`: High-priority safety topic that instantly dispatches emergency alerts without blocking API execution.

### 3. Emergency SOS Escalation & Dispatch Center
- Triggering the SOS alarm immediately publishes an event to the `trip.sos` Kafka topic.
- An asynchronous consumer triggers the **Termii SMS Gateway**, sending an emergency SMS with a real-time Google Maps live-tracking link directly to all linked Trusted Contacts.
- Simultaneously, telemetry data is broadcast over STOMP WebSockets to `/topic/admin/sos`, flashing an audio-visual emergency alarm on the **Admin Safety Dispatch Board**.

### 4. Bilateral In-Memory STOMP WebSockets Chat
- Active in-ride messaging between rider and driver is routed over STOMP WebSockets on `/topic/trips/{tripId}/chat`.
- To prevent heavy disk writes for ephemeral communications, chat messages are cached in a thread-safe `ConcurrentHashMap` during the active trip.
- When the trip completes, the cache is cleanly purged, preserving database performance.

### 5. Localized Indian Mobility Features & Safety Rules
- **Female-Only Enforcement:** Signup API validates gender strictly as `FEMALE` for both drivers and riders; non-female registrations are rejected at the security filter layer.
- **Mobile OTP Authentication:** Passwordless phone number + verification OTP login inspired by top Indian apps.
- **Five Vehicle Tiers:** Bike, Auto Rickshaw, Mini, Sedan, and SUV.
- **Resilient Payment Simulator:** Fallback circuit breaker supporting UPI (GPay, PhonePe, Paytm), RuPay Cards, and Netbanking.
