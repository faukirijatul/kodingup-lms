import { changePassword, login, logout } from './auth';
import { auth } from '@/configs/firebase';
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
} from 'firebase/auth';

vi.mock('firebase/auth', () => ({
  signInWithEmailAndPassword: vi.fn(),
  signOut: vi.fn(),
  onAuthStateChanged: vi.fn(),
  EmailAuthProvider: { credential: vi.fn() },
  reauthenticateWithCredential: vi.fn(),
  updatePassword: vi.fn(),
}));

const mockAuth = auth as unknown as { currentUser: { email: string } | null };

describe('login', () => {
  it('signs in with Firebase and returns the authenticated user', async () => {
    const user = { uid: 'uid-1', email: 'user@example.com' };
    vi.mocked(signInWithEmailAndPassword).mockResolvedValue({ user } as never);

    const result = await login({
      email: 'user@example.com',
      password: 'password123',
    });

    expect(signInWithEmailAndPassword).toHaveBeenCalledWith(
      expect.anything(),
      'user@example.com',
      'password123',
    );
    expect(result).toBe(user);
  });

  it('does not persist any token in localStorage', async () => {
    localStorage.clear();
    vi.mocked(signInWithEmailAndPassword).mockResolvedValue({
      user: { uid: 'uid-1' },
    } as never);

    await login({ email: 'user@example.com', password: 'password123' });

    expect(localStorage.length).toBe(0);
  });
});

describe('logout', () => {
  it('signs out from Firebase', async () => {
    vi.mocked(signOut).mockResolvedValue();

    await logout();

    expect(signOut).toHaveBeenCalledTimes(1);
  });
});

describe('changePassword', () => {
  const values = {
    currentPassword: 'oldpassword',
    newPassword: 'newpassword123',
    confirmNewPassword: 'newpassword123',
  };

  beforeEach(() => {
    mockAuth.currentUser = { email: 'user@example.com' };
    vi.mocked(EmailAuthProvider.credential).mockReturnValue({} as never);
    vi.mocked(reauthenticateWithCredential).mockResolvedValue({} as never);
    vi.mocked(updatePassword).mockResolvedValue();
  });

  it('reauthenticates with the current password then updates the password', async () => {
    await changePassword(values);

    expect(EmailAuthProvider.credential).toHaveBeenCalledWith(
      'user@example.com',
      'oldpassword',
    );
    expect(reauthenticateWithCredential).toHaveBeenCalledTimes(1);
    expect(updatePassword).toHaveBeenCalledWith(
      expect.objectContaining({ email: 'user@example.com' }),
      'newpassword123',
    );
  });

  it('throws without touching Firebase when no user is signed in', async () => {
    mockAuth.currentUser = null;

    await expect(changePassword(values)).rejects.toThrow(
      'You must be signed in to change your password',
    );
    expect(reauthenticateWithCredential).not.toHaveBeenCalled();
    expect(updatePassword).not.toHaveBeenCalled();
  });
});
