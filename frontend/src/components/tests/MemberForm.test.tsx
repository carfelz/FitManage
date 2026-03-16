import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemberForm } from '../MemberForm';
import { useAppStore } from '../../store/appStore';

vi.mock('../../store/appStore', () => ({
  useAppStore: vi.fn(),
}));

describe('MemberForm', () => {
  it('renders correctly', () => {
    vi.mocked(useAppStore).mockReturnValue({
      createMember: vi.fn(),
      loading: false,
    });

    render(<MemberForm />);

    expect(screen.getByText('Register New Member')).toBeDefined();
    expect(screen.getByPlaceholderText('John')).toBeDefined();
    expect(screen.getByPlaceholderText('Doe')).toBeDefined();
    expect(screen.getByPlaceholderText('john.doe@example.com')).toBeDefined();
  });

  it('calls createMember on submit', async () => {
    const createMemberMock = vi.fn().mockResolvedValue({});
    vi.mocked(useAppStore).mockReturnValue({
      createMember: createMemberMock,
      loading: false,
    });

    // Mock alert
    vi.stubGlobal('alert', vi.fn());

    render(<MemberForm />);

    fireEvent.change(screen.getByPlaceholderText('John'), { target: { value: 'John' } });
    fireEvent.change(screen.getByPlaceholderText('Doe'), { target: { value: 'Doe' } });
    fireEvent.change(screen.getByPlaceholderText('john.doe@example.com'), { target: { value: 'john@example.com' } });

    fireEvent.click(screen.getByText('Create Member'));

    expect(createMemberMock).toHaveBeenCalledWith({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
    });
  });

  it('shows loading state on button', () => {
    vi.mocked(useAppStore).mockReturnValue({
      createMember: vi.fn(),
      loading: true,
    });

    const { container } = render(<MemberForm />);

    const button = screen.getByRole('button');
    expect(button.hasAttribute('disabled')).toBe(true);
    expect(container.querySelector('.animate-spin')).not.toBeNull();
  });
});
