import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemberList } from '../MemberList';
import { useAppStore } from '../../store/appStore';

vi.mock('../../store/appStore', () => ({
  useAppStore: vi.fn(),
}));

describe('MemberList', () => {
  const mockSelectMember = vi.fn();
  const mockMembers = [
    { id: '1', firstName: 'John', lastName: 'Doe', email: 'john@example.com' },
    { id: '2', firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com' },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders a list of members', () => {
    vi.mocked(useAppStore).mockReturnValue({
      members: mockMembers,
      fetchMembers: vi.fn(),
      loading: false,
    });

    render(<MemberList onSelectMember={mockSelectMember} />);

    expect(screen.getByText('John Doe')).toBeDefined();
    expect(screen.getByText('Jane Smith')).toBeDefined();
    expect(screen.getByText('john@example.com')).toBeDefined();
  });

  it('shows no members found message', () => {
    vi.mocked(useAppStore).mockReturnValue({
      members: [],
      fetchMembers: vi.fn(),
      loading: false,
    });

    render(<MemberList onSelectMember={mockSelectMember} />);

    expect(screen.getByText('No members found.')).toBeDefined();
  });

  it('calls fetchMembers on search input change with debounce', async () => {
    const fetchMembersMock = vi.fn();
    vi.mocked(useAppStore).mockReturnValue({
      members: [],
      fetchMembers: fetchMembersMock,
      loading: false,
    });

    render(<MemberList onSelectMember={mockSelectMember} />);

    const searchInput = screen.getByPlaceholderText('Search members');
    fireEvent.change(searchInput, { target: { value: 'test' } });

    // Should not call immediately
    expect(fetchMembersMock).not.toHaveBeenCalled();

    // Should call after debounce
    await waitFor(() => {
      expect(fetchMembersMock).toHaveBeenCalledWith('test');
    }, { timeout: 500 });
  });

  it('calls onSelectMember when a member is clicked', () => {
    vi.mocked(useAppStore).mockReturnValue({
      members: mockMembers,
      fetchMembers: vi.fn(),
      loading: false,
    });

    render(<MemberList onSelectMember={mockSelectMember} />);

    fireEvent.click(screen.getByText('John Doe'));
    expect(mockSelectMember).toHaveBeenCalledWith('1');
  });
});
