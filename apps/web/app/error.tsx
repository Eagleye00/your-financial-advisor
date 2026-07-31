'use client';

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-[70vh] items-center justify-center text-slate-100">
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 px-8 py-10 text-center shadow-xl backdrop-blur">
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">FinAdvisor</p>
        <h1 className="mt-3 text-3xl font-semibold">Something went wrong</h1>
        <button
          onClick={() => reset()}
          className="mt-5 rounded-full bg-emerald-500 px-4 py-2 font-semibold text-slate-950"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
