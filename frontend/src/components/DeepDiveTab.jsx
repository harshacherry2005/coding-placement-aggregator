'use client';

import React from 'react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, LineChart, Line, CartesianGrid
} from 'recharts';
import { Brain, BarChart3, TrendingUp, Sparkles } from 'lucide-react';

export default function DeepDiveTab({ data }) {
  if (!data) return null;

  // Radar data preparation
  const radarData = data.topic_mastery.map(t => ({
    topic: t.tag,
    Solved: t.solved_count,
    Target: t.target_count,
    MasteryPct: t.mastery_percentage
  }));

  // Bar chart platform breakdown
  const barData = data.platform_breakdown.map(p => ({
    name: p.platform,
    Easy: p.easy_count,
    Medium: p.medium_count,
    Hard: p.hard_count
  }));

  // Mock progression line chart data
  const lineData = [
    { month: 'Jan', Solved: 180, Rating: 1400 },
    { month: 'Feb', Solved: 240, Rating: 1480 },
    { month: 'Mar', Solved: 310, Rating: 1550 },
    { month: 'Apr', Solved: 390, Rating: 1640 },
    { month: 'May', Solved: 480, Rating: 1720 },
    { month: 'Jun', Solved: 570, Rating: 1790 },
    { month: 'Jul', Solved: 660, Rating: 1820 },
    { month: 'Aug', Solved: data.total_solved, Rating: data.highest_contest_rating }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Topic Mastery Radar Chart */}
        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-indigo-400" />
              <h3 className="text-sm font-semibold text-white">DSA Topic Mastery Radar</h3>
            </div>
            <span className="text-xs text-gray-400">Target vs Solved</span>
          </div>

          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#374151" />
                <PolarAngleAxis dataKey="topic" stroke="#9ca3af" tick={{ fill: '#d1d5db', fontSize: 11 }} />
                <PolarRadiusAxis stroke="#4b5563" angle={30} domain={[0, 'auto']} />
                <Radar name="Solved Problems" dataKey="Solved" stroke="#6366f1" fill="#6366f1" fillOpacity={0.4} />
                <Radar name="Placement Target" dataKey="Target" stroke="#10b981" fill="#10b981" fillOpacity={0.15} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '8px', fontSize: '12px' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Platform Difficulty Split Bar Chart */}
        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-purple-400" />
              <h3 className="text-sm font-semibold text-white">Platform Difficulty Breakdown</h3>
            </div>
            <span className="text-xs text-gray-400">Easy / Medium / Hard</span>
          </div>

          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="name" stroke="#9ca3af" tick={{ fontSize: 11 }} />
                <YAxis stroke="#9ca3af" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '8px', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="Easy" stackId="a" fill="#10b981" />
                <Bar dataKey="Medium" stackId="a" fill="#6366f1" />
                <Bar dataKey="Hard" stackId="a" fill="#ec4899" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Progression Line Chart & Topic Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Time-Series Line Chart */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-400" />
              <h3 className="text-sm font-semibold text-white">Cumulative Problem & Rating Trajectory</h3>
            </div>
            <span className="text-xs text-emerald-400 font-medium">+18% Monthly Growth</span>
          </div>

          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                <XAxis dataKey="month" stroke="#9ca3af" tick={{ fontSize: 11 }} />
                <YAxis yAxisId="left" stroke="#6366f1" tick={{ fontSize: 11 }} />
                <YAxis yAxisId="right" orientation="right" stroke="#ec4899" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', borderRadius: '8px', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line yAxisId="left" type="monotone" dataKey="Solved" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} />
                <Line yAxisId="right" type="monotone" dataKey="Rating" stroke="#ec4899" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Topic Mastery Quick Table */}
        <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-amber-400" />
              <h3 className="text-sm font-semibold text-white">Topic Mastery Breakdown</h3>
            </div>

            <div className="space-y-3 overflow-y-auto max-h-56 pr-1">
              {data.topic_mastery.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs p-2 rounded-lg bg-gray-900/50 border border-gray-800">
                  <div>
                    <p className="font-medium text-gray-200">{item.tag}</p>
                    <p className="text-[10px] text-gray-400">{item.solved_count} / {item.target_count} solved</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                    item.status === 'Mastered' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                    item.status === 'Proficient' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30' :
                    item.status === 'Developing' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                    'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                  }`}>
                    {item.mastery_percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
