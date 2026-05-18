import { cookies } from 'next/headers';
import { getUserByEmail, getUserById, User } from './db';

const AUTH_COOKIE = 'auth_session';

export async function login(email: string, password?: string) {
  const user = await getUserByEmail(email);
  if (!user) return null;

  // Check password if provided (for real auth)
  if (password && user.password !== password) return null;

  const cookieStore = await cookies();
  cookieStore.set(AUTH_COOKIE, JSON.stringify({ id: user.id, role: user.role }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7 // 1 week
  });

  return user;
}

export async function getSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get(AUTH_COOKIE);
  if (!session) return null;
  return JSON.parse(session.value) as { id: string, role: string };
}

export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession();
  if (!session) return null;
  return await getUserById(session.id) || null;
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE);
}
