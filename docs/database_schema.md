# Database Schema Documentation

This document describes the schema structure, data types, indexes, and design details for the **Parallel Universe AI** relational database.

---

## 1. Schema Overview

The database uses SQLAlchemy ORM mappings, making it compatible with both **PostgreSQL** (production deployment) and **SQLite** (local development and offline fallback).

```
  +----------------------+
  |     simulations      |
  +----------------------+
  | id (PK)              | <--- Primary key (UUIDv4)
  | created_at           | <--- Timestamp (Indexed)
  | decision             |
  | age                  |
  | country              |
  | occupation           |
  | skills               |
  | goals                |
  | risk_tolerance       |
  | time_horizon         |
  | simulation_mode      |
  | timelines_json       | <--- Full text JSON of simulated timelines
  | decision_score       |
  | recommended_timeline |
  | status               | <--- generating | completed | failed
  +----------------------+
```

---

## 2. Table: `simulations`

Stores both user questionnaire parameters and the final coordinated response output from the 7 AI Experts.

| Column | Type (PG) | Type (SQLite) | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `id` | `VARCHAR(36)` | `VARCHAR(36)` | No | *None* | Unique UUIDv4 identifier serving as the primary key. |
| `created_at` | `TIMESTAMP` | `DATETIME` | No | `utcnow()` | Date and time the simulation was created. |
| `decision` | `TEXT` | `TEXT` | No | *None* | The user's hypothetical decision prompt. |
| `age` | `INTEGER` | `INTEGER` | No | *None* | Age parameter. |
| `country` | `VARCHAR(100)`| `VARCHAR(100)`| No | *None* | Target country. |
| `occupation` | `VARCHAR(255)`| `VARCHAR(255)`| No | *None* | Current occupation. |
| `skills` | `TEXT` | `TEXT` | No | *None* | Comma-separated list of skills. |
| `goals` | `TEXT` | `TEXT` | No | *None* | Primary goals. |
| `risk_tolerance` | `VARCHAR(50)` | `VARCHAR(50)` | No | *None* | Risk profile: `low` \| `medium` \| `high`. |
| `time_horizon` | `VARCHAR(50)` | `VARCHAR(50)` | No | *None* | horizon parameter: `5` \| `10` \| `20`. |
| `simulation_mode` | `VARCHAR(50)` | `VARCHAR(50)` | No | `'career'`| Simulation mode category: `education` \| `career` \| `finance` \| `startup` \| `personal` \| `general`. |
| `timelines_json` | `TEXT` / `JSON` | `TEXT` | Yes | `NULL` | Full coordinated JSON output containing the year-by-year nodes. |
| `decision_score` | `FLOAT` | `FLOAT` | Yes | `NULL` | Compounded score (0-100) indicating alignment of inputs. |
| `recommended_timeline` | `VARCHAR(50)` | `VARCHAR(50)` | Yes | `NULL` | Key identifier representing the recommended path (`A`, `B`, `C`, `D`). |
| `status` | `VARCHAR(20)` | `VARCHAR(20)` | No | `'generating'`| State: `'generating'` \| `'completed'` \| `'failed'`. |

---

## 3. Database Indexes

To optimize performance under query loads, the following index structures are maintained:

1. **Primary Key Index**:
   - Column: `id`
   - Purpose: Direct point queries when loading `/dashboard?id=...`.
2. **Chronological Index** (Suggested for production scaling):
   - Column: `created_at`
   - Purpose: Optimizes sorting of historical simulations for list queries `/api/simulations` which display descending timelines.

### Index Creation SQL
```sql
CREATE UNIQUE INDEX pk_simulations ON simulations(id);
CREATE INDEX idx_simulations_created_at ON simulations(created_at DESC);
```
