'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import OverviewTab from '@/components/OverviewTab';
import DeepDiveTab from '@/components/DeepDiveTab';
import PeerBenchmarkTab from '@/components/PeerBenchmarkTab';
import PlacementRecommendationsTab from '@/components/PlacementRecommendationsTab';
import HandleSyncModal from '@/components/HandleSyncModal';
import { LayoutDashboard, LineChart as ChartIcon, Users, Compass, AlertCircle } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000';

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const [handles, setHandles] = useState({
    leetcode: 'neal_wu',
    codeforces: 'tourist',
    hackerrank: 'genghis_code',
    codechef: 'genghis_chef'
  });

  const [dashboardData, setDashboardData] = useState(null);

  const fetchDashboardData = async (targetHandles = handles) => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const response = await fetch(`${API_BASE_URL}/api/dashboard`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(targetHandles)
      });
      if (response.ok) {
        const data = await response.json();
        setDashboardData(data);
      } else {
        throw new Error('Failed to connect to backend server');
      }
    } catch (err) {
      console.warn('Backend unavailable, using resilient fallback data:', err);
      // Fallback demo state for presentation resilience
      const fallbackResponse = await fetch(`${API_BASE_URL}/api/demo-dashboard`).catch(() => null);
      if (fallbackResponse && fallbackResponse.ok) {
        const data = await fallbackResponse.json();
        setDashboardData(data);
      } else {
        // Local baseline state if backend isn't active yet
        setDashboardData(_getFallbackDemoState(targetHandles));
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData(handles);
  }, []);

  const handleSaveHandles = (newHandles) => {
    setHandles(newHandles);
    fetchDashboardData(newHandles);
  };

  const tabs = [
    { id: 'overview', label: 'Overview & Heatmap', icon: LayoutDashboard },
    { id: 'deep-dive', label: 'Deep-Dive Analytics', icon: ChartIcon },
    { id: 'benchmarking', label: 'Peer Benchmarking', icon: Users },
    { id: 'recommendations', label: 'Placement Action Plan', icon: Compass },
  ];

  return (
    <div className="min-h-screen bg-[#0b0f19] text-gray-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Header */}
      <Header
        handles={handles}
        onOpenModal={() => setIsModalOpen(true)}
        onRefresh={() => fetchDashboardData(handles)}
        isLoading={isLoading}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-gray-800 pb-2 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg glow-indigo'
                    : 'text-gray-400 hover:text-white hover:bg-gray-900/60'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Loading Spinner / Content Render */}
        {isLoading && !dashboardData ? (
          <div className="glass-card rounded-2xl p-12 text-center flex flex-col items-center justify-center space-y-3">
            <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-medium text-gray-300">
              Fetching LeetCode, Codeforces, HackerRank data & calculating Placement Readiness Index...
            </p>
          </div>
        ) : dashboardData ? (
          <>
            {activeTab === 'overview' && <OverviewTab data={dashboardData} />}
            {activeTab === 'deep-dive' && <DeepDiveTab data={dashboardData} />}
            {activeTab === 'benchmarking' && <PeerBenchmarkTab benchmark={dashboardData.peer_benchmark} />}
            {activeTab === 'recommendations' && (
              <PlacementRecommendationsTab recommendations={dashboardData.recommendations} />
            )}
          </>
        ) : null}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800/80 bg-gray-950 py-4 text-center text-xs text-gray-500">
        <p>Student Coding Profile & Placement Readiness Aggregator • Built with Next.js, FastAPI & Data Science Engine</p>
      </footer>

      {/* Edit Handles Modal */}
      <HandleSyncModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        currentHandles={handles}
        onSave={handleSaveHandles}
      />
    </div>
  );
}

