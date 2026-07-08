'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { SETTING_DEFAULTS } from '@/lib/settings';

async function requireSession() {
  const ok = await verifySessionToken(cookies().get(SESSION_COOKIE)?.value);
  if (!ok) redirect('/admin/login');
}

export async function saveSettings(formData: FormData) {
  await requireSession();
  const keys = Object.keys(SETTING_DEFAULTS) as (keyof typeof SETTING_DEFAULTS)[];
  for (const key of keys) {
    const raw = formData.get(key);
    const value = key === 'announceOn' ? (raw === 'on' ? '1' : '0') : String(raw ?? '').trim();
    await db().siteSetting.upsert({ where: { key }, update: { value }, create: { key, value } });
  }
  revalidatePath('/');
}
