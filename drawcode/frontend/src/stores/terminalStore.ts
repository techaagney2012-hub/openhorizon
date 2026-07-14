import { create } from 'zustand';

export interface TerminalState {
  output: TerminalLine[];
  isRunning: boolean;
  currentCommand: string;
  workingDirectory: string;
  addOutput: (line: string, type?: 'stdout' | 'stderr' | 'info') => void;
  clear: () => void;
  setWorkingDirectory: (dir: string) => void;
  setRunning: (running: boolean) => void;
  setCurrentCommand: (cmd: string) => void;
}

export interface TerminalLine {
  id: string;
  content: string;
  type: 'stdout' | 'stderr' | 'info';
  timestamp: Date;
}

export const useTerminalStore = create<TerminalState>((set) => ({
  output: [],
  isRunning: false,
  currentCommand: '',
  workingDirectory: '/',
  
  addOutput: (line, type = 'stdout') =>
    set((state) => ({
      output: [
        ...state.output,
        {
          id: Date.now().toString() + Math.random(),
          content: line,
          type,
          timestamp: new Date(),
        },
      ],
    })),
  
  clear: () => set({ output: [] }),
  
  setWorkingDirectory: (dir) => set({ workingDirectory: dir }),
  
  setRunning: (running) => set({ isRunning: running }),
  
  setCurrentCommand: (cmd) => set({ currentCommand: cmd }),
}));
