import './globals.css';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FinAdvisor',
  description: 'A premium wealth platform for modern Indian investors.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <div className="mx-auto min-h-screen max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between rounded-full border border-emerald-400/20 bg-slate-900/70 px-4 py-3 shadow-[0_0_40px_rgba(16,185,129,0.12)] backdrop-blur">
            <Link href="/" className="text-lg font-semibold tracking-[0.35em] text-emerald-300">
              FINADVISOR
            </Link>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <Link
                href="/login"
                className="rounded-full px-3 py-2 transition hover:bg-slate-800 hover:text-white"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-emerald-500 px-3 py-2 font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Join now
              </Link>
            </div>
          </nav>
          {children}
        </div>
      </body>
    </html>
  );
}
