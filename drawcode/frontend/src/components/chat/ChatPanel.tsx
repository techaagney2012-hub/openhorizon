'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { useChatStore, Message } from '@/stores/chatStore';
import { useAIStore } from '@/stores/aiStore';
import MarkdownRenderer from './MarkdownRenderer';
import CodeBlock from './CodeBlock';
import ModeSelector from './ModeSelector';

export default function ChatPanel() {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { messages, addMessage, isLoading, mode, setLoading } = useChatStore();
  const { isAvailable } = useAIStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    addMessage(userMessage);
    setInput('');
    setLoading(true);

    // Simulate AI response (will be connected to backend later)
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I understand you want to "${input}". As an AI coding agent, I can help you with:\n\n1. **Analyzing** your request\n2. **Writing code** to implement the solution\n3. **Testing** the implementation\n4. **Debugging** any issues\n\nThis is a placeholder response. The actual AI integration will connect to the backend API.\n\n\`\`\`typescript\n// Example code block\nfunction greet(name: string): string {\n  return \`Hello, \${name}!\`;\n}\n\`\`\``,
        timestamp: new Date(),
      };
      addMessage(assistantMessage);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full bg-gray-900">
      {/* Mode selector */}
      <ModeSelector />

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <Bot size={64} className="mx-auto mb-4 opacity-50" />
              <h2 className="text-xl font-semibold mb-2">Welcome to DRAWCODE</h2>
              <p className="mb-4">Your AI-powered software engineering platform</p>
              <p className="text-sm">
                Start a conversation to get help with coding tasks
              </p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-4 ${
                    message.role === 'user'
                      ? 'bg-primary text-white'
                      : 'bg-gray-800 text-gray-100'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    {message.role === 'assistant' && (
                      <Bot size={20} className="mt-1 flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      {message.role === 'user' ? (
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      ) : (
                        <MarkdownRenderer content={message.content} />
                      )}
                    </div>
                    {message.role === 'user' && (
                      <User size={20} className="mt-1 flex-shrink-0" />
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-800 rounded-lg p-4 flex items-center space-x-3">
                  <Bot size={20} />
                  <Loader2 className="animate-spin" size={20} />
                  <span className="text-gray-400">AI is thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input area */}
      <div className="border-t border-gray-700 p-4">
        <form onSubmit={handleSubmit} className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              isAvailable
                ? 'Ask me anything about coding...'
                : 'Connect to AI backend to start chatting...'
            }
            disabled={!isAvailable || isLoading}
            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-primary disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading || !isAvailable}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}
