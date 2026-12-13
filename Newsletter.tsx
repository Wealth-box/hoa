'use client';
import { useState } from 'react';
import { db } from '@/lib/supabase';
export default function Newsletter() {
  const [msg, setMsg] = useState('');
  async function join(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget;
    if (form.querySelector<HTMLInputElement>('[data-trap]')?.value) return;
    const { error } = await db.from('subscribers').insert({ email: String(new FormData(form).get('email')).trim().toLowerCase() });
    if (!error || error.code === '23505') { form.reset(); setMsg('You are subscribed.'); }
    else setMsg('We could not subscribe you. Check the address and try again.');
  }
  return (<section className="bg-royal py-16 text-white"><div className="wrap max-w-2xl">
    <h2 className="text-3xl !text-white">Stay Curious. Keep Discovering.</h2>
    <p className="my-4">Get fascinating historical stories, remarkable discoveries and exclusive educational content delivered to your inbox.</p>
    <form onSubmit={join} className="flex flex-wrap gap-3"><input data-trap tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" /><input name="email" type="email" required aria-label="Email address" placeholder="Your email" className="field flex-1" /><button className="btn">Subscribe</button></form>
    <p role="status" className="mt-3">{msg}</p>
  </div></section>);
}
