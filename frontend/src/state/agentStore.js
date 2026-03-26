import { create } from 'zustand';
import * as agentService from '../services/agentService';
import * as auditService from '../services/auditService';

export const useAgentStore = create((set) => ({
  agents: [],
  activities: [],
  auditLogs: [],
  isLoadingAgents: false,
  isLoadingActivities: false,
  isLoadingAudit: false,
  
  fetchAllAgents: async () => {
    set({ isLoadingAgents: true });
    try {
      const data = await agentService.getAllAgents();
      set({ agents: data, isLoadingAgents: false });
    } catch (err) {
      set({ isLoadingAgents: false });
    }
  },
  
  fetchAgentActivities: async (executionId) => {
    set({ isLoadingActivities: true });
    try {
      const data = await agentService.getAgentActivity(executionId);
      set({ activities: data, isLoadingActivities: false });
    } catch (err) {
      set({ isLoadingActivities: false });
      console.error(err);
    }
  },
  
  fetchAuditLogs: async (executionId) => {
    set({ isLoadingAudit: true });
    try {
      const data = await auditService.getAuditLogs(executionId);
      set({ auditLogs: data, isLoadingAudit: false });
    } catch (err) {
      set({ isLoadingAudit: false });
      console.error(err);
    }
  },

  activityLog: [],
  latestReasoning: null,

  fetchRecentAgentActivity: async (role) => {
    set({ isLoadingActivities: true });
    try {
      const activities = await agentService.getRoleActivity(role);
      set({ activityLog: activities, isLoadingActivities: false });
    } catch (err) {
      set({ isLoadingActivities: false });
    }
  },

  fetchLatestAgentReasoning: async (role) => {
    set({ isLoadingAudit: true });
    try {
      const log = await agentService.getAgentReasoning(role);
      set({ latestReasoning: log, isLoadingAudit: false });
    } catch (err) {
      set({ isLoadingAudit: false });
    }
  }
}));
