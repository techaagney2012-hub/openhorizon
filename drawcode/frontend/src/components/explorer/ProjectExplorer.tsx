'use client';

import React from 'react';
import { ChevronRight, ChevronDown, File, Folder as FolderIcon } from 'lucide-react';
import { useProjectStore, FileNode } from '@/stores/projectStore';

interface FileTreeItemProps {
  node: FileNode;
  depth: number;
}

const FileTreeItem: React.FC<FileTreeItemProps> = ({ node, depth }) => {
  const { toggleDirectory, openFile, activeFile } = useProjectStore();
  const isDirectory = node.type === 'directory';
  const isActive = activeFile === node.path;

  const handleClick = () => {
    if (isDirectory) {
      toggleDirectory(node.path);
    } else {
      openFile(node.path);
    }
  };

  return (
    <div>
      <div
        onClick={handleClick}
        className={`flex items-center py-1 px-2 cursor-pointer transition-colors ${
          isActive ? 'bg-gray-700' : 'hover:bg-gray-800'
        }`}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
      >
        {isDirectory && (
          <span className="mr-1 text-gray-400">
            {node.isOpen ? (
              <ChevronDown size={14} />
            ) : (
              <ChevronRight size={14} />
            )}
          </span>
        )}
        {!isDirectory && <span className="w-[14px] mr-1" />}
        {isDirectory ? (
          <FolderIcon
            size={16}
            className={node.isOpen ? 'text-blue-400' : 'text-gray-400'}
          />
        ) : (
          <File size={16} className="text-gray-400" />
        )}
        <span
          className={`ml-2 text-sm ${
            isActive ? 'text-white' : 'text-gray-300'
          }`}
        >
          {node.name}
        </span>
      </div>
      {isDirectory && node.isOpen && node.children && (
        <div>
          {node.children.map((child) => (
            <FileTreeItem key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export default function ProjectExplorer() {
  const { files } = useProjectStore();

  // Convert map to array and get root nodes
  const rootNodes = Array.from(files.values()).filter(
    (node) => !node.path.includes('/') || node.path.split('/').length === 1
  );

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b border-gray-700">
        <span className="text-sm font-semibold text-white">Explorer</span>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {rootNodes.length === 0 ? (
          <div className="p-4 text-gray-500 text-sm text-center">
            <FolderIcon size={32} className="mx-auto mb-2 opacity-50" />
            <p>No project opened</p>
            <p className="text-xs mt-1">Open a folder to explore</p>
          </div>
        ) : (
          <div>
            {rootNodes.map((node) => (
              <FileTreeItem key={node.id} node={node} depth={0} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
