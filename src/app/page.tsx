// app/page.tsx — The homepage. Fetches from WP at build time (SSG).

import { getAllProjects, getAllPosts, getMockProjects, getMockPosts } from '@/lib/wordpress';
import Hero from '@/components/Hero';
import ProjectCard from '@/components/ProjectCard';
import BlogCard from '@/components/BlogCard';
import Link from 'next/link';

// Next.js fetches this at build time — WordPress becomes your CMS
// Change to: export const dynamic = 'force-dynamic' for SSR (always fresh data)
export const revalidate = 3600; // Revalidate every hour (ISR)

export default async function Home() {
  // Try to fetch from WordPress, fall back to mock data during dev
  let projects = [];
  let posts = [];

  try {
    projects = await getAllProjects();
    posts = await getAllPosts();
  } catch {
    projects = getMockProjects();
    posts = getMockPosts() as any;
  }

  const featuredProjects = projects.slice(0, 3);
  const recentPosts = posts.slice(0, 2);

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Hero */}
      <Hero />

      {/* Projects */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="text-[#14F195] text-sm font-mono tracking-widest uppercase">Selected work</span>
            <h2 className="text-4xl font-bold mt-2">Projects</h2>
          </div>
          <Link href="/projects" className="text-sm text-zinc-400 hover:text-white transition-colors border border-zinc-700 hover:border-zinc-500 px-4 py-2 rounded-lg">
            View all →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Blog */}
      <section className="max-w-6xl mx-auto px-6 py-24 border-t border-zinc-800/50">
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="text-[#14F195] text-sm font-mono tracking-widest uppercase">Writing</span>
            <h2 className="text-4xl font-bold mt-2">Blog</h2>
          </div>
          <Link href="/blog" className="text-sm text-zinc-400 hover:text-white transition-colors border border-zinc-700 hover:border-zinc-500 px-4 py-2 rounded-lg">
            All posts →
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {recentPosts.map((post) => (
            <BlogCard key={post.id} post={post as any} />
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="max-w-6xl mx-auto px-6 py-24 border-t border-zinc-800/50">
        <div className="text-center">
          <h2 className="text-5xl font-bold mb-4">Let&apos;s build something.</h2>
          <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
            Open to Solana protocol work, fullstack contracts, and interesting side projects.
          </p>
          <a
            href="mailto:you@example.com"
            className="inline-block bg-[#14F195] text-black font-bold px-8 py-4 rounded-xl hover:bg-[#05d181] transition-colors"
          >
            Get in touch
          </a>
        </div>
      </section>
    </main>
  );
}
