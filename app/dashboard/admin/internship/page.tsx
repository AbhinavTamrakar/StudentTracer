import { getStudents } from '@/lib/db';

export default async function InternshipPage() {
  const students = await getStudents();
  const sorted = [...students].sort((a, b) => {
    const order = ['COMPLETED', 'IN-PROGRESS', 'NOT-STARTED'];
    return order.indexOf(a.profile?.internshipStatus || 'NOT-STARTED') - order.indexOf(b.profile?.internshipStatus || 'NOT-STARTED');
  });

  const groups = ['COMPLETED', 'IN-PROGRESS', 'NOT-STARTED'];
  const colors: Record<string, string> = {
    'COMPLETED': '#10b981', 'IN-PROGRESS': '#f59e0b', 'NOT-STARTED': '#ef4444',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Internship Tracking</h1>
        <p style={{ color: '#94a3b8', marginTop: '4px' }}>Tracking student internship progress</p>
      </div>
      {groups.map(group => {
        const list = sorted.filter(s => (s.profile?.internshipStatus || 'NOT-STARTED') === group);
        if (!list.length) return null;
        return (
          <div key={group} style={{ background: 'var(--surface)', border: `1px solid ${colors[group]}33`, borderRadius: '16px', overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', background: `${colors[group]}15`, borderBottom: `1px solid ${colors[group]}33`, display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: colors[group] }} />
              <span style={{ fontWeight: 700, color: colors[group] }}>{group.replace('-', ' ')}</span>
              <span style={{ marginLeft: 'auto', fontWeight: 600, fontSize: '0.85rem', color: '#94a3b8' }}>{list.length} student(s)</span>
            </div>
            <div style={{ padding: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
                {list.map(s => (
                  <div key={s.id} style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background)' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{s.name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{s.email}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
