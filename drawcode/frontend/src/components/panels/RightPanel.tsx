'use client';

import React, { useState } from 'react';
import { Terminal as TerminalIcon, FileText, AlertTriangle, Activity } from 'lucide-react';
import TerminalComponent from '../terminal/TerminalComponent';

export default function RightPanel() {
  const [activeTab, setActiveTab] = useState<'terminal' | 'preview' | 'diagnostics' | 'logs'>('terminal');

  const tabs = [
    { id: 'terminal' as const, icon: TerminalIcon, label: 'Terminal' },
    { id: 'preview' as const, icon: FileText, label: 'Preview' },
    { id: 'diagnostics' as const, icon: AlertTriangle, label: 'Problems' },
    { id: 'logs' as const, icon: Activity, label: 'Logs' },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-900 border-l border-gray-700">
      {/* Tab bar */}
      <div className="flex border-b border-gray-700">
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

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'terminal' && <TerminalComponent />}
        {activeTab === 'preview' && (
          <div className="p-4 text-gray-400 text-sm">
            <h3 className="text-white font-semibold mb-2">File Preview</h3>
            <p>Select a file to preview</p>
          </div>
        )}
        {activeTab === 'diagnostics' && (
          <div className="p-4 text-gray-400 text-sm">
            <h3 className="text-white font-semibold mb-2">Problems</h3>
            <p>No problems detected</p>
          </div>
        )}
        {activeTab === 'logs' && (
          <div className="p-4 text-gray-400 text-sm">
            <h3 className="text-white font-semibold mb-2">AI Activity Logs</h3>
            <p>No recent activity</p>
          </div>
        )}
      </div>
    </div>
  );
}
