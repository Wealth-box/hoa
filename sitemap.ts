import { db } from '@/lib/supabase';
export const dynamic = 'force-dynamic';
export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const { data } = await db.from('articles').select('slug').eq('status', 'published');
  return ['', '/stories', '/documentaries', '/about', '/african-history', '/discover', '/resources', '/contact', ...(data || []).map(a => `/stories/${a.slug}`)].map(p => ({ url: base + p }));
}
