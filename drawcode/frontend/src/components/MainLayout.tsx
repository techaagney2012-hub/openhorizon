'use client';

import React, { useState } from 'react';
import Sidebar from './sidebar/Sidebar';
import ChatPanel from './chat/ChatPanel';
import EditorPanel from './editor/EditorPanel';
import RightPanel from './panels/RightPanel';
import BottomPanel from './panels/BottomPanel';
import { useChatStore } from '@/stores/chatStore';
import { useProjectStore } from '@/stores/projectStore';
import { useTerminalStore } from '@/stores/terminalStore';

export default function MainLayout() {
  const [leftPanelWidth, setLeftPanelWidth] = useState(280);
  const [rightPanelWidth, setRightPanelWidth] = useState(350);
  const [bottomPanelHeight, setBottomPanelHeight] = useState(200);
  const [isResizingLeft, setIsResizingLeft] = useState(false);
  const [isResizingRight, setIsResizingRight] = useState(false);
  const [isResizingBottom, setIsResizingBottom] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isResizingLeft) {
      const newWidth = Math.max(200, Math.min(500, e.clientX));
      setLeftPanelWidth(newWidth);
    }
    if (isResizingRight) {
      const newWidth = Math.max(250, Math.min(600, window.innerWidth - e.clientX));
      setRightPanelWidth(newWidth);
    }
    if (isResizingBottom) {
      const newHeight = Math.max(150, Math.min(400, window.innerHeight - e.clientY));
      setBottomPanelHeight(newHeight);
    }
  };

  const handleMouseUp = () => {
    setIsResizingLeft(false);
    setIsResizingRight(false);
    setIsResizingBottom(false);
  };

  return (
    <div 
      className="flex flex-col h-screen w-screen bg-dark overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Top bar */}
      <div className="h-10 bg-gray-900 border-b border-gray-700 flex items-center px-4 justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-lg font-bold text-white">DRAWCODE</span>
          <span className="text-sm text-gray-400">AI Software Engineering Platform</span>
        </div>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 text-sm bg-primary text-white rounded hover:bg-blue-600">
            New Chat
          </button>
          <button className="px-3 py-1 text-sm bg-gray-700 text-white rounded hover:bg-gray-600">
            Open Project
          </button>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar width={leftPanelWidth} />
        
        {/* Resize handle left */}
        <div
          className="w-1 cursor-col-resize bg-gray-800 hover:bg-primary transition-colors"
          onMouseDown={() => setIsResizingLeft(true)}
        />

        {/* Center area - Chat and Editor */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <ChatPanel />
          
          {/* Resize handle for bottom */}
          <div
            className="h-1 cursor-row-resize bg-gray-800 hover:bg-primary transition-colors"
            onMouseDown={() => setIsResizingBottom(true)}
          />
          
          {/* Bottom Panel */}
          <div style={{ height: `${bottomPanelHeight}px` }} className="overflow-hidden">
            <BottomPanel />
          </div>
        </div>

        {/* Resize handle right */}
        <div
          className="w-1 cursor-col-resize bg-gray-800 hover:bg-primary transition-colors"
          onMouseDown={() => setIsResizingRight(true)}
        />

        {/* Right Panel */}
        <div style={{ width: `${rightPanelWidth}px` }} className="overflow-hidden">
          <RightPanel />
        </div>
      </div>
    </div>
  );
}
