// app/layout.tsx
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: 'Your Name — Fullstack & Solana Dev',
  description: 'Fullstack developer and Solana smart contract engineer. Building on the decentralized web.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="font-sans antialiased bg-[#0a0a0f]">
        <Nav />
        {children}
        <footer className="border-t border-zinc-800/50 py-8 mt-24">
          <div className="max-w-6xl mx-auto px-6 flex items-center justify-between text-sm text-zinc-600">
            <span>© {new Date().getFullYear()} Your Name</span>
            <span className="font-mono text-xs">Built with Next.js + WordPress</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
