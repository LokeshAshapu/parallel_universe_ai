# Parallel Universe AI 🌌

> *"What if you had chosen a different life?"*

Parallel Universe AI is a production-ready, interactive scenario simulation platform. Instead of a traditional AI chatbot, it acts as a **parallel timeline generator**. Based on personal inputs (decision, age, country, occupation, skills, goals, risk tolerance, and time horizon), it utilizes an orchestrated matrix of 7 AI experts (Career Strategist, Financial Advisor, Psychologist, etc.) to simulate four distinct, year-by-year alternate futures.

---

## Key Features
- **4 Distinct Alternate Futures**: Simulates Optimistic, Balanced, High Risk, and Unexpected Opportunity timelines.
- **7 AI Expert Orchestration**: Parallelized API queries to specialized agents, combining financial projections, emotional wellbeing analysis, career shifts, and macro trend research.
- **Real-Time SSE Streaming**: Progressive rendering client-side via Server-Sent Events (SSE) so users see timelines populating dynamically.
- **Fallback Mock Streamer**: Runs out-of-the-box! If no `NVIDIA_API_KEY` is supplied, the server automatically streams a high-fidelity preset simulation, enabling immediate evaluation of the premium UI and chart interactions.
- **Interactive SVG Charting**: Displays financial (Income/Net Worth) and Happiness progressions.
- **Voice Control**: Includes Web Speech API for voice input of parameters and Text-to-Speech narration of the simulated timelines.
- **Export & Saved History**: PDF exporter (simulated client-side layout print) and database persistence.

---

## Tech Stack
- **Frontend**: React, Next.js (App Router), TypeScript, TailwindCSS, Framer Motion, Lucide Icons.
- **Backend**: Python FastAPI, SQLAlchemy ORM (PostgreSQL database with SQLite auto-fallback), Starlette SSE.
- **AI Model**: NVIDIA NIM API (`meta/llama-3.3-70b-instruct`).

---

## Quick Start (Local Run)

### Method 1: Docker Compose (Recommended)
Launch the frontend, backend, and PostgreSQL database with a single command:
```bash
docker compose up --build
```
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8000`

---

### Method 2: Separate Local Services

#### 1. Backend Setup (FastAPI)
1. Navigate to backend:
   ```bash
   cd backend
   ```
2. Create virtual environment and activate:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Copy environment configuration:
   ```bash
   cp .env.example .env
   ```
   *(Optional: Populate `NVIDIA_API_KEY` inside `.env`. If left empty, it runs in **Mock Fallback Mode**).*
5. Run server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

#### 2. Frontend Setup (Next.js)
1. Navigate to frontend:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy environment configuration:
   ```bash
   cp .env.example .env.local
   ```
4. Run development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000` in your browser.
