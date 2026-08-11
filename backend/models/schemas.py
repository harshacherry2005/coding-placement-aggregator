from typing import Dict, List, Optional
from pydantic import BaseModel, Field

class PlatformHandles(BaseModel):
    leetcode: Optional[str] = Field(default="neal_wu", description="LeetCode username")
    codeforces: Optional[str] = Field(default="tourist", description="Codeforces handle")
    hackerrank: Optional[str] = Field(default="genghis_code", description="HackerRank username")
    codechef: Optional[str] = Field(default="genghis_chef", description="CodeChef handle")

class PlatformStats(BaseModel):
    platform: str
    handle: str
    solved_total: int = 0
    easy_count: int = 0
    medium_count: int = 0
    hard_count: int = 0
    rating: int = 0
    max_rating: int = 0
    global_rank: Optional[int] = None
    active_days: int = 0
    current_streak: int = 0
    badges_count: int = 0

class TopicMasteryItem(BaseModel):
    tag: str
    solved_count: int
    target_count: int
    mastery_percentage: float
    difficulty_weight: float
    status: str  # "Mastered", "Proficient", "Developing", "Needs Attention"

class PRIBreakdown(BaseModel):
    total_pri_score: float  # 0 to 100
    tier_label: str  # "Placement Ready (Elite)", "Interview Ready (Strong)", "Developing", "Beginner"
    volume_score: float  # out of 25
    difficulty_score: float  # out of 25
    topic_balance_score: float  # out of 20
    contest_rating_score: float  # out of 15
    consistency_score: float  # out of 15

class PlacementRecommendation(BaseModel):
    id: str
    title: str
    topic: str
    priority: str  # "HIGH", "MEDIUM", "LOW"
    reasoning: str
    target_action: str
    recommended_count: int
    estimated_pri_boost: float
    suggested_problems: List[Dict[str, str]]

class PeerBenchmarkResult(BaseModel):
    user_pri: float
    percentile_rank: float
    cohort_median: float
    cohort_p75: float
    cohort_p90: float
    user_rank: int
    total_students: int
    category_ranks: Dict[str, float]

class SubmissionHeatmapDay(BaseModel):
    date: str  # YYYY-MM-DD
    count: int
    level: int  # 0 to 4 intensity

class AggregatedDashboardData(BaseModel):
    handles: PlatformHandles
    total_solved: int
    easy_solved: int
    medium_solved: int
    hard_solved: int
    acceptance_rate: float
    highest_contest_rating: int
    current_streak_days: int
    max_streak_days: int
    platform_breakdown: List[PlatformStats]
    topic_mastery: List[TopicMasteryItem]
    submission_calendar: List[SubmissionHeatmapDay]
    pri: PRIBreakdown
    recommendations: List[PlacementRecommendation]
    peer_benchmark: PeerBenchmarkResult
