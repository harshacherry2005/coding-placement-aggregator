# Student Coding Profile & Placement Readiness Aggregator

A unified full-stack analytics platform built with **Next.js (React)**, **FastAPI (Python)**, **Pandas**, **NumPy**, and **Recharts**. It aggregates student coding profiles from **LeetCode**, **Codeforces**, **HackerRank**, and **CodeChef**, calculates a data-driven **Placement Readiness Index (PRI)** composite score (0-100), visualizes topic mastery entropy, submission activity heatmaps, peer cohort benchmarking, and provides AI-driven placement problem set recommendations.

---

## 🌟 Key Features

1. **Multi-Platform Profile Aggregator**:
   - **Codeforces**: Async client fetching user rating, solved problem counts, tags, submission timestamps via REST API.
   - **LeetCode**: GraphQL client querying total solved by difficulty (Easy/Medium/Hard), topic breakdown tags, and active streak calendar.
   - **HackerRank & CodeChef**: Public profile metric parsers and badges counter.
   - **TTL Caching Engine**: In-memory + Redis cache wrapper preventing platform API rate limits.

2. **Placement Readiness Index (PRI) Data Science Engine**:
   - Computes a composite readiness score $PRI \in [0, 100]$ using weighted statistical factors:
     * **Problem Volume Index** ($S_{\text{volume}}$): Logarithmic scaling benchmarked against 650 solved problems.
     * **Difficulty Weight Index** ($S_{\text{diff}}$): Weighted ratio ($1.0 \times \text{Easy} + 2.5 \times \text{Medium} + 5.0 \times \text{Hard}$).
     * **Topic Mastery & Entropy** ($S_{\text{topic}}$): Normalized Shannon Entropy across 8 core DSA domains (Arrays, DP, Graphs, Trees, Strings, Math, Recursion, System Queries).
     * **Contest Rating Index** ($S_{\text{rating}}$): Normalized max rating across competitive platforms.
     * **Consistency Index** ($S_{\text{streak}}$): Exponential decay streak & annual active day factor.

3. **Peer Cohort Benchmarking**:
   - Calculates candidate's percentile rank against class medians ($P_{50}$), $P_{75}$, and $P_{90}$ elite thresholds.

4. **Placement Recommendations Engine**:
   - Identifies topic deficits and delivers prioritized problem sets with estimated PRI score boost.

5. **Modern Glassmorphism UI**:
   - Next.js frontend featuring **Recharts** (Topic Mastery Radar Chart, Platform Difficulty Split Bar Chart, Trajectory Line Chart) and a 365-day submission heatmap grid.

---

## 🏗️ Project Structure

```
coding-placement-aggregator/
├── backend/
│   ├── main.py                     # FastAPI Application Entrypoint
│   ├── requirements.txt            # Python Dependencies
│   ├── models/
│   │   └── schemas.py              # Pydantic Schemas & DTOs
│   ├── services/
│   │   ├── cache_service.py        # In-Memory TTL Cache Engine
│   │   ├── leetcode_service.py     # LeetCode GraphQL Fetcher
│   │   ├── codeforces_service.py   # Codeforces REST Fetcher
│   │   ├── hackerrank_service.py   # HackerRank Scraper
│   │   ├── codechef_service.py     # CodeChef Scraper
│   │   ├── aggregator_service.py   # Async Multi-Platform Coordinator
│   │   ├── pri_engine.py           # Placement Readiness Index Engine
│   │   ├── benchmarking.py         # Cohort Percentile Calculator
│   │   └── recommender.py          # Action Recommendation Engine
│   └── tests/
│       └── test_pri_engine.py      # Pytest Unit Tests
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── globals.css         # Glassmorphism & Custom Tailwind Tokens
    │   │   ├── layout.js           # Next.js App Layout
    │   │   └── page.js             # Dashboard Main Container & Tab Router
    │   └── components/
    │       ├── Header.jsx          # Top Navigation Bar & Sync Status
    │       ├── PRIScoreCard.jsx    # PRI Gauge & Factor Breakdown Card
    │       ├── OverviewTab.jsx     # Master KPIs & 365-Day Activity Heatmap
    │       ├── DeepDiveTab.jsx     # Recharts Radar, Bar, and Line Charts
    │       ├── PeerBenchmarkTab.jsx # Cohort Percentile Comparison
    │       ├── PlacementRecommendationsTab.jsx # Targeted Action Plans
    │       └── HandleSyncModal.jsx # Platform Handle Connector Form
    ├── package.json
    └── next.config.mjs
```

---

## 🚀 Quick Setup & Installation Guide

### Prerequisites
- **Node.js**: v18.0.0 or later (`node --version`)
- **Python**: 3.10 or later (`python --version`)

---

### Step 1: Backend Setup (FastAPI)

1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```

2. Create and activate a Python virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```

3. Install required Python packages:
   ```bash
   pip install -r requirements.txt
   ```

4. Run unit tests to verify mathematical calculation:
   ```bash
   pytest tests/
   ```

5. Launch the FastAPI server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   *FastAPI interactive API docs will be live at: [http://localhost:8000/docs](http://localhost:8000/docs)*

---

### Step 2: Frontend Setup (Next.js)

1. Navigate to the `frontend/` directory in a new terminal window:
   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Start the Next.js development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to explore the aggregator dashboard!

---

## 🔧 Environment Configuration (`.env.example`)

Create a `.env` file in the `backend/` folder if you wish to override default configuration:

```env
# Server Settings
PORT=8000
HOST=0.0.0.0
DEBUG=True

# Cache TTL (in seconds)
CACHE_TTL_SECONDS=1800

# Redis Cache URL (Optional - fallback to thread-safe in-memory cache if not provided)
REDIS_URL=redis://localhost:6379/0

# Next.js API Base URL (in frontend/.env.local)
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## 🧪 Mathematical Formulation of PRI Composite Score

$$PRI = \min\left(100, S_{\text{volume}} + S_{\text{diff}} + S_{\text{topic}} + S_{\text{rating}} + S_{\text{streak}}\right)$$

- **Volume Factor** ($S_{\text{volume}} \le 25$): $25 \times \frac{\log(1 + N_{\text{solved}})}{\log(1 + 650)}$
- **Difficulty Factor** ($S_{\text{diff}} \le 25$): $25 \times \frac{1.0 N_{\text{easy}} + 2.5 N_{\text{medium}} + 5.0 N_{\text{hard}}}{1250}$
- **Topic Entropy Factor** ($S_{\text{topic}} \le 20$): $20 \times \left(0.6 \times \text{Coverage} + 0.4 \times \frac{-\sum p_i \ln(p_i)}{\ln(k)}\right)$
- **Rating Factor** ($S_{\text{rating}} \le 15$): Normalized tier scaling ($1200 \rightarrow 2000+$ rating)
- **Streak Factor** ($S_{\text{streak}} \le 15$): Decay scaling on continuous active days.
