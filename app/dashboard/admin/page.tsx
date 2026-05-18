import { getStudents } from '@/lib/db';

export default async function AdminDashboard() {
  const students = await getStudents();

  const employed = students.filter(s => s.profile?.employmentStatus === 'EMPLOYED').length;
  const internshipDone = students.filter(s => s.profile?.internshipStatus === 'COMPLETED').length;
  const avgGpa = students.reduce((sum, s) => sum + (s.record?.gpa || 0), 0) / (students.length || 1);

  const stats = [
    { label: 'Total Students', value: students.length, icon: '👥', color: '#6366f1' },
    { label: 'Employed', value: employed, icon: '💼', color: '#10b981' },
    { label: 'Internship Done', value: internshipDone, icon: '🎓', color: '#f59e0b' },
    { label: 'Avg GPA', value: avgGpa.toFixed(2), icon: '📚', color: '#ec4899' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>Admin Overview</h1>
        <p style={{ color: '#94a3b8' }}>Track all students across employment, internship, and academics.</p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px' }}>
        {stats.map(s => (
          <div key={s.label} style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            boxShadow: '0 1px 8px rgba(0,0,0,0.05)',
            transition: 'transform 0.2s',
          }}>
            <div style={{ fontSize: '1.5rem' }}>{s.icon}</div>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Student Table */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 1px 8px rgba(0,0,0,0.05)',
      }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontWeight: 600, fontSize: '1rem' }}>All Students</h2>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'rgba(99,102,241,0.05)' }}>
              {['Name', 'Faculty/Batch', 'Employment', 'Internship', 'GPA'].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.8rem', fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <tr key={s.id} style={{ borderTop: '1px solid var(--border)', background: i % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.01)' }}>
                <td style={{ padding: '14px 16px', fontWeight: 600, fontSize: '0.9rem' }}>{s.name}</td>
                <td style={{ padding: '14px 16px', fontSize: '0.85rem' }}>
                  <div style={{ fontWeight: 600 }}>{s.profile?.facultyStudied || '—'}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Batch: {s.profile?.batch || '—'}</div>
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <StatusBadge value={s.profile?.employmentStatus || 'N/A'} />
                </td>
                <td style={{ padding: '14px 16px' }}>
                  <StatusBadge value={s.profile?.internshipStatus || 'N/A'} />
                </td>
                <td style={{ padding: '14px 16px', fontWeight: 600, color: '#6366f1' }}>{s.record?.gpa ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusBadge({ value }: { value: string }) {
  const colors: Record<string, { bg: string; color: string }> = {
    'EMPLOYED': { bg: '#d1fae5', color: '#065f46' },
    'UNEMPLOYED': { bg: '#fee2e2', color: '#991b1b' },
    'SELF-EMPLOYED': { bg: '#dbeafe', color: '#1e40af' },
    'STAY-AT-HOME': { bg: '#f3f4f6', color: '#374151' },
    'COMPLETED': { bg: '#d1fae5', color: '#065f46' },
    'IN-PROGRESS': { bg: '#fef3c7', color: '#92400e' },
    'NOT-STARTED': { bg: '#fee2e2', color: '#991b1b' },
    'N/A': { bg: '#f3f4f6', color: '#6b7280' },
  };
  const c = colors[value] || colors['N/A'];
  return (
    <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600, background: c.bg, color: c.color }}>
      {value}
    </span>
  );
}
