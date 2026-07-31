export default function VerifyEmailPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.18),_transparent_45%),linear-gradient(135deg,_#07111f_0%,_#111827_100%)] px-6 py-12 text-slate-100">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/80 p-8 text-center shadow-2xl backdrop-blur">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
          FinAdvisor
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Verify your email</h1>
        <p className="mt-3 text-sm text-slate-400">
          A secure verification experience will be added in a future enhancement.
        </p>
      </div>
    </main>
  );
}
