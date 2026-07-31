'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.18),_transparent_45%),linear-gradient(135deg,_#07111f_0%,_#111827_100%)] px-6 py-12 text-slate-100">
      <div className="w-full max-w-md rounded-[2rem] border border-emerald-400/20 bg-slate-900/80 p-8 shadow-[0_30px_80px_rgba(2,8,23,0.45)] backdrop-blur">
        <div className="mb-8">
          <div className="inline-flex rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
            FinAdvisor
          </div>
          <h1 className="mt-3 text-3xl font-semibold">Create your account</h1>
          <p className="mt-2 text-sm text-slate-400">
            Start your personalized wealth journey in minutes.
          </p>
        </div>

        <form className="space-y-4">
          <label className="block text-sm">
            <span className="mb-2 block text-slate-300">Full name</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400 focus:bg-slate-950"
              placeholder="Aarav Singh"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-2 block text-slate-300">Email</span>
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400 focus:bg-slate-950"
              placeholder="you@example.com"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-2 block text-slate-300">Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-emerald-400 focus:bg-slate-950"
              placeholder="••••••••"
            />
          </label>
          <button className="w-full rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400">
            Create account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-emerald-300 hover:text-emerald-200">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
