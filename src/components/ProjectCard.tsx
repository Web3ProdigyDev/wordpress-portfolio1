'use client';
import { useRouter } from 'next/navigation';
import { Project } from '@/lib/wordpress';

const TECH_COLORS: Record<string, string> = {
  'Rust': 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  'Anchor': 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  'Solana': 'text-[#14F195] bg-[#14F195]/10 border-[#14F195]/20',
  'Next.js': 'text-white bg-white/10 border-white/20',
  'TypeScript': 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  'Node.js': 'text-green-400 bg-green-400/10 border-green-400/20',
  'Docker': 'text-sky-400 bg-sky-400/10 border-sky-400/20',
  'PostgreSQL': 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20',
};

export default function ProjectCard({ project }: { project: Project }) {
  const router = useRouter();
  const stack = project.projectMeta?.techStack?.split(',').map(t => t.trim()) ?? [];
  const isSolana = project.projectMeta?.isSolana;

  return (
    <div
      onClick={() => router.push(`/projects/${project.slug}`)}
      className="group relative bg-zinc-900/40 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-600 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#14F195]/5 cursor-pointer"
    >
      {/* Gradient top bar */}
      <div className={`h-1 w-full ${isSolana
        ? 'bg-gradient-to-r from-[#9945FF] to-[#14F195]'
        : 'bg-gradient-to-r from-zinc-700 to-zinc-600'}`}
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
            isSolana ? 'bg-[#14F195]/10 border border-[#14F195]/20' : 'bg-zinc-800 border border-zinc-700'
          }`}>
            {isSolana ? '◎' : '⬡'}
          </div>
          <div className="flex gap-2">
            {project.projectMeta?.githubUrl && (
              <span onClick={e => { e.stopPropagation(); window.open(project.projectMeta.githubUrl, '_blank'); }}
                className="text-zinc-500 hover:text-white transition-colors text-xs border border-zinc-700 hover:border-zinc-500 px-3 py-1.5 rounded-lg cursor-pointer flex items-center gap-1">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                Code
              </span>
            )}
            {project.projectMeta?.liveUrl && (
              <span onClick={e => { e.stopPropagation(); window.open(project.projectMeta.liveUrl, '_blank'); }}
                className="text-[#14F195] hover:text-white transition-colors text-xs border border-[#14F195]/30 hover:border-[#14F195] px-3 py-1.5 rounded-lg cursor-pointer">
                Live ↗
              </span>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold mb-2 group-hover:text-[#14F195] transition-colors duration-300">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-zinc-400 leading-relaxed mb-5 line-clamp-2">
          {project.content?.replace(/<[^>]+>/g, '').slice(0, 120)}...
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5">
          {stack.slice(0, 4).map(tech => (
            <span key={tech}
              className={`text-xs font-mono px-2 py-1 rounded-md border ${TECH_COLORS[tech] ?? 'text-zinc-400 bg-zinc-800 border-zinc-700'}`}>
              {tech}
            </span>
          ))}
          {stack.length > 4 && (
            <span className="text-xs font-mono text-zinc-600 px-2 py-1">+{stack.length - 4} more</span>
          )}
        </div>
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(20,241,149,0.04) 0%, transparent 60%)' }} />
    </div>
  );
}
