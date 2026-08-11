import math
import numpy as np
import pandas as pd
from typing import Dict, Any, List, Tuple
from models.schemas import PRIBreakdown, TopicMasteryItem

# Core DSA Topic Targets for Tech Placement
TARGET_TOPICS = {
    "Arrays": {"target": 120, "weight": 1.0, "aliases": ["Array", "arrays", "implementation", "Two Pointers", "Sliding Window"]},
    "Dynamic Programming": {"target": 80, "weight": 1.5, "aliases": ["Dynamic Programming", "dp", "Dynamic programming"]},
    "Trees & Binary Search": {"target": 70, "weight": 1.3, "aliases": ["Tree", "Binary Search", "Binary Search Tree", "trees"]},
    "Graphs": {"target": 60, "weight": 1.4, "aliases": ["Graph", "graphs", "Depth-First Search", "Breadth-First Search", "Shortest Path"]},
    "Strings & Hash Tables": {"target": 90, "weight": 1.1, "aliases": ["String", "Hash Table", "strings", "hash-table"]},
    "Greedy & Math": {"target": 70, "weight": 1.1, "aliases": ["Greedy", "Math", "math", "greedy", "Bit Manipulation"]},
    "Recursion & Backtracking": {"target": 40, "weight": 1.2, "aliases": ["Backtracking", "Recursion", "dfs"]},
    "Database & System Queries": {"target": 40, "weight": 1.0, "aliases": ["Database", "SQL", "sql"]}
}

def calculate_placement_readiness_index(
    total_solved: int,
    easy_count: int,
    medium_count: int,
    hard_count: int,
    max_rating: int,
    current_streak: int,
    active_days: int,
    raw_topic_counts: Dict[str, int]
) -> Tuple[PRIBreakdown, List[TopicMasteryItem]]:
    """
    Computes Placement Readiness Index (PRI) composite score (0-100) using NumPy/Pandas.
    """
    # 1. Volume Score (max 25)
    # Logarithmic scaling benchmarked against 650 problems target
    volume_score = min(25.0, 25.0 * (math.log(1 + total_solved) / math.log(1 + 650)))

    # 2. Difficulty Score (max 25)
    weighted_diff = (1.0 * easy_count) + (2.5 * medium_count) + (5.0 * hard_count)
    difficulty_score = min(25.0, 25.0 * (weighted_diff / 1250.0))

    # 3. Topic Mastery & Entropy Balance Score (max 20)
    topic_items, entropy_balance = _analyze_topic_mastery(raw_topic_counts)
    
    # Topic coverage ratio
    mastered_ratio = np.mean([item.mastery_percentage / 100.0 for item in topic_items]) if topic_items else 0.0
    topic_balance_score = float(np.clip((mastered_ratio * 0.6 + entropy_balance * 0.4) * 20.0, 0.0, 20.0))

    # 4. Contest Rating Score (max 15)
    # 1200 rating baseline (0 pts) to 2000+ max rating (15 pts)
    if max_rating <= 1200:
        rating_score = max(0.0, (max_rating / 1200.0) * 3.0)
    else:
        rating_score = min(15.0, 3.0 + 12.0 * ((max_rating - 1200) / 800.0))

    # 5. Consistency / Streak Score (max 15)
    streak_factor = min(1.0, current_streak / 30.0)
    active_factor = min(1.0, active_days / 180.0)
    consistency_score = min(15.0, (streak_factor * 0.6 + active_factor * 0.4) * 15.0)

    # Composite PRI Sum
    total_pri = round(volume_score + difficulty_score + topic_balance_score + rating_score + consistency_score, 1)
    total_pri = float(np.clip(total_pri, 0.0, 100.0))

    # Tier Classification
    if total_pri >= 85.0:
        tier_label = "Placement Ready (Elite - Tier 1 Product)"
    elif total_pri >= 70.0:
        tier_label = "Interview Ready (Strong Tech)"
    elif total_pri >= 50.0:
        tier_label = "Developing (Good Base)"
    else:
        tier_label = "Beginner (Core Foundations)"

    breakdown = PRIBreakdown(
        total_pri_score=total_pri,
        tier_label=tier_label,
        volume_score=round(volume_score, 1),
        difficulty_score=round(difficulty_score, 1),
        topic_balance_score=round(topic_balance_score, 1),
        contest_rating_score=round(rating_score, 1),
        consistency_score=round(consistency_score, 1)
    )

    return breakdown, topic_items

def _analyze_topic_mastery(raw_topic_counts: Dict[str, int]) -> Tuple[List[TopicMasteryItem], float]:
    """
    Maps raw tag counts from LeetCode/Codeforces to core target topics and computes Shannon Entropy.
    """
    mapped_counts = {topic: 0 for topic in TARGET_TOPICS}

    for tag, count in raw_topic_counts.items():
        matched = False
        for target_key, config in TARGET_TOPICS.items():
            if any(alias.lower() in tag.lower() for alias in config["aliases"]):
                mapped_counts[target_key] += count
                matched = True
                break
        if not matched:
            mapped_counts["Arrays"] += count  # default fallback

    topic_items: List[TopicMasteryItem] = []
    counts_array = []

    for topic, config in TARGET_TOPICS.items():
        solved = mapped_counts[topic]
        target = config["target"]
        mastery_pct = float(np.clip(round((solved / target) * 100.0, 1), 0.0, 100.0))
        counts_array.append(solved + 1)  # laplace smoothing for entropy

        if mastery_pct >= 80.0:
            status = "Mastered"
        elif mastery_pct >= 50.0:
            status = "Proficient"
        elif mastery_pct >= 25.0:
            status = "Developing"
        else:
            status = "Needs Attention"

        topic_items.append(TopicMasteryItem(
            tag=topic,
            solved_count=solved,
            target_count=target,
            mastery_percentage=mastery_pct,
            difficulty_weight=config["weight"],
            status=status
        ))

    # Compute Normalized Shannon Entropy across topic distribution
    probs = np.array(counts_array) / float(np.sum(counts_array))
    entropy = -np.sum(probs * np.log(probs))
    max_entropy = np.log(len(TARGET_TOPICS))
    normalized_entropy = float(entropy / max_entropy)

    return topic_items, normalized_entropy
