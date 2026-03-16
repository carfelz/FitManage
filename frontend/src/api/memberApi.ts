import apiClient from './apiClient';
import { Member, MemberSummary } from '../types';

export const memberApi = {
  list: async (query?: string): Promise<Member[]> => {
    const response = await apiClient.get<Member[]>('/members', { params: { query } });
    return response.data;
  },

  create: async (member: Omit<Member, 'id'>): Promise<Member> => {
    const response = await apiClient.post<Member>('/members', member);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/members/${id}`);
  },

  getSummary: async (id: string): Promise<MemberSummary> => {
    const response = await apiClient.get<MemberSummary>(`/members/${id}/summary`);
    return response.data;
  },
};
