'use client';

import React from 'react';
import { MessageSquare, Bot, LayoutDashboard } from 'lucide-react';
import { useChatStore } from '@/stores/chatStore';

export default function ModeSelector() {
  const { mode, setMode } = useChatStore();

  const modes = [
    { id: 'chat' as const, icon: MessageSquare, label: 'Chat', description: 'Ask questions and get answers' },
    { id: 'agent' as const, icon: Bot, label: 'Agent', description: 'Autonomous code editing' },
    { id: 'planning' as const, icon: LayoutDashboard, label: 'Planning', description: 'Review and approve plans' },
  ];

  return (
    <div className="border-b border-gray-700 p-3">
      <div className="flex space-x-2">
        {modes.map((modeOption) => {
          const Icon = modeOption.icon;
          const isActive = mode === modeOption.id;
          
          return (
            <button
              key={modeOption.id}
              onClick={() => setMode(modeOption.id)}
              className={`flex items-center px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-primary text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <Icon size={16} className="mr-2" />
              {modeOption.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
