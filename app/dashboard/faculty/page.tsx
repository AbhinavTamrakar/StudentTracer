import { getStudents } from '@/lib/db';
import { getCurrentUser as getAuthUser } from '@/lib/auth';

export default async function FacultyDashboard({ searchParams }: { searchParams: Promise<{ faculty?: string, batch?: string }> }) {
  const authUser = await getAuthUser();
  const students = await getStudents();
  const params = await searchParams;
  
  // Available filters for dropdowns
  const faculties = [...new Set(students.map(s => s.profile?.facultyStudied).filter(Boolean))];
  const batches = [...new Set(students.map(s => s.profile?.batch).filter(Boolean))];

  // Apply filters
  const assignedStudents = students.filter(s => {
    const matchFaculty = !params.faculty || s.profile?.facultyStudied === params.faculty;
    const matchBatch = !params.batch || s.profile?.batch === params.batch;
    return matchFaculty && matchBatch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '4px' }}>Faculty Portal</h1>
          <p style={{ color: '#94a3b8' }}>Manage academic performance for your students.</p>
        </div>
        
        {/* Filter UI */}
        <form className="glass p-4 rounded-2xl flex items-center gap-4 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold uppercase text-slate-400">Faculty</label>
            <select 
              name="faculty" 
              defaultValue={params.faculty || ""}
              className="bg-transparent text-sm font-semibold outline-none min-w-[120px]"
            >
              <option value="">All Faculties</option>
              {faculties.map(f => <option key={f} value={f!}>{f}</option>)}
            </select>
          </div>
          
          <div className="w-px h-8 bg-slate-200 dark:bg-slate-800" />
          
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold uppercase text-slate-400">Batch</label>
            <select 
              name="batch" 
              defaultValue={params.batch || ""}
              className="bg-transparent text-sm font-semibold outline-none min-w-[100px]"
            >
              <option value="">All Batches</option>
              {batches.map(b => <option key={b} value={b!}>{b}</option>)}
            </select>
          </div>

          <button 
            type="submit"
            className="p-2 px-4 rounded-xl bg-primary text-white text-sm font-bold shadow-md shadow-primary/20 hover:scale-105 transition-transform"
          >
            Filter
          </button>
          
          {(params.faculty || params.batch) && (
            <a href="/dashboard/faculty" className="text-xs text-slate-500 hover:text-red-500 font-medium">Clear</a>
          )}
        </form>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        <div className="premium-card p-6">
          <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '8px' }}>Filtered Students</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 700 }}>{assignedStudents.length}</div>
        </div>
        <div className="premium-card p-6">
          <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '8px' }}>Total Assigned</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 700, color: '#6366f1' }}>{students.length}</div>
        </div>
        <div className="premium-card p-6">
          <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '8px' }}>Avg Attendance</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 700, color: '#10b981' }}>
            {assignedStudents.length > 0 
              ? Math.round(assignedStudents.reduce((acc, s) => acc + (s.record?.attendance || 0), 0) / assignedStudents.length) 
              : 0}%
          </div>
        </div>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontWeight: 600 }}>Student Performance List</h2>
          <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
            Found {assignedStudents.length} student(s)
          </div>
        </div>
        <div style={{ padding: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {assignedStudents.length > 0 ? assignedStudents.map(s => (
              <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px', borderRadius: '12px', border: '1px solid var(--border)' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: '#e0f2fe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#0369a1' }}>
                  {s.name[0]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{s.name}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                    {s.profile?.facultyStudied} • Batch {s.profile?.batch}
                  </div>
                </div>
                <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, color: '#6366f1' }}>{s.record?.gpa || '—'} GPA</div>
                    <div style={{ fontSize: '0.7rem', color: '#10b981' }}>{s.record?.attendance}% Attendance</div>
                  </div>
                  <a 
                    href={`/dashboard/faculty/records?studentId=${s.id}`}
                    style={{ 
                      padding: '8px 12px', 
                      borderRadius: '8px', 
                      background: 'rgba(99,102,241,0.1)', 
                      color: '#6366f1', 
                      fontSize: '0.75rem', 
                      fontWeight: 700,
                      textDecoration: 'none'
                    }}
                  >
                    Edit
                  </a>
                </div>
              </div>
            )) : (
              <div className="text-center py-8 text-slate-500">
                No students found matching the selected filters.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
