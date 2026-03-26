import { create } from 'zustand';
import * as workflowService from '../services/workflowService';

export const useWorkflowStore = create((set, get) => ({
  workflows: [],
  isLoading: false,
  error: null,
  
  fetchWorkflows: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await workflowService.getWorkflows();
      set({ workflows: data, isLoading: false });
    } catch (err) {
      set({ error: err.message, isLoading: false });
    }
  },
  
  createWorkflow: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const newWf = await workflowService.createWorkflow(payload);
      set((state) => ({ workflows: [...state.workflows, newWf], isLoading: false }));
      return newWf;
    } catch (err) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  }
}));
