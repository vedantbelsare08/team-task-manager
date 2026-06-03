import { useState } from "react";
import axios from "axios";

function Login({ onSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const apiUrl = import.meta.env.VITE_API_URL || "http://127.0.0.1:8001";

  const handleLogin = async () => {
    setError("");
    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(`${apiUrl}/auth/login`, {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);
      window.location.href = "/dashboard";
    } catch (error) {
      setError("Login failed. Please check your email and password.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.12),transparent_20%),linear-gradient(180deg,#f8fafc,#e2e8f0)] dark:bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.08),transparent_20%),linear-gradient(180deg,#020617,#0f172a)]">
      <div className="w-full max-w-md card bg-white/95 backdrop-blur-xl border border-slate-200 shadow-2xl rounded-[32px] p-8 fade-in-up dark:border-slate-700 dark:bg-slate-950/90 dark:text-slate-100">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.36em] text-sky-600 font-semibold">Team Task Manager</p>
          <h1 className="mt-4 text-4xl font-extrabold text-slate-900 dark:text-slate-100">Welcome back</h1>
          <p className="text-slate-500 mt-3 dark:text-slate-400">Login to manage your projects, tasks, and team workflow.</p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600 shadow-sm dark:bg-slate-900/80 dark:text-slate-300">
            <span className="h-2 w-2 rounded-full bg-sky-500" />
            Secure team access with role-aware login.
          </div>
        </div>

        {error && (
          <div className="rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 mb-6 dark:bg-rose-900/20 dark:border-rose-800 dark:text-rose-200">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="mt-6 w-full rounded-2xl bg-sky-600 px-4 py-3 text-white text-base font-semibold shadow-lg shadow-sky-500/20 transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Login"}
        </button>

        <button
          onClick={onSignup}
          className="mt-4 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-700 text-base font-medium transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/90 dark:text-slate-100"
        >
          Create an account
        </button>
      </div>
    </div>
  );
}

export default Login;
