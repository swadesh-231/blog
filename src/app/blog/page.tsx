import Link from 'next/link';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { desc } from 'drizzle-orm';
import { db } from '@/db';
import { postsTable } from '@/db/schema';
import { auth } from '@/lib/auth';
import { createPost, updatePost, deletePost } from '@/actions/actions';
import { SubmitButton } from '@/components/submit-button';
import { UserMenu } from '@/components/user-menu';

export const dynamic = 'force-dynamic';

function initials(name: string) {
  return (
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join('') || '?'
  );
}

function relTime(d: Date) {
  const diff = Date.now() - new Date(d).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const days = Math.floor(h / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(d).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const BlogPage = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) redirect('/login');

  const user = session.user;
  const posts = await db
    .select()
    .from(postsTable)
    .orderBy(desc(postsTable.createdAt));

  return (
    <div className="min-h-screen bg-[#efeee7] text-[#0f0f0f]">
      {/* Sticky header */}
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[#efeee7]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3">
          <Link href="/" className="flex items-center gap-2 text-lg font-black tracking-tight">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-[#0f0f0f] text-[#c5f82a]">
              ◆
            </span>
            Devlog
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full bg-[#c5f82a] px-3 py-1 text-xs font-bold sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0f0f0f]" />
              {posts.length} {posts.length === 1 ? 'post' : 'posts'}
            </span>
            <UserMenu name={user.name} email={user.email} />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 pb-24">
        {/* Hero */}
        <header className="pt-14 sm:pt-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-neutral-500">
            Welcome back, {user.name.split(' ')[0]}
          </p>
          <h1 className="mt-3 text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl">
            Write. Publish.
            <br />
            <span className="mt-2 inline-block -rotate-1 bg-[#c5f82a] px-2 leading-tight">
              Repeat.
            </span>
          </h1>
        </header>

        {/* Composer */}
        <section className="mt-12">
          <form
            action={createPost}
            className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm"
          >
            <div className="p-5 sm:p-6">
              <input
                name="title"
                required
                maxLength={255}
                placeholder="Give your post a title…"
                className="w-full border-none bg-transparent text-2xl font-bold tracking-tight placeholder:text-neutral-300 focus:outline-none"
              />
              <textarea
                name="content"
                required
                rows={4}
                placeholder="What's on your mind?"
                className="mt-3 w-full resize-none border-none bg-transparent text-[15px] leading-relaxed text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/5 bg-[#faf9f5] px-5 py-3 sm:px-6">
              <span className="flex items-center gap-2 text-xs font-semibold text-neutral-500">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#0f0f0f] text-[10px] text-[#c5f82a]">
                  {initials(user.name)}
                </span>
                Posting as {user.name}
              </span>
              <SubmitButton
                pendingText="Publishing…"
                className="rounded-full bg-[#0f0f0f] px-6 py-2.5 text-sm font-bold text-[#c5f82a] transition hover:opacity-90 disabled:opacity-50"
              >
                Publish post →
              </SubmitButton>
            </div>
          </form>
        </section>

        {/* Feed */}
        <section className="mt-14">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
            Latest posts
          </h2>

          {posts.length === 0 ? (
            <div className="mt-6 rounded-3xl border border-dashed border-black/15 bg-white/50 p-12 text-center">
              <p className="text-4xl">✍️</p>
              <p className="mt-3 font-bold">No posts yet</p>
              <p className="text-sm text-neutral-500">
                Write your first one above — it takes a second.
              </p>
            </div>
          ) : (
            <ul className="mt-6 space-y-5">
              {posts.map((post) => (
                <li
                  key={post.id}
                  className="group rounded-3xl border border-black/10 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#c5f82a] text-xs font-black text-[#0f0f0f]">
                      {initials(post.author)}
                    </span>
                    <div className="text-sm leading-tight">
                      <p className="font-bold">{post.author}</p>
                      <time className="text-xs text-neutral-400">
                        {relTime(post.createdAt)}
                      </time>
                    </div>
                  </div>

                  <h3 className="mt-4 text-2xl font-black tracking-tight">
                    {post.title}
                  </h3>
                  <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed text-neutral-700">
                    {post.content}
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-black/5 pt-4">
                    <details className="group/edit">
                      <summary className="inline-flex cursor-pointer list-none items-center rounded-full border border-black/15 px-4 py-1.5 text-sm font-semibold transition hover:bg-[#f6f5ef]">
                        Edit
                      </summary>
                      <form
                        action={updatePost}
                        className="mt-4 space-y-3 rounded-2xl bg-[#f6f5ef] p-4"
                      >
                        <input type="hidden" name="id" value={post.id} />
                        <input
                          name="title"
                          required
                          maxLength={255}
                          defaultValue={post.title}
                          className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm font-semibold focus:border-black/30 focus:outline-none"
                        />
                        <textarea
                          name="content"
                          required
                          rows={4}
                          defaultValue={post.content}
                          className="w-full resize-none rounded-lg border border-black/10 bg-white px-3 py-2 text-sm focus:border-black/30 focus:outline-none"
                        />
                        <SubmitButton
                          pendingText="Saving…"
                          className="rounded-full bg-[#0f0f0f] px-5 py-2 text-sm font-bold text-[#c5f82a] transition hover:opacity-90 disabled:opacity-50"
                        >
                          Save changes
                        </SubmitButton>
                      </form>
                    </details>

                    <form action={deletePost}>
                      <input type="hidden" name="id" value={post.id} />
                      <SubmitButton
                        pendingText="Deleting…"
                        className="rounded-full border border-transparent px-4 py-1.5 text-sm font-semibold text-red-500 transition hover:border-red-200 hover:bg-red-50 disabled:opacity-50"
                      >
                        Delete
                      </SubmitButton>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};

export default BlogPage;
