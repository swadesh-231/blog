'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { eq } from 'drizzle-orm';
import { db } from '@/db';
import { postsTable } from '@/db/schema';
import { auth } from '@/lib/auth';

async function requireUser() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) throw new Error('Unauthorized');
  return session.user;
}

export async function createPost(formData: FormData) {
  const user = await requireUser();
  const title = String(formData.get('title') ?? '').trim();
  const content = String(formData.get('content') ?? '').trim();

  if (!title || !content) return;

  await db.insert(postsTable).values({
    title,
    content,
    author: user.name || user.email || 'Anonymous',
  });
  revalidatePath('/blog');
}

export async function updatePost(formData: FormData) {
  await requireUser();
  const id = Number(formData.get('id'));
  const title = String(formData.get('title') ?? '').trim();
  const content = String(formData.get('content') ?? '').trim();

  if (!Number.isFinite(id) || !title || !content) return;

  await db
    .update(postsTable)
    .set({ title, content })
    .where(eq(postsTable.id, id));
  revalidatePath('/blog');
}

export async function deletePost(formData: FormData) {
  await requireUser();
  const id = Number(formData.get('id'));
  if (!Number.isFinite(id)) return;

  await db.delete(postsTable).where(eq(postsTable.id, id));
  revalidatePath('/blog');
}
