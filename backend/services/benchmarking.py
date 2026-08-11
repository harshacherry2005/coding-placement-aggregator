import numpy as np
import pandas as pd
from typing import List, Dict
from models.schemas import PeerBenchmarkResult

# Simulated cohort database (Class of 2026 CS & IT placement candidates)
np.random.seed(42)
COHORT_PRI_SCORES = np.concatenate([
    np.random.normal(loc=45, scale=12, size=150),  # Beginners & Developing
    np.random.normal(loc=68, scale=10, size=180),  # Strong candidates
    np.random.normal(loc=86, scale=6, size=70)     # Elite candidates
])
COHORT_PRI_SCORES = np.clip(COHORT_PRI_SCORES, 15.0, 98.0)

def compute_peer_benchmarks(user_pri: float) -> PeerBenchmarkResult:
    """
    Computes candidate's cohort percentile rank, class medians, and tier placement using Pandas & NumPy.
    """
    df = pd.DataFrame({"pri": COHORT_PRI_SCORES})
    
    total_students = len(df) + 1
    less_than = (df["pri"] < user_pri).sum()
    percentile = float(round((less_than / len(df)) * 100.0, 1))

    user_rank = int(np.sum(df["pri"] > user_pri) + 1)
    median = float(round(df["pri"].median(), 1))
    p75 = float(round(df["pri"].quantile(0.75), 1))
    p90 = float(round(df["pri"].quantile(0.90), 1))

    category_ranks = {
        "Volume": float(round(min(99.0, percentile * 1.05), 1)),
        "Topic Balance": float(round(min(99.0, percentile * 0.95), 1)),
        "Contest Rating": float(round(min(99.0, percentile * 1.02), 1)),
        "Consistency": float(round(min(99.0, percentile * 0.98), 1)),
    }

    return PeerBenchmarkResult(
        user_pri=user_pri,
        percentile_rank=percentile,
        cohort_median=median,
        cohort_p75=p75,
        cohort_p90=p90,
        user_rank=user_rank,
        total_students=total_students,
        category_ranks=category_ranks
    )
