import { getProfileByUserId, mockRecords } from '@/lib/db';
import { getCurrentUser as getAuthUser } from '@/lib/auth';
import Link from 'next/link';

export default async function StudentProfilePage() {
  const authUser = await getAuthUser();
  if (!authUser) return null;

  const profile = await getProfileByUserId(authUser.id);
  const record = mockRecords.find(r => r.studentId === authUser.id);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>My Profile</h1>
          <p style={{ color: '#94a3b8' }}>View and manage your academic and professional information.</p>
        </div>
        <Link href="/dashboard/student/tracer" style={{ padding: '10px 18px', borderRadius: '10px', background: '#6366f1', color: 'white', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem' }}>
          ✏️ Edit Details
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>
        {/* Left Column: Avatar and Basic Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="premium-card p-8 flex flex-col items-center text-center gap-4">
            <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, #6366f1, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 800, color: 'white', boxShadow: '0 8px 16px rgba(99, 102, 241, 0.3)' }}>
              {authUser.name[0]}
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{authUser.name}</h2>
              <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{authUser.email}</p>
            </div>
            <div style={{ padding: '4px 12px', borderRadius: '20px', background: '#e0f2fe', color: '#0369a1', fontSize: '0.75rem', fontWeight: 700 }}>
              STUDENT ROLE
            </div>
          </div>

          <div className="premium-card p-6 flex flex-col gap-4">
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Quick Stats</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span style={{ color: '#94a3b8' }}>GPA:</span>
                <span style={{ fontWeight: 700, color: '#6366f1' }}>{record?.gpa || 'N/A'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span style={{ color: '#94a3b8' }}>Attendance:</span>
                <span style={{ fontWeight: 700, color: '#10b981' }}>{record?.attendance || 0}%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span style={{ color: '#94a3b8' }}>Credits:</span>
                <span style={{ fontWeight: 700 }}>{record?.credits || 0}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Info Sections */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Academic Info */}
          <div className="premium-card p-8 flex flex-col gap-6">
            <div style={{ borderLeft: '4px solid #6366f1', paddingLeft: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Academic Background</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Faculty/Major</label>
                <p style={{ fontWeight: 600, fontSize: '1rem', marginTop: '4px' }}>{profile?.facultyStudied || 'Not Specified'}</p>
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Batch</label>
                <p style={{ fontWeight: 600, fontSize: '1rem', marginTop: '4px' }}>{profile?.batch || 'Not Specified'}</p>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>University Reg. No.</label>
                <p style={{ fontWeight: 600, fontSize: '1rem', marginTop: '4px' }}>{profile?.regNo || 'Not Specified'}</p>
              </div>
            </div>
          </div>

          {/* Professional Status */}
          <div className="premium-card p-8 flex flex-col gap-6">
            <div style={{ borderLeft: '4px solid #10b981', paddingLeft: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Professional Status</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Employment Status</label>
                <div style={{ marginTop: '4px' }}>
                  <span style={{ padding: '4px 10px', borderRadius: '6px', background: '#d1fae5', color: '#065f46', fontSize: '0.8rem', fontWeight: 700 }}>
                    {profile?.employmentStatus || 'NOT SET'}
                  </span>
                </div>
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Internship Status</label>
                 <div style={{ marginTop: '4px' }}>
                  <span style={{ padding: '4px 10px', borderRadius: '6px', background: '#fef3c7', color: '#92400e', fontSize: '0.8rem', fontWeight: 700 }}>
                    {profile?.internshipStatus || 'NOT SET'}
                  </span>
                </div>
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Current Company</label>
                <p style={{ fontWeight: 600, fontSize: '1rem', marginTop: '4px' }}>{profile?.company || 'N/A'}</p>
              </div>
               <div>
                <label style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Current Position</label>
                <p style={{ fontWeight: 600, fontSize: '1rem', marginTop: '4px' }}>{profile?.position || 'N/A'}</p>
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>Monthly Salary</label>
                <p style={{ fontWeight: 700, fontSize: '1.1rem', marginTop: '4px', color: '#109267' }}>{profile?.salary || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
