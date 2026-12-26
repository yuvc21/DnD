import type { Metadata } from 'next';
import { Anton } from 'next/font/google';
import './globals.css';

// one Impact-style font for the whole site
const anton = Anton({ weight: '400', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Dunk N Drive',
  description: 'Basketball season management platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${anton.className} bg-navy-dark text-white min-h-screen antialiased tracking-wide [font-synthesis:none]`}>
        {children}
      </body>
    </html>
  );
}
