'use client';

import React from 'react';
import { CheckCircle, Trophy, Flame, Target, ExternalLink, Activity } from 'lucide-react';
import PRIScoreCard from './PRIScoreCard';

export default function OverviewTab({ data }) {
  if (!data) return null;

  return (
    <div className="space-y-6">
      {/* Placement Readiness Index Hero Card */}
      <PRIScoreCard pri={data.pri} />

      {/* Master KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Solved */}
        <div className="glass-card glass-card-hover rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-400">Total Solved</p>
            <h3 className="text-2xl font-bold text-white mt-1">{data.total_solved}</h3>
            <p className="text-[11px] text-emerald-400 mt-1">
              Easy: {data.easy_solved} | Med: {data.medium_solved} | Hard: {data.hard_solved}
            </p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <CheckCircle className="h-5 w-5" />
          </div>
        </div>

        {/* Highest Contest Rating */}
        <div className="glass-card glass-card-hover rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-400">Highest Rating</p>
            <h3 className="text-2xl font-bold text-white mt-1">{data.highest_contest_rating}</h3>
            <p className="text-[11px] text-indigo-400 mt-1">Codeforces / LeetCode Rating</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <Trophy className="h-5 w-5" />
          </div>
        </div>

        {/* Active Streak */}
        <div className="glass-card glass-card-hover rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-400">Current Streak</p>
            <h3 className="text-2xl font-bold text-white mt-1">{data.current_streak_days} Days</h3>
            <p className="text-[11px] text-amber-400 mt-1">Max Streak: {data.max_streak_days} Days</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Flame className="h-5 w-5" />
          </div>
        </div>

        {/* Acceptance Rate */}
        <div className="glass-card glass-card-hover rounded-xl p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-400">Acceptance Rate</p>
            <h3 className="text-2xl font-bold text-white mt-1">{data.acceptance_rate}%</h3>
            <p className="text-[11px] text-gray-400 mt-1">Submission Efficiency</p>
          </div>
          <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Target className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* 365-Day Activity Heatmap Grid */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">365-Day Activity & Submission Heatmap</h3>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>Less</span>
            <span className="w-3 h-3 rounded-sm heatmap-lvl-0 inline-block border border-gray-800" />
            <span className="w-3 h-3 rounded-sm heatmap-lvl-1 inline-block" />
            <span className="w-3 h-3 rounded-sm heatmap-lvl-2 inline-block" />
            <span className="w-3 h-3 rounded-sm heatmap-lvl-3 inline-block" />
            <span className="w-3 h-3 rounded-sm heatmap-lvl-4 inline-block" />
            <span>More</span>
          </div>
        </div>

        {/* Heatmap Grid Matrix */}
        <div className="overflow-x-auto pb-2">
          <div className="grid grid-rows-7 grid-flow-col gap-1 min-w-[750px]">
            {data.submission_calendar.map((day, idx) => (
              <div
                key={idx}
                title={`${day.date}: ${day.count} submissions`}
                className={`w-2.5 h-2.5 rounded-sm transition-all duration-150 hover:scale-125 ${
                  day.level === 0 ? 'heatmap-lvl-0 border border-gray-800/60' :
                  day.level === 1 ? 'heatmap-lvl-1' :
                  day.level === 2 ? 'heatmap-lvl-2' :
                  day.level === 3 ? 'heatmap-lvl-3' : 'heatmap-lvl-4'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Platform Breakdown Cards */}
      <div>
        <h3 className="text-sm font-semibold text-gray-300 mb-3">Connected Platform Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.platform_breakdown.map((p, idx) => (
            <div key={idx} className="glass-card glass-card-hover rounded-xl p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-white text-sm">{p.platform}</span>
                  <span className="text-xs text-gray-400 font-mono">@{p.handle}</span>
                </div>
                <div className="space-y-1 my-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Total Solved:</span>
                    <span className="text-white font-semibold">{p.solved_total}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Difficulty Split:</span>
                    <span className="text-gray-300">{p.easy_count}E / {p.medium_count}M / {p.hard_count}H</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Max Rating:</span>
                    <span className="text-indigo-400 font-medium">{p.max_rating > 0 ? p.max_rating : 'N/A'}</span>
                  </div>
                </div>
              </div>
              <div className="pt-2 border-t border-gray-800 flex justify-between items-center text-[11px]">
                <span className="text-emerald-400">Streak: {p.current_streak} days</span>
                <ExternalLink className="h-3.5 w-3.5 text-gray-500 hover:text-white transition cursor-pointer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
