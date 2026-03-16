import apiClient from './apiClient';

export const checkInApi = {
  record: async (memberId: string): Promise<void> => {
    await apiClient.post('/check-ins', { memberId });
  },
};
