import Link from 'next/link';

const features = [
  'Goal-based investing tailored to your life stages',
  'Secure portfolio views with insight-rich dashboards',
  'Actionable recommendations for mutual funds and SIPs',
];

const categories = ['Equity', 'Hybrid', 'Debt', 'Retirement'];
const highlights = [
  { title: 'Smart planning', text: 'A calm, disciplined approach to wealth building.' },
  { title: 'Human-centered guidance', text: 'Clear insights that feel personal and practical.' },
  { title: 'Secure by design', text: 'Built with trust, transparency, and strong protection.' },
];

export default function Home() {
  return (
    <main className="pb-10 text-slate-100">
      <section className="relative mt-6 overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.28),_transparent_38%),linear-gradient(135deg,_#07111f_0%,_#111827_100%)] p-8 shadow-[0_30px_80px_rgba(2,8,23,0.45)] sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:p-14">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.06),transparent_50%,rgba(16,185,129,0.08))]" />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
              Wealth, simplified
            </div>
            <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-6xl">
              Build a smarter future with clarity.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">
              FinAdvisor brings elegant planning, purposeful investing, and calm guidance together
              for modern Indian households.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/register"
                className="rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Start investing
              </Link>
              <Link
                href="/login"
                className="rounded-full border border-white/15 px-6 py-3 font-semibold text-slate-100 transition hover:bg-slate-800/80"
              >
                Explore dashboard
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl backdrop-blur">
            <div className="rounded-[1.5rem] border border-emerald-400/20 bg-emerald-500/10 p-5">
              <p className="text-sm text-emerald-200">Portfolio pulse</p>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <p className="text-4xl font-semibold">₹18.4L</p>
                  <p className="mt-2 text-sm text-slate-400">Projected wealth across goals</p>
                </div>
                <div className="rounded-2xl bg-slate-950/60 px-3 py-2 text-sm text-emerald-300">
                  +12.4%
                </div>
              </div>
            </div>
            <div className="mt-6 grid gap-3">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-300"
                >
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {highlights.map((item) => (
          <article
            key={item.title}
            className="rounded-[1.5rem] border border-white/10 bg-slate-900/60 p-6 shadow-lg shadow-black/20 backdrop-blur"
          >
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="mt-3 text-sm text-slate-400">{item.text}</p>
          </article>
        ))}
      </section>

      <section className="mt-8 rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-xl shadow-black/20 backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold">Investment categories</h2>
          <span className="text-sm text-slate-400">Curated for different risk appetites</span>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          {categories.map((category) => (
            <div
              key={category}
              className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm font-medium text-slate-300"
            >
              {category}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
