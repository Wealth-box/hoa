export default function Video({ v }: { v: any }) {
  return (<article><iframe className="aspect-video w-full" src={`https://www.youtube-nocookie.com/embed/${v.youtube_id}`} title={v.title} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
    <h3 className="mt-3 text-xl !text-inherit">{v.title}</h3><p className="mt-1 text-sm opacity-80">{v.category}</p><p className="mt-2">{v.description}</p>
    <a className="mt-2 inline-block underline decoration-gold" href={`https://www.youtube.com/watch?v=${v.youtube_id}`} target="_blank" rel="noopener">Watch on YouTube</a></article>);
}
