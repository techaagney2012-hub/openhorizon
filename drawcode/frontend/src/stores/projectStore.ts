import { create } from 'zustand';

export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'directory';
  path: string;
  children?: FileNode[];
  isOpen?: boolean;
  language?: string;
}

export interface ProjectState {
  rootPath: string | null;
  files: Map<string, FileNode>;
  openFiles: string[];
  activeFile: string | null;
  gitStatus: GitStatus | null;
  setRootPath: (path: string) => void;
  addFile: (node: FileNode) => void;
  removeFile: (path: string) => void;
  updateFile: (path: string, content: string) => void;
  openFile: (path: string) => void;
  closeFile: (path: string) => void;
  setActiveFile: (path: string | null) => void;
  setGitStatus: (status: GitStatus) => void;
  toggleDirectory: (path: string) => void;
}

export interface GitStatus {
  branch: string;
  modified: string[];
  added: string[];
  deleted: string[];
  untracked: string[];
  ahead: number;
  behind: number;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  rootPath: null,
  files: new Map(),
  openFiles: [],
  activeFile: null,
  gitStatus: null,
  
  setRootPath: (path) => set({ rootPath: path }),
  
  addFile: (node) =>
    set((state) => {
      const newFiles = new Map(state.files);
      newFiles.set(node.path, node);
      return { files: newFiles };
    }),
  
  removeFile: (path) =>
    set((state) => {
      const newFiles = new Map(state.files);
      newFiles.delete(path);
      return { files: newFiles };
    }),
  
  updateFile: (path, content) =>
    set((state) => {
      const file = state.files.get(path);
      if (file) {
        const newFiles = new Map(state.files);
        newFiles.set(path, { ...file });
        return { files: newFiles };
      }
      return {};
    }),
  
  openFile: (path) =>
    set((state) => {
      if (!state.openFiles.includes(path)) {
        return { openFiles: [...state.openFiles, path], activeFile: path };
      }
      return { activeFile: path };
    }),
  
  closeFile: (path) =>
    set((state) => ({
      openFiles: state.openFiles.filter((p) => p !== path),
      activeFile: state.activeFile === path ? null : state.activeFile,
    })),
  
  setActiveFile: (path) => set({ activeFile: path }),
  
  setGitStatus: (status) => set({ gitStatus: status }),
  
  toggleDirectory: (path) =>
    set((state) => {
      const dir = state.files.get(path);
      if (dir && dir.type === 'directory') {
        const newFiles = new Map(state.files);
        newFiles.set(path, { ...dir, isOpen: !dir.isOpen });
        return { files: newFiles };
      }
      return {};
    }),
}));
