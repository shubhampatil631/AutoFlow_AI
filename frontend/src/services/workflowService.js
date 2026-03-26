import { apiClient } from './apiClient';

export const getWorkflows = async () => {
  const { data } = await apiClient.get('/workflows/');
  return data.workflows || [];
};

export const createWorkflow = async (workflowPayload) => {
  const { data } = await apiClient.post('/workflows/', workflowPayload);
  return data;
};
