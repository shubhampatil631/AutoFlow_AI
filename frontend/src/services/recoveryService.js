import { apiClient } from './apiClient';

export const getRecoveryState = async (executionId) => {
  const { data } = await apiClient.get(`/recovery/${executionId}`);
  return data;
};
