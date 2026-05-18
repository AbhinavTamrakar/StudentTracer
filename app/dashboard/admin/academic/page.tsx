import { getStudents } from '@/lib/db';

export default async function AcademicTrackingPage() {
  const students = await getStudents();
  const sorted = [...students].sort((a, b) => (b.record?.gpa || 0) - (a.record?.gpa || 0));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Academic Performance Ranking</h1>
        <p style={{ color: '#94a3b8', marginTop: '4px' }}>Automatically sorted by GPA (High to Low)</p>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', background: 'rgba(0,0,0,0.02)' }}>
              {['Rank', 'Student Name', 'GPA', 'Attendance', 'Credits', 'Semester'].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.8rem', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((s, index) => (
              <tr key={s.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '14px 16px', fontWeight: 700, color: index < 3 ? '#6366f1' : '#94a3b8' }}>#{index + 1}</td>
                <td style={{ padding: '14px 16px', fontWeight: 600 }}>{s.name}</td>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '40px', height: '8px', borderRadius: '4px', background: '#e2e8f0', overflow: 'hidden' }}>
                      <div style={{ width: `${(s.record?.gpa || 0) / 4 * 100}%`, height: '100%', background: '#6366f1' }} />
                    </div>
                    <span style={{ fontWeight: 700 }}>{s.record?.gpa || 'N/A'}</span>
                  </div>
                </td>
                <td style={{ padding: '14px 16px' }}>
                   <span style={{ fontSize: '0.9rem', color: (s.record?.attendance || 0) < 75 ? '#ef4444' : 'inherit' }}>
                    {s.record?.attendance}%
                   </span>
                </td>
                <td style={{ padding: '14px 16px', fontSize: '0.875rem' }}>{s.record?.credits || 0}</td>
                <td style={{ padding: '14px 16px', fontSize: '0.875rem' }}>{s.record?.semester || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
