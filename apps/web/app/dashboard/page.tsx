import Link from 'next/link';

const statCards = [
  { title: 'Net worth', value: '₹18.4L', helper: '+8.2% this month' },
  { title: 'Today', value: '₹12,480', helper: 'Gains vs yesterday' },
  { title: 'Goals', value: '6 active', helper: '2 on track' },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.25),_transparent_35%),linear-gradient(135deg,_#07111f_0%,_#111827_100%)] px-6 py-10 text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl backdrop-blur">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-300">Dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold">Welcome back, Aarav.</h1>
            <p className="mt-2 text-sm text-slate-400">
              Your financial plan is organized and ready for the next milestone.
            </p>
          </div>
          <Link
            href="/"
            className="rounded-2xl border border-emerald-400/30 px-4 py-2 text-sm text-emerald-200 transition hover:bg-emerald-500/10"
          >
            Back to home
          </Link>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          {statCards.map((card) => (
            <article
              key={card.title}
              className="rounded-3xl border border-white/10 bg-slate-900/70 p-5 shadow-lg backdrop-blur"
            >
              <p className="text-sm text-slate-400">{card.title}</p>
              <p className="mt-3 text-2xl font-semibold">{card.value}</p>
              <p className="mt-2 text-sm text-emerald-300">{card.helper}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl backdrop-blur">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Recent activity</h2>
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">
                Live
              </span>
            </div>
            <div className="mt-6 space-y-4 text-sm text-slate-300">
              {[
                'Mutual fund rebalance completed',
                'Emergency fund contribution posted',
                'Goal milestone achieved',
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                  {item}
                </div>
              ))}
            </div>
          </article>

          <aside className="space-y-4">
            <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl backdrop-blur">
              <h3 className="text-lg font-semibold">Quick actions</h3>
              <div className="mt-4 space-y-3 text-sm text-slate-300">
                <button className="w-full rounded-2xl bg-emerald-500/90 px-4 py-3 text-left font-semibold text-slate-950 transition hover:bg-emerald-400">
                  Add investment
                </button>
                <button className="w-full rounded-2xl border border-white/10 px-4 py-3 text-left transition hover:bg-slate-800/80">
                  Review goals
                </button>
              </div>
            </article>
            <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl backdrop-blur">
              <h3 className="text-lg font-semibold">Market snapshot</h3>
              <p className="mt-3 text-sm text-slate-400">
                Domestic equity sentiment remains constructive with selective opportunities across
                large-cap and debt allocations.
              </p>
            </article>
          </aside>
        </section>
      </div>
    </main>
  );
}
