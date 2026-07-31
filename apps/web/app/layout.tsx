import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'FinAdvisor',
  description: 'Your financial life, organized.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
