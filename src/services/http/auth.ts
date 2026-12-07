import { auth } from '@/configs/firebase';
import type { LoginFormValues } from '@/schemas/auth';
import type { PasswordSettingFormValues } from '@/schemas/passwordSetting';
import {
  EmailAuthProvider,
  onAuthStateChanged,
  reauthenticateWithCredential,
  signInWithEmailAndPassword,
  signOut,
  updatePassword as updateFirebasePassword,
  type User,
} from 'firebase/auth';

export async function login({
  email,
  password,
}: LoginFormValues): Promise<User> {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password,
  );

  return userCredential.user;
}

export async function changePassword({
  currentPassword,
  newPassword,
}: PasswordSettingFormValues): Promise<void> {
  const user = auth.currentUser;

  if (!user || !user.email) {
    throw new Error('You must be signed in to change your password');
  }

  const credential = EmailAuthProvider.credential(user.email, currentPassword);
  await reauthenticateWithCredential(user, credential);
  await updateFirebasePassword(user, newPassword);
}

export async function logout() {
  await signOut(auth);
}

export function getCurrentUser(): Promise<User | null> {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });
}
