import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useAppStore } from '../appStore';
import { memberApi, planApi } from '../../api';

vi.mock('../../api', () => ({
  memberApi: {
    list: vi.fn(),
    create: vi.fn(),
  },
  planApi: {
    list: vi.fn(),
  },
  membershipApi: {
    assign: vi.fn(),
    cancel: vi.fn(),
  },
  checkInApi: {
    record: vi.fn(),
  },
}));

describe('appStore', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useAppStore.setState({
      members: [],
      plans: [],
      loading: false,
      error: null,
    });
  });

  it('should fetch members successfully', async () => {
    const mockMembers = [{ id: '1', firstName: 'John', lastName: 'Doe', email: 'john@example.com' }];
    vi.mocked(memberApi.list).mockResolvedValue(mockMembers);

    await useAppStore.getState().fetchMembers();

    expect(useAppStore.getState().members).toEqual(mockMembers);
    expect(useAppStore.getState().loading).toBe(false);
    expect(memberApi.list).toHaveBeenCalled();
  });

  it('should handle fetch members error', async () => {
    vi.mocked(memberApi.list).mockRejectedValue({ response: { data: { error: 'Fetch failed' } } });

    await useAppStore.getState().fetchMembers();

    expect(useAppStore.getState().error).toBe('Fetch failed');
    expect(useAppStore.getState().loading).toBe(false);
  });

  it('should fetch plans successfully', async () => {
    const mockPlans = [{ id: 'p1', name: 'Basic', price: 10, durationMonths: 1 }];
    vi.mocked(planApi.list).mockResolvedValue(mockPlans);

    await useAppStore.getState().fetchPlans();

    expect(useAppStore.getState().plans).toEqual(mockPlans);
    expect(useAppStore.getState().loading).toBe(false);
    expect(planApi.list).toHaveBeenCalled();
  });

  it('should create a member and refresh the list', async () => {
    const newMember = { firstName: 'Jane', lastName: 'Doe', email: 'jane@example.com' };
    vi.mocked(memberApi.create).mockResolvedValue({ id: '2', ...newMember });
    vi.mocked(memberApi.list).mockResolvedValue([]);

    await useAppStore.getState().createMember(newMember);

    expect(memberApi.create).toHaveBeenCalledWith(newMember);
    expect(memberApi.list).toHaveBeenCalled();
  });
});
