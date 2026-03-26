import { apiClient } from './apiClient';

export const startExecution = async (workflowId, initialContext = {}) => {
  const { data } = await apiClient.post('/executions/start', {
    workflow_id: workflowId,
    context: initialContext
  });
  return data;
};

export const getExecutionStatus = async (executionId) => {
  const { data } = await apiClient.get(`/executions/${executionId}/status`);
  return data;
};
export const getAllExecutions = async () => {
  const { data } = await apiClient.get('/executions');
  return data.executions || [];
};
