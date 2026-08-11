'use client';

import React from 'react';
import { Users, Award, Percent, ChevronUp, ShieldCheck, BarChart2 } from 'lucide-react';

export default function PeerBenchmarkTab({ benchmark }) {
  if (!benchmark) return null;

  return (
    <div className="space-y-6">
      {/* Hero Cohort Rank Card */}
      <div className="glass-card rounded-2xl p-6 border-indigo-500/20 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-xl glow-indigo">
              <Award className="h-8 w-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Cohort Percentile Rank</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                  Top {(100 - benchmark.percentile_rank).toFixed(1)}%
                </span>
              </div>
              <h2 className="text-3xl font-extrabold text-white mt-1">
                {benchmark.percentile_rank}<sup>th</sup> Percentile
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                Ranked <strong className="text-white">#{benchmark.user_rank}</strong> out of <strong className="text-white">{benchmark.total_students}</strong> active placement candidates in Class of 2026.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-center px-4 py-3 rounded-xl bg-gray-900/60 border border-gray-800">
              <p className="text-[11px] text-gray-400">Cohort Median (P50)</p>
              <p className="text-lg font-bold text-gray-200 mt-0.5">{benchmark.cohort_median}</p>
            </div>
            <div className="text-center px-4 py-3 rounded-xl bg-gray-900/60 border border-gray-800">
              <p className="text-[11px] text-gray-400">P75 Threshold</p>
              <p className="text-lg font-bold text-indigo-400 mt-0.5">{benchmark.cohort_p75}</p>
            </div>
            <div className="text-center px-4 py-3 rounded-xl bg-gray-900/60 border border-indigo-500/30 glow-indigo">
              <p className="text-[11px] text-indigo-300 font-medium">P90 Elite</p>
              <p className="text-lg font-bold text-emerald-400 mt-0.5">{benchmark.cohort_p90}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Percentile Breakdown Cards */}
      <div>
        <h3 className="text-sm font-semibold text-gray-300 mb-3">Sub-Category Benchmarking</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(benchmark.category_ranks).map(([category, rank], idx) => (
            <div key={idx} className="glass-card glass-card-hover rounded-xl p-5">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-gray-400 font-medium">{category}</span>
                <ChevronUp className="h-4 w-4 text-emerald-400" />
              </div>
              <p className="text-2xl font-bold text-white">{rank}%</p>
              <div className="w-full bg-gray-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full"
                  style={{ width: `${rank}%` }}
                />
              </div>
              <p className="text-[10px] text-gray-400 mt-2">Better than {rank}% of peers</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
