import { apiClient } from './apiClient';

export const getAgentActivity = async (executionId) => {
  const { data } = await apiClient.get(`/agents/activity/${executionId}`);
  return data.activities || [];
};

export const getAllAgents = async () => {
  const { data } = await apiClient.get('/agents/');
  return data.agents || [];
};
export const getRoleActivity = async (roleName) => {
  const { data } = await apiClient.get(`/agents/activity/role/${roleName}`);
  return data.activities || [];
};

export const getAgentReasoning = async (roleName) => {
  const { data } = await apiClient.get(`/agents/reasoning/${roleName}`);
  return data.log || null;
};
