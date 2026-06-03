import { useState } from "react";
import axios from "axios";

function Signup({ onBack }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const apiUrl = import.meta.env.VITE_API_URL || "http://127.0.0.1:8001";

  const handleSignup = async () => {
    setError("");
    setSuccess("");

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please complete all fields before signing up.");
      return;
    }

    try {
      setLoading(true);
      await axios.post(`${apiUrl}/auth/signup`, {
        name: name.trim(),
        email: email.trim(),
        password,
        role,
      });

      setSuccess("Signup successful. You can now log in.");
      setName("");
      setEmail("");
      setPassword("");
      setRole("user");
    } catch (error) {
      setError("Signup failed. Please check your details and try again.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.15),transparent_20%),linear-gradient(180deg,#f8fafc,#e2e8f0)] dark:bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.08),transparent_20%),linear-gradient(180deg,#020617,#0f172a)]">
      <div className="w-full max-w-md card bg-white/95 backdrop-blur-xl border border-slate-200 shadow-2xl rounded-[32px] p-8 fade-in-up dark:border-slate-700 dark:bg-slate-950/90 dark:text-slate-100">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.36em] text-sky-600 font-semibold">New account</p>
          <h1 className="mt-4 text-4xl font-extrabold text-slate-900 dark:text-slate-100">Create your account</h1>
          <p className="text-slate-500 mt-3 dark:text-slate-400">Sign up as Admin or User and start managing tasks.</p>
        </div>

        {success && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 mb-4 dark:bg-emerald-900/20 dark:border-emerald-800 dark:text-emerald-200">
            {success}
          </div>
        )}

        {error && (
          <div className="rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 mb-4 dark:bg-rose-900/20 dark:border-rose-800 dark:text-rose-200">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Full name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>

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
              placeholder="Create a password"
              className="mt-2 w-full rounded-2xl border border-slate-300 px-4 py-3 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Role
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="user">User</option>
              <option value="Admin">Admin</option>
            </select>
          </label>
        </div>

        <button
          onClick={handleSignup}
          disabled={loading}
          className="mt-6 w-full rounded-2xl bg-sky-600 px-4 py-3 text-white text-base font-semibold shadow-lg shadow-sky-500/20 transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Signup"}
        </button>

        <button
          onClick={onBack}
          className="mt-4 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-700 text-base font-medium transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/90 dark:text-slate-100"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default Signup;
