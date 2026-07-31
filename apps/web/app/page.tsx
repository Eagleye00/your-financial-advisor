import { Button } from '@financial-advisor/ui';
export default function Home() {
  return (
    <main className="mx-auto max-w-5xl p-10">
      <p className="text-sm font-semibold text-emerald-700">FINADVISOR</p>
      <h1 className="mt-3 text-4xl font-bold">Invest with clarity.</h1>
      <p className="mt-4 max-w-xl text-slate-600">
        A secure foundation for Indian investors: goals, portfolios, mutual funds and actionable
        advice.
      </p>
      <Button className="mt-7">Start investing</Button>
    </main>
  );
}
