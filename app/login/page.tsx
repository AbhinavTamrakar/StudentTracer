
import { login } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
  async function handleLogin(formData: FormData) {
    'use server';
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const user = await login(email, password);
    
    if (user) {
      if (user.role === 'ADMIN') redirect('/dashboard/admin');
      if (user.role === 'FACULTY') redirect('/dashboard/faculty');
      if (user.role === 'STUDENT') redirect('/dashboard/student');
    } else {
      redirect('/login?error=Invalid credentials');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="premium-card p-8 space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold tracking-tight premium-gradient bg-clip-text text-transparent">
              Student Tracer
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
              Sign in to your account
            </p>
          </div>

          <form action={handleLogin} className="space-y-6">
            {searchParams?.error && (
              <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm font-medium border border-red-100 animate-shake">
                ⚠️ {searchParams.error}
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  placeholder="name@university.edu"
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  required
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Password</label>
                  <a href="#" className="text-xs text-primary font-medium hover:underline">Forgot password?</a>
                </div>
                <input 
                  type="password" 
                  name="password" 
                  placeholder="••••••••"
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full p-4 rounded-xl premium-gradient text-white font-bold shadow-lg shadow-indigo-200/50 hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all"
            >
              Sign In
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
            <p className="text-xs text-slate-400 text-center uppercase tracking-widest font-bold mb-4">Sample Credentials</p>
            <div className="grid grid-cols-1 gap-2">
              <div className="text-[10px] p-2 rounded bg-slate-50 dark:bg-slate-900 text-slate-500 border border-slate-100 dark:border-slate-800">
                <span className="font-bold text-indigo-500">ADMIN:</span> admin@tracer.com / password123
              </div>
              <div className="text-[10px] p-2 rounded bg-slate-50 dark:bg-slate-900 text-slate-500 border border-slate-100 dark:border-slate-800">
                <span className="font-bold text-emerald-500">FACULTY:</span> faculty@tracer.com / password123
              </div>
              <div className="text-[10px] p-2 rounded bg-slate-50 dark:bg-slate-900 text-slate-500 border border-slate-100 dark:border-slate-800">
                <span className="font-bold text-amber-500">STUDENTS:</span> student@tracer.com OR student3@tracer.com / password123
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
