import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { toast } from 'sonner';
import { PasswordSettingForm } from './PasswordSettingForm';
import { HttpService } from '@/services/http';

vi.mock('@/services/http');
vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const mockedHttpService = vi.mocked(HttpService);

const renderForm = () => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <PasswordSettingForm />
    </QueryClientProvider>,
  );
};

const fillAndSubmit = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByLabelText(/current password/i), 'oldpassword');
  await user.type(screen.getByLabelText(/^new password$/i), 'newpassword123');
  await user.type(
    screen.getByLabelText(/confirm new password/i),
    'newpassword123',
  );
  await user.click(screen.getByRole('button', { name: /update password/i }));
};

describe('PasswordSettingForm', () => {
  beforeEach(() => {
    vi.mocked(mockedHttpService.changePassword).mockResolvedValue(undefined);
  });

  it('submits the current and new password to the API', async () => {
    const user = userEvent.setup();
    renderForm();

    await fillAndSubmit(user);

    await waitFor(() => {
      expect(mockedHttpService.changePassword).toHaveBeenCalledWith(
        {
          currentPassword: 'oldpassword',
          newPassword: 'newpassword123',
          confirmNewPassword: 'newpassword123',
        },
        expect.anything(),
      );
    });
    expect(toast.success).toHaveBeenCalled();
  });

  it('never writes the passwords to the console', async () => {
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    const user = userEvent.setup();
    renderForm();

    await fillAndSubmit(user);

    await waitFor(() => {
      expect(mockedHttpService.changePassword).toHaveBeenCalled();
    });

    const logged = JSON.stringify([
      ...logSpy.mock.calls,
      ...errorSpy.mock.calls,
      ...warnSpy.mock.calls,
    ]);

    expect(logged).not.toContain('oldpassword');
    expect(logged).not.toContain('newpassword123');
  });
});
