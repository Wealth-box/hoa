import Card from '@/components/Card';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db, day, minutes } from '@/lib/supabase';
type P = { params: Promise<{ slug: string }> };
const get = async (slug: string) => (await db.from('articles').select('*,categories(name,slug)').eq('slug', slug).eq('status', 'published').maybeSingle()).data as any;
export async function generateMetadata({ params }: P) {
  const a = await get((await params).slug);
  return a ? { title: a.seo_title || a.title, description: a.seo_description || a.excerpt, alternates: { canonical: `/stories/${a.slug}` }, openGraph: { title: a.title, description: a.excerpt, images: a.image_url ? [a.image_url] : [] } } : {};
}
export default async function Article({ params }: P) {
  const a = await get((await params).slug);
  if (!a) notFound();
  const [{ data: related }, { data: author }] = await Promise.all([
    db.from('articles').select('*,categories(name)').eq('category_id', a.category_id).eq('status', 'published').neq('id', a.id).limit(3),
    db.from('authors').select('bio').eq('name', a.author_name).maybeSingle(),
  ]);
  const url = encodeURIComponent(`${process.env.NEXT_PUBLIC_SITE_URL || ''}/stories/${a.slug}`);
  const blocks: string[] = a.body.split(/\n\s*\n/);
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, datePublished: a.published_at, author: { '@type': 'Organization', name: a.author_name } };
  return (<article className="wrap max-w-3xl py-12">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
    <nav aria-label="Breadcrumb" className="text-sm"><Link href="/">Home</Link> / <Link href={`/stories?category=${a.categories?.slug}`}>{a.categories?.name}</Link></nav>
    <h1 className="my-4 text-4xl md:text-5xl">{a.title}</h1>
    <p className="text-sm">By {a.author_name}, {day(a.published_at)}, {minutes(a.body)} min read</p>
    {a.image_url && <img src={a.image_url} alt={a.image_alt || ''} className="my-8 w-full" />}
    <ul className="my-8 border-l-2 border-gold pl-4">{blocks.map((b, i) => b.startsWith('## ') && <li key={i}><a href={`#s${i}`}>{b.slice(3)}</a></li>)}</ul>
    {blocks.map((b, i) => b.startsWith('## ') ? <h2 key={i} id={`s${i}`} className="mb-3 mt-8 text-2xl">{b.slice(3)}</h2> : <p key={i} className="mb-5 text-lg leading-8">{b}</p>)}
    <h2 className="mt-10 text-2xl">References</h2>
    <ul className="mt-3 break-all">{a.sources.split('\n').filter(Boolean).map((s: string) => <li key={s}>{/^https?:\/\//.test(s) ? <a className="underline" href={s}>{s}</a> : s}</li>)}</ul>
    <a className="btn mt-8" href={`https://wa.me/?text=${encodeURIComponent(`${a.title} ${process.env.NEXT_PUBLIC_SITE_URL || ''}/stories/${a.slug}`)}`}>Share on WhatsApp</a>
    <p className="mt-3 flex gap-4"><a className="underline" href={`https://www.facebook.com/sharer/sharer.php?u=${url}`}>Facebook</a><a className="underline" href={`https://twitter.com/intent/tweet?url=${url}`}>X</a><a className="underline" href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`}>LinkedIn</a></p>
    {author?.bio && <p className="mt-8">About {a.author_name}: {author.bio}</p>}
    {!!related?.length && <section className="mt-12"><h2 className="mb-5 text-2xl">Related stories</h2><div className="space-y-8">{related.map(r => <Card key={r.id} a={r} />)}</div></section>}
  </article>);
}
