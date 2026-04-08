import type {Metadata} from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'VibeGames | Play Free Online Games',
  description: 'Discover the best free online games on VibeGames. Play now!',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body suppressHydrationWarning className="font-sans bg-slate-950 bg-gradient-to-b from-slate-950 to-slate-900 min-h-screen text-slate-100">
        {children}
      </body>
    </html>
  );
}
