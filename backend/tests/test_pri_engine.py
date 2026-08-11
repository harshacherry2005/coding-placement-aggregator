from services.pri_engine import calculate_placement_readiness_index

def test_pri_engine_basic_calculation():
    raw_topics = {
        "Array": 120,
        "Dynamic Programming": 60,
        "Tree": 50,
        "Graph": 40,
        "String": 70,
        "Math": 45,
        "Backtracking": 25,
        "Database": 30
    }
    
    breakdown, topic_items = calculate_placement_readiness_index(
        total_solved=550,
        easy_count=200,
        medium_count=280,
        hard_count=70,
        max_rating=1850,
        current_streak=21,
        active_days=160,
        raw_topic_counts=raw_topics
    )

    assert breakdown.total_pri_score >= 70.0
    assert breakdown.total_pri_score <= 100.0
    assert len(topic_items) == 8
    assert breakdown.tier_label in [
        "Placement Ready (Elite - Tier 1 Product)",
        "Interview Ready (Strong Tech)",
        "Developing (Good Base)",
        "Beginner (Core Foundations)"
    ]

def test_pri_engine_beginner_scaling():
    breakdown, topic_items = calculate_placement_readiness_index(
        total_solved=40,
        easy_count=30,
        medium_count=10,
        hard_count=0,
        max_rating=1100,
        current_streak=2,
        active_days=10,
        raw_topic_counts={"Array": 20}
    )

    assert breakdown.total_pri_score < 50.0
    assert breakdown.volume_score < 15.0
