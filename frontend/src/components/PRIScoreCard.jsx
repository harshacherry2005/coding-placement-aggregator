'use client';

import React from 'react';
import { Target, CheckCircle2, TrendingUp, ShieldAlert, Award, Layers } from 'lucide-react';

export default function PRIScoreCard({ pri }) {
  if (!pri) return null;

  const getTierColor = (score) => {
    if (score >= 85) return 'from-emerald-500 to-teal-400 text-emerald-400 border-emerald-500/30';
    if (score >= 70) return 'from-indigo-500 to-blue-400 text-indigo-400 border-indigo-500/30';
    if (score >= 50) return 'from-amber-500 to-yellow-400 text-amber-400 border-amber-500/30';
    return 'from-rose-500 to-pink-400 text-rose-400 border-rose-500/30';
  };

  const factors = [
    { label: 'Problem Volume', score: pri.volume_score, max: 25, color: 'bg-indigo-500' },
    { label: 'Difficulty Weight', score: pri.difficulty_score, max: 25, color: 'bg-purple-500' },
    { label: 'Topic Balance (Entropy)', score: pri.topic_balance_score, max: 20, color: 'bg-emerald-500' },
    { label: 'Contest Rating', score: pri.contest_rating_score, max: 15, color: 'bg-amber-500' },
    { label: 'Consistency Streak', score: pri.consistency_score, max: 15, color: 'bg-pink-500' },
  ];

  return (
    <div className="glass-card rounded-2xl p-6 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Main Badge Gauge */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left min-w-[240px]">
          <div className="flex items-center gap-2 mb-2">
            <Award className="h-5 w-5 text-indigo-400" />
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Placement Readiness Index (PRI)
            </span>
          </div>

          <div className="relative flex items-center justify-center my-2">
            <svg className="w-36 h-36 transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="60"
                stroke="currentColor"
                strokeWidth="10"
                className="text-gray-800"
                fill="transparent"
              />
              <circle
                cx="72"
                cy="72"
                r="60"
                stroke="url(#priGradient)"
                strokeWidth="10"
                strokeDasharray={376.8}
                strokeDashoffset={376.8 - (376.8 * pri.total_pri_score) / 100}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id="priGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="50%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-4xl font-extrabold text-white tracking-tight">
                {pri.total_pri_score}
              </span>
              <span className="text-[10px] text-gray-400 font-medium">Out of 100</span>
            </div>
          </div>

          <div className={`mt-2 px-3 py-1 rounded-full text-xs font-medium border bg-gray-900/60 ${getTierColor(pri.total_pri_score)}`}>
            {pri.tier_label}
          </div>
        </div>

        {/* 5 Factor Breakdown Bars */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 border-t lg:border-t-0 lg:border-l border-gray-800 lg:pl-6 pt-4 lg:pt-0">
          {factors.map((f, i) => (
            <div key={i} className="flex flex-col gap-1">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-300 font-medium">{f.label}</span>
                <span className="text-gray-400 font-mono">
                  {f.score} / {f.max}
                </span>
              </div>
              <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ease-out ${f.color}`}
                  style={{ width: `${(f.score / f.max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