function _getFallbackDemoState(handles) {
  return {
    handles: handles,
    total_solved: 977,
    easy_solved: 410,
    medium_solved: 435,
    hard_solved: 132,
    acceptance_rate: 76.4,
    highest_contest_rating: 1890,
    current_streak_days: 18,
    max_streak_days: 32,
    platform_breakdown: [
      { platform: 'LeetCode', handle: handles.leetcode, solved_total: 412, easy_count: 160, medium_count: 210, hard_count: 42, max_rating: 1890, current_streak: 18 },
      { platform: 'Codeforces', handle: handles.codeforces, solved_total: 245, easy_count: 110, medium_count: 95, hard_count: 40, max_rating: 1530, current_streak: 9 },
      { platform: 'HackerRank', handle: handles.hackerrank, solved_total: 185, easy_count: 95, medium_count: 70, hard_count: 20, max_rating: 1750, current_streak: 7 },
      { platform: 'CodeChef', handle: handles.codechef, solved_total: 150, easy_count: 70, medium_count: 60, hard_count: 20, max_rating: 1820, current_streak: 6 }
    ],
    topic_mastery: [
      { tag: 'Arrays', solved_count: 145, target_count: 120, mastery_percentage: 100, difficulty_weight: 1.0, status: 'Mastered' },
      { tag: 'Dynamic Programming', solved_count: 42, target_count: 80, mastery_percentage: 52.5, difficulty_weight: 1.5, status: 'Proficient' },
      { tag: 'Trees & Binary Search', solved_count: 58, target_count: 70, mastery_percentage: 82.8, difficulty_weight: 1.3, status: 'Mastered' },
      { tag: 'Graphs', solved_count: 34, target_count: 60, mastery_percentage: 56.6, difficulty_weight: 1.4, status: 'Proficient' },
      { tag: 'Strings & Hash Tables', solved_count: 82, target_count: 90, mastery_percentage: 91.1, difficulty_weight: 1.1, status: 'Mastered' },
      { tag: 'Greedy & Math', solved_count: 60, target_count: 70, mastery_percentage: 85.7, difficulty_weight: 1.1, status: 'Mastered' },
      { tag: 'Recursion & Backtracking', solved_count: 28, target_count: 40, mastery_percentage: 70.0, difficulty_weight: 1.2, status: 'Proficient' },
      { tag: 'Database & System Queries', solved_count: 18, target_count: 40, mastery_percentage: 45.0, difficulty_weight: 1.0, status: 'Developing' }
    ],
    submission_calendar: Array.from({ length: 365 }, (_, i) => ({
      date: new Date(Date.now() - (364 - i) * 86400000).toISOString().split('T')[0],
      count: i > 345 ? 4 : (i % 7 === 0 ? 0 : (i % 3 === 0 ? 5 : 2)),
      level: i > 345 ? 3 : (i % 7 === 0 ? 0 : (i % 3 === 0 ? 4 : 2))
    })),
    pri: {
      total_pri_score: 83.4,
      tier_label: 'Interview Ready (Strong Tech)',
      volume_score: 24.2,
      difficulty_score: 22.8,
      topic_balance_score: 16.8,
      contest_rating_score: 13.35,
      consistency_score: 6.25
    },
    recommendations: [
      {
        id: 'rec_1',
        title: 'Master Dynamic Programming Core Patterns',
        topic: 'Dynamic Programming',
        priority: 'HIGH',
        reasoning: 'Your DP mastery is at 52.5%. Product companies (Amazon, Microsoft, Google) heavily test DP state transitions in technical rounds.',
        target_action: 'Solve 38 problems in Dynamic Programming over the next 14 days.',
        recommended_count: 38,
        estimated_pri_boost: 5.25,
        suggested_problems: [
          { name: 'Coin Change (LC #322)', difficulty: 'Medium', url: 'https://leetcode.com/problems/coin-change/' },
          { name: 'Longest Common Subsequence (LC #1143)', difficulty: 'Medium', url: 'https://leetcode.com/problems/longest-common-subsequence/' },
          { name: 'House Robber II (LC #213)', difficulty: 'Medium', url: 'https://leetcode.com/problems/house-robber-ii/' }
        ]
      },
      {
        id: 'rec_2',
        title: 'Practice SQL Joins & Window Functions',
        topic: 'Database & System Queries',
        priority: 'MEDIUM',
        reasoning: 'SQL assessments are a mandatory round for data science and backend engineering roles.',
        target_action: 'Solve 22 SQL queries in Database topic.',
        recommended_count: 22,
        estimated_pri_boost: 3.5,
        suggested_problems: [
          { name: 'Department Top Three Salaries (LC #185)', difficulty: 'Hard', url: 'https://leetcode.com/problems/department-top-three-salaries/' },
          { name: 'Rank Scores (LC #178)', difficulty: 'Medium', url: 'https://leetcode.com/problems/rank-scores/' }
        ]
      }
    ],
    peer_benchmark: {
      user_pri: 83.4,
      percentile_rank: 89.2,
      cohort_median: 58.5,
      cohort_p75: 72.4,
      cohort_p90: 84.8,
      user_rank: 42,
      total_students: 400,
      category_ranks: { Volume: 91.5, 'Topic Balance': 84.2, 'Contest Rating': 88.0, Consistency: 87.4 }
    }
  };
}
