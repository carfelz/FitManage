import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemberProfile } from '../MemberProfile';
import { useAppStore } from '../../store/appStore';

vi.mock('../../store/appStore', () => ({
  useAppStore: vi.fn(),
}));

describe('MemberProfile', () => {
  const memberId = '123';
  const mockSummary = {
    member: { id: memberId, firstName: 'John', lastName: 'Doe', email: 'john@example.com' },
    activeMembership: null,
    memberships: [],
    checkIns: [],
    lastCheckIn: null,
    checkInCountLast30Days: 0,
  };

  const mockPlans = [
    { id: 'p1', name: 'Basic', price: 10, durationMonths: 1 },
  ];

  const storeMocks = {
    getMemberSummary: vi.fn(),
    plans: mockPlans,
    fetchPlans: vi.fn(),
    assignMembership: vi.fn(),
    cancelMembership: vi.fn(),
    recordCheckIn: vi.fn(),
    deleteMember: vi.fn(),
    error: null,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal('alert', vi.fn());
    vi.stubGlobal('confirm', vi.fn().mockReturnValue(true));
  });

  it('renders loading state initially', () => {
    vi.mocked(useAppStore).mockReturnValue({
      ...storeMocks,
      getMemberSummary: vi.fn().mockReturnValue(new Promise(() => {})), // Never resolves
    });

    render(<MemberProfile memberId={memberId} />);
    expect(screen.getByText('Loading profile...')).toBeDefined();
  });

  it('renders member details and "No Active Membership" state', async () => {
    vi.mocked(useAppStore).mockReturnValue({
      ...storeMocks,
      getMemberSummary: vi.fn().mockResolvedValue(mockSummary),
    });

    render(<MemberProfile memberId={memberId} />);

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeDefined();
      expect(screen.getByText('No Active Membership')).toBeDefined();
      expect(screen.getByText('Assign Plan')).toBeDefined();
    });
  });

  it('renders active membership details', async () => {
    const activeSummary = {
      ...mockSummary,
      activeMembership: {
        id: 'm1',
        planName: 'Basic',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 86400000).toISOString(),
        status: 'ACTIVE',
      },
    };

    vi.mocked(useAppStore).mockReturnValue({
      ...storeMocks,
      getMemberSummary: vi.fn().mockResolvedValue(activeSummary),
    });

    render(<MemberProfile memberId={memberId} />);

    await waitFor(() => {
      expect(screen.getByText('Active')).toBeDefined();
      expect(screen.getByText('Plan: Basic')).toBeDefined();
      expect(screen.getByText('Cancel Membership')).toBeDefined();
    });
  });

  it('calls assignMembership on plan assignment', async () => {
    vi.mocked(useAppStore).mockReturnValue({
      ...storeMocks,
      getMemberSummary: vi.fn().mockResolvedValue(mockSummary),
    });

    render(<MemberProfile memberId={memberId} />);

    await waitFor(() => screen.getByText('Assign Plan'));

    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'p1' } });
    fireEvent.click(screen.getByText('Assign Plan'));

    expect(storeMocks.assignMembership).toHaveBeenCalledWith(memberId, 'p1', expect.any(String));
  });

  it('calls recordCheckIn when check-in button is clicked (if active)', async () => {
    const activeSummary = {
      ...mockSummary,
      activeMembership: {
        id: 'm1',
        planName: 'Basic',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 86400000).toISOString(),
        status: 'ACTIVE',
      },
    };

    vi.mocked(useAppStore).mockReturnValue({
      ...storeMocks,
      getMemberSummary: vi.fn().mockResolvedValue(activeSummary),
    });

    render(<MemberProfile memberId={memberId} />);

    await waitFor(() => screen.getByText('Record Check-in'));
    fireEvent.click(screen.getByText('Record Check-in'));

    expect(storeMocks.recordCheckIn).toHaveBeenCalledWith(memberId);
  });

  it('calls deleteMember when delete button is clicked', async () => {
    vi.mocked(useAppStore).mockReturnValue({
      ...storeMocks,
      getMemberSummary: vi.fn().mockResolvedValue(mockSummary),
    });

    const onDeleteMock = vi.fn();
    render(<MemberProfile memberId={memberId} onDelete={onDeleteMock} />);

    await waitFor(() => screen.getByText('Delete Member'));
    fireEvent.click(screen.getByText('Delete Member'));

    expect(storeMocks.deleteMember).toHaveBeenCalledWith(memberId);
  });
});
