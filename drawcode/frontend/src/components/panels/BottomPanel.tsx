'use client';

import React, { useState } from 'react';
import { Terminal as TerminalIcon, Play, Trash2 } from 'lucide-react';
import { useTerminalStore } from '@/stores/terminalStore';

export default function BottomPanel() {
  const [activeTab, setActiveTab] = useState<'terminal' | 'output' | 'problems' | 'ai-status'>('terminal');
  const { output, clear } = useTerminalStore();

  const tabs = [
    { id: 'terminal' as const, icon: TerminalIcon, label: 'Terminal' },
    { id: 'output' as const, icon: Play, label: 'Output' },
    { id: 'problems' as const, icon: TerminalIcon, label: 'Problems' },
    { id: 'ai-status' as const, icon: TerminalIcon, label: 'AI Status' },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-900 border-t border-gray-700">
      {/* Tab bar */}
      <div className="flex items-center justify-between border-b border-gray-700 px-4">
        <div className="flex">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'text-white border-b-2 border-primary'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon size={16} className="mr-2" />
                {tab.label}
              </button>
            );
          })}
        </div>
        <button
          onClick={clear}
          className="p-2 hover:bg-gray-800 rounded text-gray-400 hover:text-white"
          title="Clear output"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 font-mono text-sm">
        {activeTab === 'terminal' && (
          <div className="space-y-1">
            {output.length === 0 ? (
              <div className="text-gray-500">
                <p>Terminal ready. Enter commands below.</p>
              </div>
            ) : (
              output.map((line) => (
                <div
                  key={line.id}
                  className={`${
                    line.type === 'stderr'
                      ? 'text-red-400'
                      : line.type === 'info'
                      ? 'text-blue-400'
                      : 'text-gray-300'
                  }`}
                >
                  <span className="text-gray-600 mr-2">
                    {new Date(line.timestamp).toLocaleTimeString()}
                  </span>
                  {line.content}
                </div>
              ))
            )}
          </div>
        )}
        {activeTab === 'output' && (
          <div className="text-gray-400">
            <p>Build and run output will appear here</p>
          </div>
        )}
        {activeTab === 'problems' && (
          <div className="text-gray-400">
            <p>No problems detected</p>
          </div>
        )}
        {activeTab === 'ai-status' && (
          <div className="text-gray-400">
            <p>AI agent status will be displayed here</p>
          </div>
        )}
      </div>
    </div>
  );
}
