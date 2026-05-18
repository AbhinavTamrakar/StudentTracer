import { getProfileByUserId, updateStudentProfile } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function StudentTracerPage() {
  const user = await getCurrentUser();
  if (!user) return null;
  const profile = await getProfileByUserId(user.id);

  async function handleSubmit(formData: FormData) {
    'use server';
    const user = await getCurrentUser();
    if (!user) return;

    const data = Object.fromEntries(formData);
    await updateStudentProfile(user.id, {
      batch: data.batch as string,
      regNo: data.regNo as string,
      facultyStudied: data.facultyStudied as string,
      employmentStatus: data.employmentStatus as any,
      internshipStatus: data.internshipStatus as any,
      company: data.company as string,
      position: data.position as string,
      salary: data.salary as string,
    });
    
    redirect('/dashboard/student');
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Tracer Information Form</h1>
        <p style={{ color: '#94a3b8', marginTop: '4px' }}>Please update your current professional status.</p>
      </div>

      <form action={handleSubmit} className="premium-card p-8 space-y-8">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* New Academic Info Section */}
          <div>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '16px', color: '#6366f1' }}>Academic Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Batch No.</label>
                <input type="text" name="batch" defaultValue={profile?.batch} placeholder="e.g. 2077" style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background)' }} required />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>University Registration No.</label>
                <input type="text" name="regNo" defaultValue={profile?.regNo} placeholder="e.g. 5-2-37-xxx-2017" style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background)' }} required />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', gridColumn: 'span 2' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Faculty Studied</label>
                <input type="text" name="facultyStudied" defaultValue={profile?.facultyStudied} placeholder="e.g. BE.IT / BE.Computer / BE.Software / BE.Civil" style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background)' }} required />
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '24px' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '16px', color: '#6366f1' }}>Employment Details</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Employment Status</label>
                <select name="employmentStatus" defaultValue={profile?.employmentStatus} style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background)' }} required>
                  <option value="EMPLOYED">Employed</option>
                  <option value="UNEMPLOYED">Unemployed</option>
                  <option value="SELF-EMPLOYED">Self-Employed</option>
                  <option value="STAY-AT-HOME">Stay at Home</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Company Name</label>
                <input type="text" name="company" defaultValue={profile?.company} placeholder="e.g. F1Soft" style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background)' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Position</label>
                <input type="text" name="position" defaultValue={profile?.position} placeholder="e.g. Software Engineer" style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background)' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Monthly Salary (NRs.)</label>
                <input type="text" name="salary" defaultValue={profile?.salary} placeholder="e.g. NRs. 50,000" style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background)' }} />
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '16px', color: '#6366f1' }}>Internship Status</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '300px' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Status</label>
              <select name="internshipStatus" defaultValue={profile?.internshipStatus} style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background)' }} required>
                <option value="NOT-STARTED">Not Started</option>
                <option value="IN-PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>
          </div>
        </div>

        <button type="submit" style={{ width: '100%', padding: '14px', borderRadius: '12px', background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: 'white', fontWeight: 700, fontSize: '1rem', border: 'none', cursor: 'pointer', transition: 'transform 0.2s' }}>
          Save Tracking Information
        </button>
      </form>
    </div>
  );
}
