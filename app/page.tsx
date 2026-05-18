import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function Home() {
  const session = await getSession();

  if (!session) {
    redirect('/login');
  }

  const role = session.role;
  if (role === 'ADMIN') redirect('/dashboard/admin');
  if (role === 'FACULTY') redirect('/dashboard/faculty');
  if (role === 'STUDENT') redirect('/dashboard/student');

  return null;
}
