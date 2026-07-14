import { create } from 'zustand';

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  codeBlocks?: CodeBlock[];
}

export interface CodeBlock {
  language: string;
  code: string;
  filePath?: string;
}

export interface ChatState {
  messages: Message[];
  currentChatId: string | null;
  chats: ChatSession[];
  isLoading: boolean;
  mode: 'chat' | 'agent' | 'planning';
  addMessage: (message: Message) => void;
  setCurrentChatId: (id: string | null) => void;
  createChat: (title: string) => void;
  deleteChat: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setMode: (mode: 'chat' | 'agent' | 'planning') => void;
  clearMessages: () => void;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
  messageCount: number;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  currentChatId: null,
  chats: [],
  isLoading: false,
  mode: 'chat',
  
  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),
  
  setCurrentChatId: (id) => set({ currentChatId: id }),
  
  createChat: (title) =>
    set((state) => {
      const newChat: ChatSession = {
        id: Date.now().toString(),
        title,
        createdAt: new Date(),
        updatedAt: new Date(),
        messageCount: 0,
      };
      return {
        chats: [newChat, ...state.chats],
        currentChatId: newChat.id,
        messages: [],
      };
    }),
  
  deleteChat: (id) =>
    set((state) => ({
      chats: state.chats.filter((chat) => chat.id !== id),
      currentChatId: state.currentChatId === id ? null : state.currentChatId,
    })),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  setMode: (mode) => set({ mode }),
  
  clearMessages: () => set({ messages: [] }),
}));
