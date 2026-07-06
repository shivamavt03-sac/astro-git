'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = () => {
    if (!form.name || !form.email || !form.message) return;
    // TODO: POST to /api/contact once the API route + SMTP are configured (see README, Phase 2)
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-xl px-6 py-14">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Contact</h1>
      <p className="mt-3 text-midnight/70 dark:text-moonlight/70">
        Questions, corrections, or partnership ideas — we read everything.
      </p>

      {sent ? (
        <div className="glass mt-8 rounded-2xl p-8 text-center" role="status">
          <p className="font-display text-xl font-semibold">Message received ✨</p>
          <p className="mt-2 text-sm text-midnight/70 dark:text-moonlight/60">We&apos;ll get back to you soon.</p>
        </div>
      ) : (
        <div className="glass mt-8 space-y-4 rounded-2xl p-6">
          <div>
            <label htmlFor="c-name" className="block text-sm font-medium">Name</label>
            <input id="c-name" className="input-cosmic mt-1" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label htmlFor="c-email" className="block text-sm font-medium">Email</label>
            <input id="c-email" type="email" className="input-cosmic mt-1" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label htmlFor="c-message" className="block text-sm font-medium">Message</label>
            <textarea id="c-message" rows={5} className="input-cosmic mt-1" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          </div>
          <button onClick={submit} className="btn-primary w-full">Send message</button>
        </div>
      )}
    </div>
  );
}
