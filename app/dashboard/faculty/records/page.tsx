import { getStudents, updateAcademicRecord } from '@/lib/db';
import { redirect } from 'next/navigation';

export default async function FacultyRecordsPage({ searchParams }: { searchParams: Promise<{ studentId?: string }> }) {
  const students = await getStudents();
  const params = await searchParams;
  
  const selectedStudent = students.find(s => s.id === params.studentId);
  const existingRecord = selectedStudent?.record;

  async function handleSubmit(formData: FormData) {
    'use server';
    const data = Object.fromEntries(formData);
    const studentId = data.studentId as string;
    
    await updateAcademicRecord(studentId, {
      semester: Number(data.semester),
      gpa: Number(data.gpa),
      attendance: Number(data.attendance),
      credits: Number(data.credits),
    });
    
    redirect('/dashboard/faculty');
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>
          {selectedStudent ? `Edit Record for ${selectedStudent.name}` : 'Update Academic Records'}
        </h1>
        <p style={{ color: '#94a3b8', marginTop: '4px' }}>Submit performance data for specific students.</p>
      </div>

      <form action={handleSubmit} className="premium-card p-8 space-y-6">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Student</label>
            <select 
              name="studentId" 
              defaultValue={selectedStudent?.id || ""} 
              style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background)' }} 
              required
            >
              <option value="">Select Student</option>
              {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Semester</label>
            <input 
              type="number" 
              name="semester" 
              defaultValue={existingRecord?.semester}
              placeholder="e.g. 7" 
              style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background)' }} 
              required 
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>GPA</label>
            <input 
              type="number" 
              step="0.01" 
              name="gpa" 
              defaultValue={existingRecord?.gpa}
              placeholder="e.g. 3.75" 
              style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background)' }} 
              required 
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Attendance (%)</label>
            <input 
              type="number" 
              name="attendance" 
              defaultValue={existingRecord?.attendance}
              placeholder="e.g. 95" 
              style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background)' }} 
              required 
            />
          </div>

           <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Credits Earned</label>
            <input 
              type="number" 
              name="credits" 
              defaultValue={existingRecord?.credits}
              placeholder="e.g. 110" 
              style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--background)' }} 
              required 
            />
          </div>
        </div>

        <button type="submit" style={{ width: '100%', padding: '14px', borderRadius: '12px', background: '#10b981', color: 'white', fontWeight: 700, transition: 'opacity 0.2s', marginTop: '12px' }}>
          {selectedStudent ? 'Save Changes' : 'Update Record'}
        </button>
      </form>
    </div>
  );
}
