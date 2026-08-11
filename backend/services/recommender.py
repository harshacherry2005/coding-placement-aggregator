from typing import List
from models.schemas import PlacementRecommendation, TopicMasteryItem, PRIBreakdown

def generate_placement_recommendations(
    topic_items: List[TopicMasteryItem],
    pri: PRIBreakdown,
    current_streak: int
) -> List[PlacementRecommendation]:
    """
    Generates dynamic, high-impact problem set recommendations based on topic gaps & PRI breakdown.
    """
    recommendations: List[PlacementRecommendation] = []
    
    # Sort topics by lowest mastery percentage first
    weak_topics = sorted(topic_items, key=lambda x: x.mastery_percentage)

    rec_id = 1
    for topic in weak_topics[:3]:
        if topic.mastery_percentage < 65.0:
            target_add = min(30, topic.target_count - topic.solved_count)
            target_add = max(10, target_add)

            if topic.tag == "Dynamic Programming":
                title = "Master Dynamic Programming Core Patterns"
                reasoning = f"Your DP mastery is at {topic.mastery_percentage}%. Product companies (Amazon, Microsoft, Google) heavily test DP state transitions in initial technical rounds."
                suggested = [
                    {"name": "Coin Change (LC #322)", "difficulty": "Medium", "url": "https://leetcode.com/problems/coin-change/"},
                    {"name": "Longest Common Subsequence (LC #1143)", "difficulty": "Medium", "url": "https://leetcode.com/problems/longest-common-subsequence/"},
                    {"name": "House Robber II (LC #213)", "difficulty": "Medium", "url": "https://leetcode.com/problems/house-robber-ii/"},
                    {"name": "Edit Distance (LC #72)", "difficulty": "Hard", "url": "https://leetcode.com/problems/edit-distance/"}
                ]
            elif topic.tag == "Graphs":
                title = "Strengthen Graph Traversal & Shortest Path"
                reasoning = f"Graph mastery currently at {topic.mastery_percentage}%. Topological sort, Dijkstra's algorithm, and BFS/DFS grid problems appear frequently."
                suggested = [
                    {"name": "Course Schedule (LC #207)", "difficulty": "Medium", "url": "https://leetcode.com/problems/course-schedule/"},
                    {"name": "Number of Islands (LC #200)", "difficulty": "Medium", "url": "https://leetcode.com/problems/number-of-islands/"},
                    {"name": "Network Delay Time (LC #743)", "difficulty": "Medium", "url": "https://leetcode.com/problems/network-delay-time/"}
                ]
            elif topic.tag == "Trees & Binary Search":
                title = "Elevate Tree Recursion & BST Operations"
                reasoning = f"Trees & BST problems represent {topic.mastery_percentage}% mastery. Essential for clear code structure and binary search bounds."
                suggested = [
                    {"name": "Lowest Common Ancestor of a Binary Tree (LC #236)", "difficulty": "Medium", "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/"},
                    {"name": "Binary Tree Zigzag Level Order Traversal (LC #103)", "difficulty": "Medium", "url": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/"},
                    {"name": "Validate Binary Search Tree (LC #98)", "difficulty": "Medium", "url": "https://leetcode.com/problems/validate-binary-search-tree/"}
                ]
            elif topic.tag == "Database & System Queries":
                title = "Practice SQL Joins & Window Functions"
                reasoning = "SQL assessment is a major elimination round for data science and full-stack engineering roles."
                suggested = [
                    {"name": "Department Top Three Salaries (LC #185)", "difficulty": "Hard", "url": "https://leetcode.com/problems/department-top-three-salaries/"},
                    {"name": "Rank Scores (LC #178)", "difficulty": "Medium", "url": "https://leetcode.com/problems/rank-scores/"}
                ]
            else:
                title = f"Expand Problem Set in {topic.tag}"
                reasoning = f"{topic.tag} is currently at {topic.mastery_percentage}% mastery. Solving {target_add} additional medium problems will boost your PRI balance."
                suggested = [
                    {"name": f"Top 15 {topic.tag} Essentials Set", "difficulty": "Medium", "url": "https://leetcode.com/problemset/all/"}
                ]

            recommendations.append(PlacementRecommendation(
                id=f"rec_{rec_id}",
                title=title,
                topic=topic.tag,
                priority="HIGH" if topic.mastery_percentage < 40 else "MEDIUM",
                reasoning=reasoning,
                target_action=f"Solve {target_add} problems in {topic.tag} over the next 14 days.",
                recommended_count=target_add,
                estimated_pri_boost=round(3.5 * topic.difficulty_weight, 1),
                suggested_problems=suggested
            ))
            rec_id += 1

    # Streak / Consistency Recommendation
    if current_streak < 7:
        recommendations.append(PlacementRecommendation(
            id=f"rec_{rec_id}",
            title="Establish Daily Problem Solving Streak",
            topic="Consistency Index",
            priority="HIGH",
            reasoning=f"Your active streak is {current_streak} days. Consistency accounts for 15% of your Placement Readiness Index.",
            target_action="Maintain a continuous 14-day submission streak by completing 1 problem daily.",
            recommended_count=14,
            estimated_pri_boost=5.0,
            suggested_problems=[
                {"name": "Daily LeetCode Challenge", "difficulty": "Medium", "url": "https://leetcode.com/problemset/all/"}
            ]
        ))

    return recommendations
