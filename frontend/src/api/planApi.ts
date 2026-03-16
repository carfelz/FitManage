import apiClient from './apiClient';
import { Plan } from '../types';

export const planApi = {
  list: async (): Promise<Plan[]> => {
    const response = await apiClient.get<Plan[]>('/plans');
    return response.data;
  },
};
