import Link from 'next/link';
import { day, minutes } from '@/lib/supabase';
export default function Card({ a }: { a: any }) {
  return (<article className="border-t-2 border-gold pt-4">
    {a.image_url && <img src={a.image_url} alt={a.image_alt || ''} loading="lazy" className="mb-4 aspect-[3/2] w-full object-cover" />}
    <h3 className="text-2xl"><Link href={`/stories/${a.slug}`}>{a.title}</Link></h3>
    <p className="mt-2">{a.excerpt}</p>
    <p className="mt-3 text-sm text-charcoal/70">{a.categories?.name}, {day(a.published_at)}, {minutes(a.body)} min read</p>
    <Link href={`/stories/${a.slug}`} className="mt-2 inline-block font-semibold text-royal underline decoration-gold">Read more</Link>
  </article>);
}
