export default function Entry({ e }: { e: any }) {
  const date = e.year ? [e.day, e.month && new Date(2000, e.month - 1).toLocaleString('en-GB', { month: 'long' }), e.year].filter(Boolean).join(' ') : '';
  return (<div className="py-4">{date && <p className="font-serif text-2xl text-royal">{date}</p>}
    {e.kind === 'quote' ? <><blockquote className="font-serif text-2xl">“{e.body}”</blockquote><p className="mt-2">{e.title}</p></> : <><h3 className="text-xl">{e.title}</h3><p className="mt-1">{e.body}</p></>}
    <a href={e.source} target="_blank" rel="noopener" className="text-sm underline decoration-gold">{e.kind === 'resource' ? 'Open resource' : 'Source'}</a></div>);
}
