import apiClient from './apiClient';

export const membershipApi = {
  assign: async (memberId: string, planId: string, startDate: string): Promise<void> => {
    await apiClient.post('/memberships', { memberId, planId, startDate });
  },

  cancel: async (membershipId: string): Promise<void> => {
    await apiClient.post(`/memberships/${membershipId}/cancel`);
  },
};
