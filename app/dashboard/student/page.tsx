import { getStudents } from '@/lib/db';
import { getCurrentUser as getAuthUser } from '@/lib/auth';
import Link from 'next/link';

export default async function StudentDashboard() {
  const authUser = await getAuthUser();
  if (!authUser) return null;

  const students = await getStudents();
  const student = students.find(s => s.id === authUser.id);
  const profile = student?.profile;
  const record = student?.record;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>Welcome back, {authUser.name}!</h1>
          <p style={{ color: '#94a3b8' }}>Keep your profile and tracer data updated for career support.</p>
        </div>
        <Link href="/dashboard/student/tracer" style={{ padding: '12px 20px', borderRadius: '12px', background: '#6366f1', color: 'white', fontWeight: 600, textDecoration: 'none' }}>
          Update Tracer Form
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px' }}>
        {/* Academic Status */}
        <div className="premium-card p-6 flex flex-col gap-6">
          <h2 style={{ fontWeight: 700, fontSize: '1.1rem' }}>Academic Standings</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.1)' }}>
              <div style={{ fontSize: '0.75rem', color: '#6366f1', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>Current GPA</div>
              <div style={{ fontSize: '2rem', fontWeight: 800 }}>{record?.gpa || 'N/A'}</div>
            </div>
             <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.1)' }}>
              <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>Attendance</div>
              <div style={{ fontSize: '2rem', fontWeight: 800 }}>{record?.attendance || 0}%</div>
            </div>
          </div>
          <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Verified by Faculty on {record?.lastUpdated || 'N/A'}</div>
        </div>

        {/* Career Status */}
        <div className="premium-card p-6 flex flex-col gap-4">
          <h2 style={{ fontWeight: 700, fontSize: '1.1rem' }}>Career Status</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
               <span style={{ color: '#94a3b8' }}>Employment:</span>
               <span style={{ fontWeight: 600 }}>{profile?.employmentStatus || 'Not Set'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
               <span style={{ color: '#94a3b8' }}>Internship:</span>
               <span style={{ fontWeight: 600 }}>{profile?.internshipStatus || 'Not Set'}</span>
            </div>
             <div style={{ borderTop: '1px solid var(--border)', paddingTop: '12px', marginTop: '4px' }}>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>Current Company:</div>
              <div style={{ fontWeight: 700 }}>{profile?.company || 'N/A'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
