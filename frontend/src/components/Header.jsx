'use client';

import React from 'react';
import { Award, RefreshCw, Sliders, Zap, Code2 } from 'lucide-react';

export default function Header({ handles, onOpenModal, onRefresh, isLoading }) {
  return (
    <header className="sticky top-0 z-30 border-b border-gray-800/80 bg-gray-950/80 backdrop-blur-xl px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Brand Title */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-lg glow-indigo">
            <Code2 className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
                CodePlacement AI
              </h1>
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                v1.0 Aggregator
              </span>
            </div>
            <p className="text-xs text-gray-400">
              Student Coding Performance & Placement Readiness Analytics Engine
            </p>
          </div>
        </div>

        {/* Connected Platform Handles Pill & Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg glass-card text-xs text-gray-300">
            <span className="text-gray-500 font-medium">Connected:</span>
            <span className="text-emerald-400 font-medium">LC: @{handles.leetcode || 'none'}</span>
            <span className="text-gray-600">•</span>
            <span className="text-blue-400 font-medium">CF: @{handles.codeforces || 'none'}</span>
            <span className="text-gray-600">•</span>
            <span className="text-amber-400 font-medium">HR: @{handles.hackerrank || 'none'}</span>
          </div>

          <button
            onClick={onRefresh}
            disabled={isLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-800/80 hover:bg-gray-700 text-xs text-gray-200 font-medium border border-gray-700 transition duration-200 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin text-indigo-400' : ''}`} />
            <span>{isLoading ? 'Syncing...' : 'Sync Live Data'}</span>
          </button>

          <button
            onClick={onOpenModal}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-xs text-white font-medium shadow-md transition duration-200"
          >
            <Sliders className="h-3.5 w-3.5" />
            <span>Edit Handles</span>
          </button>
        </div>
      </div>
    </header>
  );
}
