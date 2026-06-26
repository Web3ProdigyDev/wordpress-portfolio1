// app/blog/page.tsx — Blog index, fetched from WordPress
import { getAllPosts, getMockPosts } from '@/lib/wordpress';
import BlogCard from '@/components/BlogCard';

export const revalidate = 3600;

export default async function BlogPage() {
  let posts = [];
  try {
    posts = await getAllPosts();
  } catch {
    posts = getMockPosts() as any;
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="mb-16">
          <span className="text-[#14F195] text-sm font-mono tracking-widest uppercase">Writing</span>
          <h1 className="text-5xl font-bold mt-2">Blog</h1>
          <p className="text-zinc-400 mt-4 max-w-xl">
            Notes on Solana development, fullstack architecture, and whatever I&apos;m building.
            Content managed via WordPress.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post as any} />
          ))}
        </div>
      </div>
    </main>
  );
}
