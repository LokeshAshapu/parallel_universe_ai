# System Architecture & Design

This document details the architectural layout, data flow, database schemas, and design patterns utilized in **Parallel Universe AI**.

---

## 1. System Overview

Parallel Universe AI utilizes a decoupled client-server architecture. The frontend is built on Next.js (TypeScript) to provide a premium interactive UI, and the backend is built on FastAPI (Python) to manage AI expert orchestration, stream responses using Server-Sent Events (SSE), and handle persistent storage.

```mermaid
graph TD
    User([User's Browser]) <--> |SSE / REST| FE[Next.js Frontend]
    FE <--> |JSON / SSE Stream| BE[FastAPI Backend]
    BE <--> |SQLAlchemy| DB[(PostgreSQL / SQLite)]
    BE <--> |OpenAI-Compatible HTTPS| NV[NVIDIA NIM Cloud]
    NV <--> |Completion API| LLM[Llama 3.3 70B Instruct]
```

---

## 2. System Design & Streaming Data Flow

The platform relies on Server-Sent Events (SSE) to deliver token-by-token simulations. The AI Orchestrator divides the workload into multiple parallel expert chains to analyze trends, financial status, and psychometrics, then uses a synthesizer to stream the unified output.

### Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor User as User Browser
    participant FE as Next.js Frontend
    participant BE as FastAPI Backend
    participant DB as SQLite/PostgreSQL
    participant NV as NVIDIA NIM API

    User->>FE: Fills questionnaire & clicks "Explore"
    FE->>BE: POST /api/simulate (user input parameters)
    Note over BE: Initialize User Session & DB record
    BE->>DB: Write initial Simulation metadata (status=generating)
    BE->>User: Establishes SSE stream connection
    
    rect rgb(20, 20, 30)
        Note over BE, NV: Expert Orchestration Phase
        BE->>NV: Call Trend Researcher + Career Strategist (Determine 4 scenarios)
        NV-->>BE: Returns raw timeline steps
        
        par Parallel Execution for Scenario A, B, C, D
            BE->>NV: Process Scenario with Financial, Psych & Risk Experts
            NV-->>BE: Stream chunk-by-chunk details
        end
    end

    BE-->>FE: Stream SSE message (type: status, message: "Analyzing timeline...")
    BE-->>FE: Stream SSE message (type: timeline_chunk, timeline: "A", data: ...)
    BE-->>FE: Stream SSE message (type: timeline_chunk, timeline: "B", data: ...)
    BE-->>FE: Stream SSE message (type: timeline_chunk, timeline: "C", data: ...)
    BE-->>FE: Stream SSE message (type: timeline_chunk, timeline: "D", data: ...)
    
    Note over BE: Combined results fully received
    BE->>DB: Update Simulation record (status=completed, data=full_json)
    BE-->>FE: Stream SSE message (type: complete, simulation_id: "...")
    FE->>User: Render charts, comparison table, and play confetti
```

---

## 3. Database Schema

The system supports a dual-database fallback: **PostgreSQL** in production (Docker Compose) and **SQLite** locally for easy setup.

```mermaid
erDiagram
    SIMULATIONS {
        string id PK "UUID"
        datetime created_at
        string decision
        integer age
        string country
        string occupation
        string skills
        string goals
        string risk_tolerance
        string time_horizon
        string simulation_mode
        text timelines_json "Full structured output from 7 experts"
        float decision_score
        string recommended_timeline
        string status "generating | completed | failed"
    }
```

### Table Definitions

#### `simulations` Table
Stores user parameters and the resulting generated timeline structures.

| Column Name | Data Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `VARCHAR(36)` | PRIMARY KEY | Unique simulation identifier (UUIDv4) |
| `created_at` | `TIMESTAMP` | DEFAULT now() | Date and time the simulation was run |
| `decision` | `TEXT` | NOT NULL | The "What if..." question posed by the user |
| `age` | `INTEGER` | NOT NULL | The user's age at the time of simulation |
| `country` | `VARCHAR(100)` | NOT NULL | The country where the simulation is set |
| `occupation` | `VARCHAR(255)` | NOT NULL | Current occupation of the user |
| `skills` | `TEXT` | NOT NULL | Comma-separated list of skills |
| `goals` | `TEXT` | NOT NULL | Goals and objectives of the user |
| `risk_tolerance`| `VARCHAR(50)` | NOT NULL | Risk setting: `low` \| `medium` \| `high` |
| `time_horizon` | `VARCHAR(50)` | NOT NULL | Planning horizon: `5` \| `10` \| `20` years |
| `simulation_mode` | `VARCHAR(50)` | NOT NULL | Category: `education` \| `career` \| `finance` \| `startup` \| `personal` \| `general` |
| `timelines_json`| `JSONB` / `TEXT` | NULLABLE | JSON string storing the 4 generated timelines |
| `decision_score`| `FLOAT` | NULLABLE | Overall calculated decision compatibility score |
| `recommended_timeline` | `VARCHAR(50)` | NULLABLE | Key identifier (`A`, `B`, `C`, `D`) for recommendation |
| `status` | `VARCHAR(20)` | DEFAULT 'generating'| Simulation status: `generating`, `completed`, `failed` |

---

## 4. Engineering Challenges & Mitigations

### Challenge 1: LLM Latency for 7 Experts
* **Problem**: Orchestrating 7 different AI experts across 4 timelines sequentially would result in a 25–40 second wait, which harms the user experience.
* **Mitigation**: 
  1. We combine the roles into focused multi-agent prompt matrices, executing them in parallel.
  2. We stream intermediate results (status updates and partial JSON blocks) immediately to the frontend.
  3. We implement a custom client-side JSON parser that displays details progressively as they stream.

### Challenge 2: Model Output Validation
* **Problem**: LLMs can occasionally return invalid JSON, breaking the UI parser.
* **Mitigation**: We enforce JSON output formatting using structured prompt formats and Pydantic schemas in Python. The backend catches syntax anomalies and falls back to a clean retry or sanitizes the JSON using regular expressions before sending.

### Challenge 3: Free Tier & Offline Usability
* **Problem**: Users may run the app locally without an active NVIDIA API key.
* **Mitigation**: We provide an automatic **Fallback Mock Streamer** in the backend. If `NVIDIA_API_KEY` is empty, it simulates an authentic, token-by-token streaming experience using highly detailed pre-configured timelines.

---

## 5. Future Improvements

1. **Vector-Search Historical Database**: Use vector embeddings (via pgvector) to match a user's scenario with millions of real-world career paths scraped from LinkedIn or database sources to increase realism.
2. **Interactive Node Editing**: Allow the user to "branch" from a year in their simulated timeline (e.g., Year 3 in Timeline C) and create another micro-simulation.
3. **Multi-User Collaboration**: Share live simulations via WebSockets where multiple users can vote on decisions in real-time.
