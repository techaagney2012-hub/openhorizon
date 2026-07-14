'use client';

import React from 'react';
import { Plus, Trash2, MessageSquare } from 'lucide-react';
import { useChatStore } from '@/stores/chatStore';

export default function ChatList() {
  const { chats, currentChatId, createChat, deleteChat, setCurrentChatId } = useChatStore();

  const handleNewChat = () => {
    createChat(`New Chat ${chats.length + 1}`);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b border-gray-700 flex justify-between items-center">
        <span className="text-sm font-semibold text-white">Conversations</span>
        <button
          onClick={handleNewChat}
          className="p-1 hover:bg-gray-700 rounded text-gray-400 hover:text-white"
        >
          <Plus size={16} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {chats.length === 0 ? (
          <div className="p-4 text-gray-500 text-sm text-center">
            <MessageSquare size={32} className="mx-auto mb-2 opacity-50" />
            <p>No conversations yet</p>
            <p className="text-xs mt-1">Start a new chat to begin</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-700">
            {chats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setCurrentChatId(chat.id)}
                className={`p-3 cursor-pointer transition-colors group ${
                  currentChatId === chat.id
                    ? 'bg-gray-800'
                    : 'hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-300 truncate flex-1">
                    {chat.title}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteChat(chat.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-900 rounded text-gray-400 hover:text-red-400 transition-opacity"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {new Date(chat.updatedAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
