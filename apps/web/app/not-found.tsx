export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center text-slate-100">
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 px-8 py-10 text-center shadow-xl backdrop-blur">
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">FinAdvisor</p>
        <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
        <p className="mt-3 text-sm text-slate-400">The requested route has not been built yet.</p>
      </div>
    </main>
  );
}
