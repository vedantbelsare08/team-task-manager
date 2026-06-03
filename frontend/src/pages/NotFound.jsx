import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-10 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.12),transparent_20%),linear-gradient(180deg,#f8fafc,#e2e8f0)] dark:bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.08),transparent_20%),linear-gradient(180deg,#020617,#0f172a)] text-slate-900 dark:text-slate-100">
      <div className="w-full max-w-xl rounded-[32px] border border-slate-200 bg-white/95 p-10 text-center shadow-2xl backdrop-blur-xl dark:border-slate-700 dark:bg-slate-950/90">
        <p className="text-sm uppercase tracking-[0.36em] text-sky-600 font-semibold">Page not found</p>
        <h1 className="mt-6 text-5xl font-extrabold">404</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">We couldn't find the page you were looking for.</p>
        <button
          onClick={() => navigate("/login")}
          className="mt-8 inline-flex rounded-2xl bg-sky-600 px-6 py-3 text-white font-semibold shadow-lg shadow-sky-500/20 transition hover:bg-sky-700"
        >
          Return to login
        </button>
      </div>
    </div>
  );
}

export default NotFound;
