import { getStudents } from '@/lib/db';

export default async function AdminStudentsPage() {
  const students = await getStudents();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Student Directory</h1>
        <p style={{ color: '#94a3b8', marginTop: '4px' }}>Full list of registered students.</p>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden' }}>
        <div style={{ padding: '24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {students.map(s => (
              <div key={s.id} className="premium-card p-6 flex flex-col gap-4">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#6366f1', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                    {s.name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700 }}>{s.name}</div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{s.email}</div>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.75rem' }}>
                  <div style={{ padding: '8px', borderRadius: '8px', background: 'var(--background)' }}>
                    <div style={{ color: '#94a3b8', marginBottom: '2px' }}>GPA</div>
                    <div style={{ fontWeight: 700 }}>{s.record?.gpa || '—'}</div>
                  </div>
                  <div style={{ padding: '8px', borderRadius: '8px', background: 'var(--background)' }}>
                    <div style={{ color: '#94a3b8', marginBottom: '2px' }}>Attendance</div>
                    <div style={{ fontWeight: 700 }}>{s.record?.attendance || 0}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
