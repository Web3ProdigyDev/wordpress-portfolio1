// app/blog/[slug]/page.tsx
// Dynamic route — Next.js generates a page for every WP post slug

import { getPostBySlug, getAllPosts } from '@/lib/wordpress';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export const revalidate = 3600;

// Tell Next.js which slugs to pre-render at build time (SSG)
export async function generateStaticParams() {
  try {
    const posts = await getAllPosts();
    return posts.map((post) => ({ slug: post.slug }));
  } catch {
    return [];
  }
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  let post = null;
  try {
    post = await getPostBySlug(params.slug);
  } catch {
    // Mock single post for dev
    post = {
      id: '1',
      title: 'How I Built a Token Launchpad on Solana',
      slug: params.slug,
      date: '2024-03-15',
      excerpt: '',
      content: '<p>This is where your WordPress content will render. Write your post in the WP editor — it comes through as HTML and renders here.</p><h2>How it works</h2><p>Next.js fetches this content from WPGraphQL at build time. When you publish a new post in WordPress, a webhook can trigger a revalidation so the site updates instantly.</p>',
      categories: { nodes: [{ name: 'Solana', slug: 'solana' }] },
    };
  }

  if (!post) notFound();

  const date = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="max-w-3xl mx-auto px-6 py-24">
        {/* Back */}
        <Link href="/blog" className="text-sm text-zinc-500 hover:text-white transition-colors mb-8 inline-block">
          ← Back to blog
        </Link>

        {/* Meta */}
        <div className="flex gap-2 mb-4">
          {post.categories?.nodes?.map((cat) => (
            <span key={cat.slug} className="text-xs font-mono text-[#14F195] bg-[#14F195]/10 px-2 py-1 rounded">
              {cat.name}
            </span>
          ))}
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{post.title}</h1>
        <time className="text-sm text-zinc-500 font-mono">{date}</time>

        {/* Post content — WordPress sends rendered HTML */}
        {/* wp-content class applies WP typography styles from globals.css */}
        <div
          className="mt-12 wp-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </div>
    </main>
  );
}
