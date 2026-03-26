import { apiClient } from './apiClient';

export const getAuditLogs = async (executionId) => {
  const { data } = await apiClient.get(`/audit/${executionId}`);
  return data.logs || [];
};
