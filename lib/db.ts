import fs from 'fs/promises';
import path from 'path';

export type UserRole = 'ADMIN' | 'FACULTY' | 'STUDENT';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  password?: string;
}

export interface StudentProfile {
  id: string;
  userId: string;
  employmentStatus: 'EMPLOYED' | 'UNEMPLOYED' | 'SELF-EMPLOYED' | 'STAY-AT-HOME';
  internshipStatus: 'COMPLETED' | 'IN-PROGRESS' | 'NOT-STARTED';
  company?: string;
  position?: string;
  salary?: string;
  batch?: string;
  regNo?: string;
  facultyStudied?: string;
}

export interface AcademicRecord {
  id: string;
  studentId: string;
  facultyId: string;
  gpa: number;
  credits: number;
  semester: number;
  attendance: number; // percentage
  lastUpdated: string;
}

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

async function readDB() {
  const data = await fs.readFile(DB_PATH, 'utf-8');
  return JSON.parse(data) as { users: User[], profiles: StudentProfile[], records: AcademicRecord[] };
}

async function writeDB(data: any) {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
}

// Re-exporting mock data for backwards compatibility while migrating
export const mockUsers: User[] = []; // Will be populated dynamically if needed, but better to use helpers
export const mockProfiles: StudentProfile[] = [];
export const mockRecords: AcademicRecord[] = [];

// Helper to get data
export async function getStudents() {
  const { users, profiles, records } = await readDB();
  return users.filter(u => u.role === 'STUDENT').map(student => {
    const profile = profiles.find(p => p.userId === student.id);
    const record = records.find(r => r.studentId === student.id);
    return { ...student, profile, record };
  });
}

export async function getUserById(id: string) {
  const { users } = await readDB();
  return users.find(u => u.id === id);
}

export async function getProfileByUserId(userId: string) {
  const { profiles } = await readDB();
  return profiles.find(p => p.userId === userId);
}

export async function getUserByEmail(email: string) {
  const { users } = await readDB();
  return users.find(u => u.email === email);
}

// Persistence Helpers
export async function updateStudentProfile(userId: string, data: Partial<StudentProfile>) {
  const db = await readDB();
  const index = db.profiles.findIndex(p => p.userId === userId);
  
  if (index !== -1) {
    db.profiles[index] = { ...db.profiles[index], ...data };
  } else {
    db.profiles.push({
      id: `p${Date.now()}`,
      userId,
      employmentStatus: 'UNEMPLOYED',
      internshipStatus: 'NOT-STARTED',
      ...data
    } as StudentProfile);
  }
  
  await writeDB(db);
}

export async function updateAcademicRecord(studentId: string, data: Partial<AcademicRecord>) {
  const db = await readDB();
  const index = db.records.findIndex(r => r.studentId === studentId);
  
  if (index !== -1) {
    db.records[index] = { ...db.records[index], ...data, lastUpdated: new Date().toISOString().split('T')[0] };
  } else {
    db.records.push({
      id: `r${Date.now()}`,
      studentId,
      facultyId: '2', // Mock faculty ID
      gpa: 0,
      credits: 0,
      semester: 1,
      attendance: 0,
      ...data,
      lastUpdated: new Date().toISOString().split('T')[0]
    } as AcademicRecord);
  }
  
  await writeDB(db);
}
