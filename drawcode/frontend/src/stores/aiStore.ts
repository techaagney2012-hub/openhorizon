import { create } from 'zustand';

export interface AIModel {
  id: string;
  name: string;
  provider: string;
  contextWindow: number;
  supportsStreaming: boolean;
}

export interface AIState {
  models: AIModel[];
  currentModel: AIModel | null;
  apiKey: string | null;
  apiEndpoint: string;
  isAvailable: boolean;
  setModels: (models: AIModel[]) => void;
  setCurrentModel: (model: AIModel) => void;
  setApiKey: (key: string) => void;
  setApiEndpoint: (endpoint: string) => void;
  setAvailability: (available: boolean) => void;
}

export const useAIStore = create<AIState>((set) => ({
  models: [],
  currentModel: null,
  apiKey: null,
  apiEndpoint: 'http://localhost:8000/api/v1',
  isAvailable: false,
  
  setModels: (models) => set({ models }),
  
  setCurrentModel: (model) => set({ currentModel: model }),
  
  setApiKey: (key) => set({ apiKey: key }),
  
  setApiEndpoint: (endpoint) => set({ apiEndpoint: endpoint }),
  
  setAvailability: (available) => set({ isAvailable: available }),
}));
