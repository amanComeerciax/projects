import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { PERSONAL_INFO } from '@/data/portfolioData';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${PERSONAL_INFO.name} | ${PERSONAL_INFO.title}`,
  description: PERSONAL_INFO.tagline,
  keywords: [
    'Creative Developer',
    '3D Web Architect',
    'Three.js Developer',
    'Next.js 14 Portfolio',
    'React Three Fiber',
    'WebGL Portfolio',
    'TypeScript Engineer'
  ],
  authors: [{ name: PERSONAL_INFO.name }],
  openGraph: {
    title: `${PERSONAL_INFO.name} | 3D Creative Developer`,
    description: PERSONAL_INFO.tagline,
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-slate-950 text-gray-100 font-sans antialiased selection:bg-purple-500 selection:text-white relative noise-overlay">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
