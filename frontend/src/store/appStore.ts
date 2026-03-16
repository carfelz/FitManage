import { create } from 'zustand';
import { memberApi, planApi, membershipApi, checkInApi } from '../api';
import { Member, Plan, MemberSummary } from '../types';

interface AppState {
  members: Member[];
  plans: Plan[];
  loading: boolean;
  error: string | null;
  fetchMembers: (query?: string) => Promise<void>;
  fetchPlans: () => Promise<void>;
  createMember: (member: Omit<Member, 'id'>) => Promise<void>;
  assignMembership: (memberId: string, planId: string, startDate: string) => Promise<void>;
  cancelMembership: (membershipId: string) => Promise<void>;
  recordCheckIn: (memberId: string) => Promise<void>;
  deleteMember: (id: string) => Promise<void>;
  getMemberSummary: (id: string) => Promise<MemberSummary | null>;
}

export const useAppStore = create<AppState>((set) => ({
  members: [],
  plans: [],
  loading: false,
  error: null,

  fetchMembers: async (query) => {
    set({ loading: true, error: null });
    try {
      const members = await memberApi.list(query);
      set({ members, loading: false });
    } catch (err: unknown) {
      const errorObj = err as { response?: { data?: { error?: string } }; message?: string };
      const message = errorObj.response?.data?.error || errorObj.message || 'Failed to fetch members';
      set({ error: message, loading: false });
    }
  },

  fetchPlans: async () => {
    set({ loading: true, error: null });
    try {
      const plans = await planApi.list();
      set({ plans, loading: false });
    } catch (err: unknown) {
      const errorObj = err as { response?: { data?: { error?: string } }; message?: string };
      const message = errorObj.response?.data?.error || errorObj.message || 'Failed to fetch plans';
      set({ error: message, loading: false });
    }
  },

  createMember: async (member) => {
    set({ loading: true, error: null });
    try {
      await memberApi.create(member);
      await useAppStore.getState().fetchMembers();
      set({ loading: false });
    } catch (err: unknown) {
      const errorObj = err as { response?: { data?: { error?: string } }; message?: string };
      const message = errorObj.response?.data?.error || errorObj.message || 'Failed to create member';
      set({ error: message, loading: false });
      throw err;
    }
  },

  assignMembership: async (memberId, planId, startDate) => {
    set({ loading: true, error: null });
    try {
      await membershipApi.assign(memberId, planId, startDate);
      set({ loading: false });
    } catch (err: unknown) {
      const errorObj = err as { response?: { data?: { error?: string } }; message?: string };
      const message = errorObj.response?.data?.error || errorObj.message || 'Failed to assign membership';
      set({ error: message, loading: false });
      throw err;
    }
  },

  cancelMembership: async (membershipId) => {
    set({ loading: true, error: null });
    try {
      await membershipApi.cancel(membershipId);
      set({ loading: false });
    } catch (err: unknown) {
      const errorObj = err as { response?: { data?: { error?: string } }; message?: string };
      const message = errorObj.response?.data?.error || errorObj.message || 'Failed to cancel membership';
      set({ error: message, loading: false });
      throw err;
    }
  },

  recordCheckIn: async (memberId) => {
    set({ loading: true, error: null });
    try {
      await checkInApi.record(memberId);
      set({ loading: false });
    } catch (err: unknown) {
      const errorObj = err as { response?: { data?: { error?: string } }; message?: string };
      const message = errorObj.response?.data?.error || errorObj.message || 'Failed to record check-in';
      set({ error: message, loading: false });
      throw err;
    }
  },

  deleteMember: async (id) => {
    set({ loading: true, error: null });
    try {
      await memberApi.delete(id);
      await useAppStore.getState().fetchMembers();
      set({ loading: false });
    } catch (err: unknown) {
      const errorObj = err as { response?: { data?: { error?: string } }; message?: string };
      const message = errorObj.response?.data?.error || errorObj.message || 'Failed to delete member';
      set({ error: message, loading: false });
      throw err;
    }
  },

  getMemberSummary: async (id) => {
    try {
      return await memberApi.getSummary(id);
    } catch (err) {
      console.error(err);
      return null;
    }
  },
}));
