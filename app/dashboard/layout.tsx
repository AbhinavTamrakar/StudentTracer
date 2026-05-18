import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { logout } from '@/lib/auth';
import Link from 'next/link';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect('/login');

  const roleColors: Record<string, string> = {
    ADMIN: 'bg-indigo-500',
    FACULTY: 'bg-emerald-500',
    STUDENT: 'bg-amber-500',
  };

  const navLinks: Record<string, { href: string; label: string }[]> = {
    ADMIN: [
      { href: '/dashboard/admin', label: '📊 Overview' },
      { href: '/dashboard/admin/students', label: '👥 Students' },
      { href: '/dashboard/admin/employment', label: '💼 Employment' },
      { href: '/dashboard/admin/internship', label: '🎓 Internship' },
      { href: '/dashboard/admin/academic', label: '📚 Academic' },
    ],
    FACULTY: [
      { href: '/dashboard/faculty', label: '📋 Dashboard' },
      { href: '/dashboard/faculty/records', label: '📝 Add Records' },
    ],
    STUDENT: [
      { href: '/dashboard/student', label: '🏠 Home' },
      { href: '/dashboard/student/profile', label: '👤 My Profile' },
      { href: '/dashboard/student/tracer', label: '📋 Tracer Form' },
    ],
  };

  const links = navLinks[user.role] || [];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--background)' }}>
      {/* Sidebar */}
      <aside style={{
        width: '240px',
        background: 'var(--surface)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 16px',
        gap: '8px',
        position: 'fixed',
        top: 0,
        left: 0,
        height: '100vh',
      }}>
        <div style={{ marginBottom: '24px', paddingLeft: '8px' }}>
          <h1 style={{ fontSize: '1.2rem', fontWeight: 700, background: 'linear-gradient(135deg,#6366f1,#a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Student Tracer
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.75rem', fontWeight: 700 }}
              className={roleColors[user.role]}>
              {user.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.name}</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{user.role}</div>
            </div>
          </div>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {links.map(link => (
            <Link key={link.href} href={link.href} style={{
              padding: '10px 12px',
              borderRadius: '10px',
              fontSize: '0.875rem',
              fontWeight: 500,
              color: 'var(--foreground)',
              textDecoration: 'none',
              transition: 'background 0.2s',
            }}
              className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        <form action={async () => { 'use server'; await logout(); redirect('/login'); }}>
          <button type="submit" style={{
            width: '100%',
            padding: '10px',
            borderRadius: '10px',
            border: '1px solid var(--border)',
            background: 'transparent',
            color: '#ef4444',
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: '0.875rem',
          }}>
            🚪 Sign Out
          </button>
        </form>
      </aside>

      {/* Main */}
      <main style={{ marginLeft: '240px', flex: 1, padding: '32px' }}>
        {children}
      </main>

      <style>{`
        .nav-link:hover { background: rgba(99,102,241,0.1); color: #6366f1; }
      `}</style>
    </div>
  );
}
