import { login, logout } from './auth';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';

vi.mock('firebase/auth', () => ({
  signInWithEmailAndPassword: vi.fn(),
  signOut: vi.fn(),
  onAuthStateChanged: vi.fn(),
}));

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
