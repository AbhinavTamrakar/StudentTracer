import { getStudents } from '@/lib/db';

export default async function EmploymentPage() {
  const students = await getStudents();
  const sorted = [...students].sort((a, b) => {
    const order = ['EMPLOYED', 'SELF-EMPLOYED', 'STAY-AT-HOME', 'UNEMPLOYED'];
    return order.indexOf(a.profile?.employmentStatus || 'UNEMPLOYED') - order.indexOf(b.profile?.employmentStatus || 'UNEMPLOYED');
  });

  const groups = ['EMPLOYED', 'SELF-EMPLOYED', 'STAY-AT-HOME', 'UNEMPLOYED'];
  const colors: Record<string, string> = {
    'EMPLOYED': '#10b981', 'SELF-EMPLOYED': '#6366f1', 'STAY-AT-HOME': '#f59e0b', 'UNEMPLOYED': '#ef4444',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Employment Tracking</h1>
        <p style={{ color: '#94a3b8', marginTop: '4px' }}>Students sorted by employment status</p>
      </div>
      {groups.map(group => {
        const list = sorted.filter(s => (s.profile?.employmentStatus || 'UNEMPLOYED') === group);
        if (!list.length) return null;
        return (
          <div key={group} style={{ background: 'var(--surface)', border: `1px solid ${colors[group]}33`, borderRadius: '16px', overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', background: `${colors[group]}15`, borderBottom: `1px solid ${colors[group]}33`, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: colors[group] }} />
              <span style={{ fontWeight: 700, color: colors[group] }}>{group}</span>
              <span style={{ marginLeft: 'auto', fontWeight: 600, fontSize: '0.85rem', color: '#94a3b8' }}>{list.length} student(s)</span>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['Name', 'Company', 'Position', 'Salary'].map(h => (
                    <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: '0.78rem', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {list.map(s => (
                  <tr key={s.id} style={{ borderTop: '1px solid var(--border)' }}>
                    <td style={{ padding: '12px 16px', fontWeight: 600 }}>{s.name}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{s.profile?.company || '—'}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{s.profile?.position || '—'}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.875rem' }}>{s.profile?.salary || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
