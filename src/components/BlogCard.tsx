// components/BlogCard.tsx
import Link from 'next/link';
import { Post } from '@/lib/wordpress';

export default function BlogCard({ post }: { post: Post }) {
  const date = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <Link href={`/blog/${post.slug}`}>
      <article className="group bg-zinc-900/30 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-600 transition-all duration-300 h-full flex flex-col">
        {/* Categories */}
        <div className="flex gap-2 mb-4">
          {post.categories?.nodes?.map((cat) => (
            <span
              key={cat.slug}
              className="text-xs font-mono text-[#14F195] bg-[#14F195]/10 px-2 py-1 rounded"
            >
              {cat.name}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold mb-3 group-hover:text-[#14F195] transition-colors leading-snug">
          {post.title}
        </h3>

        {/* Excerpt — WordPress sends HTML, we render it safely */}
        <div
          className="text-sm text-zinc-400 leading-relaxed flex-1 line-clamp-3"
          dangerouslySetInnerHTML={{ __html: post.excerpt }}
        />

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-800/50">
          <time className="text-xs text-zinc-600 font-mono">{date}</time>
          <span className="text-xs text-zinc-500 group-hover:text-white transition-colors">
            Read more →
          </span>
        </div>
      </article>
    </Link>
  );
}
