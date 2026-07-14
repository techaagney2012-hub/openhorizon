'use client';

import React from 'react';
import Editor from '@monaco-editor/react';
import { useProjectStore } from '@/stores/projectStore';
import { X } from 'lucide-react';

export default function EditorPanel() {
  const { openFiles, activeFile, closeFile, setActiveFile, files } = useProjectStore();

  const handleEditorChange = (value: string | undefined) => {
    if (activeFile && value !== undefined) {
      // Will be connected to backend for file saving
      console.log('File changed:', activeFile, value);
    }
  };

  const getFileContent = (path: string): string => {
    // This would fetch actual file content from backend
    return '// File content would be loaded here';
  };

  const getLanguageFromPath = (path: string): string => {
    const ext = path.split('.').pop()?.toLowerCase();
    const languageMap: Record<string, string> = {
      js: 'javascript',
      jsx: 'javascript',
      ts: 'typescript',
      tsx: 'typescript',
      py: 'python',
      rb: 'ruby',
      java: 'java',
      c: 'c',
      cpp: 'cpp',
      h: 'c',
      hpp: 'cpp',
      rs: 'rust',
      go: 'go',
      php: 'php',
      cs: 'csharp',
      html: 'html',
      css: 'css',
      scss: 'scss',
      json: 'json',
      md: 'markdown',
      yaml: 'yaml',
      yml: 'yaml',
      xml: 'xml',
      sql: 'sql',
      sh: 'shell',
      bash: 'shell',
    };
    return languageMap[ext || ''] || 'plaintext';
  };

  if (openFiles.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-900 text-gray-500">
        <div className="text-center">
          <p className="mb-2">No file open</p>
          <p className="text-sm">Select a file from the explorer to edit</p>
        </div>
      </div>
    );
  }

  const activeFileNode = files.get(activeFile || '');

  return (
    <div className="flex-1 flex flex-col bg-gray-900 overflow-hidden">
      {/* Tab bar */}
      <div className="flex items-center bg-gray-950 border-b border-gray-800 overflow-x-auto">
        {openFiles.map((filePath) => {
          const fileName = filePath.split('/').pop() || filePath;
          const isActive = filePath === activeFile;
          
          return (
            <div
              key={filePath}
              onClick={() => setActiveFile(filePath)}
              className={`flex items-center px-4 py-2 cursor-pointer border-r border-gray-800 min-w-[120px] max-w-[200px] ${
                isActive
                  ? 'bg-gray-900 text-white border-t-2 border-t-primary'
                  : 'text-gray-400 hover:bg-gray-900'
              }`}
            >
              <span className="text-sm truncate flex-1">{fileName}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  closeFile(filePath);
                }}
                className="ml-2 p-0.5 hover:bg-gray-700 rounded"
              >
                <X size={14} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Editor */}
      {activeFile && (
        <Editor
          height="100%"
          language={getLanguageFromPath(activeFile)}
          value={getFileContent(activeFile)}
          onChange={handleEditorChange}
          theme="vs-dark"
          options={{
            minimap: { enabled: true },
            fontSize: 14,
            lineNumbers: 'on',
            automaticLayout: true,
            scrollBeyondLastLine: false,
            wordWrap: 'off',
            formatOnPaste: true,
            formatOnType: true,
            autoIndent: 'full',
            suggestOnTriggerCharacters: true,
            quickSuggestions: {
              other: true,
              comments: false,
              strings: false,
            },
          }}
        />
      )}
    </div>
  );
}
