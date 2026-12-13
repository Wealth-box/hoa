import './globals.css';
import { db } from '@/lib/supabase';
import Link from 'next/link';
import { Playfair_Display, Inter } from 'next/font/google';
const serif = Playfair_Display({ subsets: ['latin'], variable: '--serif' });
const sans = Inter({ subsets: ['latin'], variable: '--sans' });
export async function generateMetadata() {
  const { data } = await db.from('settings').select('*').maybeSingle();
  const title = data?.title || 'History of Anything (HOA)';
  return { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'), title: { default: title, template: '%s | HOA' },
    description: data?.description, openGraph: { siteName: 'History of Anything', type: 'website' } };
}
const org = { '@context': 'https://schema.org', '@type': 'Organization', name: 'History of Anything', url: process.env.NEXT_PUBLIC_SITE_URL };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${serif.variable} ${sans.variable}`}><body>
    <header className="bg-navy text-white"><nav className="wrap flex flex-wrap items-center justify-between gap-3 py-4">
      <Link href="/" className="font-serif text-xl">History of Anything</Link>
      <div className="flex flex-wrap gap-6 text-sm"><Link href="/about">About</Link><Link href="/documentaries">Documentaries</Link><Link href="/contact">Contact</Link><Link href="/stories">Stories</Link><Link href="/african-history">African History</Link><Link href="/discover">Discover</Link><Link href="/resources">Resources</Link></div>
    </nav></header>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
    <main>{children}</main>
    <footer className="bg-navy py-10 text-white"><div className="wrap"><p className="font-serif text-xl">Explore • Learn • Discover</p><p className="mt-2 text-sm text-white/70">© History of Anything</p></div></footer>
  </body></html>);
}
