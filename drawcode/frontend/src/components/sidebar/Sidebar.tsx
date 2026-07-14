'use client';

import React from 'react';
import { Folder, MessageSquare, GitBranch, CheckSquare, Clock, Puzzle, Settings } from 'lucide-react';
import ChatList from './ChatList';
import ProjectExplorer from '../explorer/ProjectExplorer';

interface SidebarProps {
  width: number;
}

export default function Sidebar({ width }: SidebarProps) {
  const [activeTab, setActiveTab] = React.useState<'chats' | 'explorer' | 'git' | 'tasks' | 'history' | 'extensions' | 'settings'>('chats');

  const tabs = [
    { id: 'chats', icon: MessageSquare, label: 'Chats' },
    { id: 'explorer', icon: Folder, label: 'Explorer' },
    { id: 'git', icon: GitBranch, label: 'Git' },
    { id: 'tasks', icon: CheckSquare, label: 'Tasks' },
    { id: 'history', icon: Clock, label: 'History' },
    { id: 'extensions', icon: Puzzle, label: 'Extensions' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ] as const;

  return (
    <div 
      style={{ width: `${width}px` }}
      className="flex flex-col bg-gray-900 border-r border-gray-700 h-full"
    >
      {/* Tab bar */}
      <div className="flex flex-col border-b border-gray-700">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-4 py-2 text-sm transition-colors ${
                activeTab === tab.id
                  ? 'bg-gray-800 text-white border-l-2 border-primary'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon size={16} className="mr-3" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'chats' && <ChatList />}
        {activeTab === 'explorer' && <ProjectExplorer />}
        {activeTab === 'git' && (
          <div className="p-4 text-gray-400 text-sm">
            <h3 className="text-white font-semibold mb-2">Source Control</h3>
            <p>No repository opened</p>
          </div>
        )}
        {activeTab === 'tasks' && (
          <div className="p-4 text-gray-400 text-sm">
            <h3 className="text-white font-semibold mb-2">Tasks</h3>
            <p>No active tasks</p>
          </div>
        )}
        {activeTab === 'history' && (
          <div className="p-4 text-gray-400 text-sm">
            <h3 className="text-white font-semibold mb-2">History</h3>
            <p>No recent history</p>
          </div>
        )}
        {activeTab === 'extensions' && (
          <div className="p-4 text-gray-400 text-sm">
            <h3 className="text-white font-semibold mb-2">Extensions</h3>
            <p>No extensions installed</p>
          </div>
        )}
        {activeTab === 'settings' && (
          <div className="p-4 text-gray-400 text-sm">
            <h3 className="text-white font-semibold mb-2">Settings</h3>
            <p>Configure your preferences</p>
          </div>
        )}
      </div>
    </div>
  );
}
