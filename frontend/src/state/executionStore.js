import { create } from 'zustand';
import * as executionService from '../services/executionService';

export const useExecutionStore = create((set, get) => ({
  activeExecutions: {}, 
  currentExecutionId: null,
  isLoading: false,
  error: null,
  
  startExecution: async (workflowId, context) => {
    set({ isLoading: true, error: null });
    try {
      const data = await executionService.startExecution(workflowId, context);
      set((state) => ({ 
        currentExecutionId: data.execution_id,
        activeExecutions: { ...state.activeExecutions, [data.execution_id]: data },
        isLoading: false 
      }));
      return data;
    } catch (err) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },
  
  pollExecutionStatus: async (executionId) => {
    try {
      const data = await executionService.getExecutionStatus(executionId);
      set((state) => ({
        activeExecutions: { ...state.activeExecutions, [executionId]: data }
      }));
      return data;
    } catch (err) {
      console.error("Execution Poll Error:", err);
    }
  },

  fetchExecutions: async () => {
    set({ isLoading: true });
    try {
      const data = await executionService.getAllExecutions();
      const mapped = {};
      data.forEach(ex => mapped[ex.id] = ex);
      set({ activeExecutions: mapped, isLoading: false });
    } catch (err) {
      set({ isLoading: false, error: err.message });
    }
  },

  setCurrentExecution: (id) => set({ currentExecutionId: id })
}));
