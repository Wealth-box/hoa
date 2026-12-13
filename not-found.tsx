import Link from 'next/link';
export default function NotFound() { return <div className="wrap py-24"><h1 className="text-4xl">Page not found</h1><Link href="/stories" className="btn mt-6">Explore Stories</Link></div>; }
