'use client';

import React, { useState } from 'react';
import { X, CheckCircle, Sliders, Code2 } from 'lucide-react';

export default function HandleSyncModal({ isOpen, onClose, currentHandles, onSave }) {
  const [handles, setHandles] = useState(currentHandles || {
    leetcode: 'neal_wu',
    codeforces: 'tourist',
    hackerrank: 'genghis_code',
    codechef: 'genghis_chef'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(handles);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="glass-card rounded-2xl w-full max-w-md p-6 border-gray-700 shadow-2xl relative">
        <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-3">
          <div className="flex items-center gap-2">
            <Sliders className="h-5 w-5 text-indigo-400" />
            <h3 className="text-base font-bold text-white">Connect Platform Handles</h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              LeetCode Username
            </label>
            <input
              type="text"
              value={handles.leetcode}
              onChange={(e) => setHandles({ ...handles, leetcode: e.target.value })}
              placeholder="e.g. neal_wu"
              className="w-full px-3 py-2 rounded-lg bg-gray-900 border border-gray-800 text-white text-sm focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Codeforces Handle
            </label>
            <input
              type="text"
              value={handles.codeforces}
              onChange={(e) => setHandles({ ...handles, codeforces: e.target.value })}
              placeholder="e.g. tourist"
              className="w-full px-3 py-2 rounded-lg bg-gray-900 border border-gray-800 text-white text-sm focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              HackerRank Username
            </label>
            <input
              type="text"
              value={handles.hackerrank}
              onChange={(e) => setHandles({ ...handles, hackerrank: e.target.value })}
              placeholder="e.g. genghis_code"
              className="w-full px-3 py-2 rounded-lg bg-gray-900 border border-gray-800 text-white text-sm focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              CodeChef Handle
            </label>
            <input
              type="text"
              value={handles.codechef}
              onChange={(e) => setHandles({ ...handles, codechef: e.target.value })}
              placeholder="e.g. genghis_chef"
              className="w-full px-3 py-2 rounded-lg bg-gray-900 border border-gray-800 text-white text-sm focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-medium text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg text-xs font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-md transition"
            >
              Sync & Recalculate PRI
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
