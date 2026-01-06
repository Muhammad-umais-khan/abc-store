import { supabase } from "../../utils/supabase";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default async function LoginPage() {
    async function SignUp(formData) {
        'use server';
    
    const email = formData.get('email');
    const password = formData.get('password');

    const { error } = await supabase.auth.signUp({
  email: email,
  password: password,
});

    if (error) {
      console.error(error.message);
      return; 
    }

    revalidatePath('/', 'layout');
    redirect('/');
    }
  async function Login(formData) {
    'use server';
    
    const email = formData.get('email');
    const password = formData.get('password');

    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      console.error(error.message);
      return; 
    }

    revalidatePath('/', 'layout');
    redirect('/');
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0f172a] p-6 font-sans">
      <div className="w-full max-w-md rounded-2xl bg-[#1e293b] p-10 shadow-2xl border border-slate-700/50">
        
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            LOG IN
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Enter your details to access your account
          </p>
        </header>
        
        <form action={Login} className="flex flex-col gap-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Email Address
            </label>
            <input 
              type="email" 
              placeholder="name@example.com"
              className="w-full rounded-lg bg-[#0f172a] border border-slate-600 p-3 text-white placeholder-slate-500 transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              name="email"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Password
            </label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full rounded-lg bg-[#0f172a] border border-slate-600 p-3 text-white placeholder-slate-500 transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              name="password"
              required
            />
          </div>

          <button 
            type="submit" 
            className="mt-2 w-full rounded-lg bg-blue-600 p-3 font-bold text-white shadow-lg shadow-blue-900/20 transition-all hover:bg-blue-500 active:scale-[0.98]"
          >
            Log In
          </button>
          
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-700"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#1e293b] px-3 text-slate-500">Or continue with</span>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full rounded-lg border border-slate-600 p-3 font-semibold text-slate-300 transition-all hover:bg-slate-800 hover:text-white"
formAction={SignUp}
          >
            Create New Account
          </button>
        </form>

        <footer className="mt-8 text-center text-xs text-slate-500">
          By signing in, you agree to our Terms of Service.
        </footer>
      </div>
    </div>
  );
}