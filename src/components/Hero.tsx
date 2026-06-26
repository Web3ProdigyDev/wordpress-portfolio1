'use client';
import { useEffect, useState, useRef } from 'react';

const ROLES = ['Fullstack Dev', 'Solana Engineer', 'Smart Contract Dev', 'Web3 Builder'];

const FLOATING_ICONS = [
  { icon: '◎', label: 'Solana', x: '10%', y: '20%', delay: '0s', size: 'text-4xl' },
  { icon: '⚡', label: 'Fast', x: '85%', y: '15%', delay: '0.5s', size: 'text-3xl' },
  { icon: '🦀', label: 'Rust', x: '75%', y: '60%', delay: '1s', size: 'text-3xl' },
  { icon: '⚓', label: 'Anchor', x: '8%', y: '65%', delay: '1.5s', size: 'text-2xl' },
  { icon: '🔗', label: 'Chain', x: '90%', y: '80%', delay: '0.3s', size: 'text-2xl' },
  { icon: '▲', label: 'Next.js', x: '20%', y: '80%', delay: '0.8s', size: 'text-2xl' },
  { icon: '🐋', label: 'Docker', x: '50%', y: '8%', delay: '1.2s', size: 'text-2xl' },
];

const STATS = [
  { value: '3+', label: 'Solana Programs' },
  { value: '10+', label: 'Fullstack Projects' },
  { value: '2+', label: 'Years building' },
  { value: '∞', label: 'Coffee consumed' },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => { setMounted(true); }, []);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(20, 241, 149, ${p.opacity})`;
        ctx.fill();
      });
      // Draw connections
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(q => {
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(153, 69, 255, ${0.15 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  // Typewriter
  useEffect(() => {
    const current = ROLES[roleIndex];
    if (typing) {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
        return () => clearTimeout(t);
      } else {
        setRoleIndex(i => (i + 1) % ROLES.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIndex]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(153,69,255,0.12) 0%, transparent 70%)' }} />
        <div className="absolute top-2/3 left-1/4 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(20,241,149,0.08) 0%, transparent 70%)' }} />
      </div>

      {/* Floating icons */}
      {mounted && FLOATING_ICONS.map((item) => (
        <div
          key={item.label}
          className={`absolute ${item.size} pointer-events-none select-none`}
          style={{
            left: item.x, top: item.y,
            animation: `float 6s ease-in-out infinite`,
            animationDelay: item.delay,
            opacity: 0.25,
            filter: 'blur(0.5px)',
          }}
        >
          {item.icon}
        </div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-16">
        {/* Status */}
        <div className="inline-flex items-center gap-2 bg-zinc-900/80 border border-zinc-700/50 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-[#14F195] animate-pulse" />
          <span className="text-sm text-zinc-300">Open to work · WAT timezone</span>
        </div>

        {/* Name + headline */}
        <div className="mb-6">
          <p className="text-zinc-500 font-mono text-sm mb-2 tracking-widest uppercase">Hey, I'm Godwin 👋</p>
          <h1 className="text-6xl md:text-8xl font-black leading-none mb-4 tracking-tight">
            Building on the{' '}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9945FF] via-[#14F195] to-[#9945FF] bg-[length:200%_auto] animate-gradient">
                edge
              </span>
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#9945FF] to-[#14F195]" />
            </span>
            {' '}of web3.
          </h1>
        </div>

        {/* Typewriter */}
        <div className="h-10 mb-6">
          <p className="text-2xl md:text-3xl text-zinc-400 font-mono">
            <span className="text-[#14F195]">$</span>{' '}
            {displayed}
            <span className="animate-pulse text-[#14F195]">_</span>
          </p>
        </div>

        <p className="text-zinc-400 max-w-2xl text-lg mb-10 leading-relaxed">
          I write <span className="text-white font-semibold">Rust smart contracts</span> on Solana,
          build <span className="text-white font-semibold">full-stack web apps</span>, and turn
          complex blockchain mechanics into products people actually use.
          Based in Nigeria 🇳🇬, shipping globally.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 mb-20">
          <a href="#projects"
            className="group relative bg-[#14F195] text-black font-bold px-8 py-4 rounded-xl hover:bg-[#05d181] transition-all duration-300 overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">
              See my work
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </a>
          <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer"
            className="border border-zinc-700 text-white px-8 py-4 rounded-xl hover:border-[#14F195] hover:text-[#14F195] transition-all duration-300 flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            GitHub
          </a>
          <a href="mailto:you@example.com"
            className="border border-zinc-700 text-white px-8 py-4 rounded-xl hover:border-zinc-400 transition-all duration-300">
            Let's talk
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-zinc-800/50">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#9945FF] to-[#14F195] mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-zinc-500 uppercase tracking-widest font-mono">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600">
        <span className="text-xs font-mono tracking-widest uppercase">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-zinc-600 to-transparent animate-pulse" />
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-12px) rotate(3deg); }
          66% { transform: translateY(-6px) rotate(-3deg); }
        }
        @keyframes gradient {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        .animate-gradient {
          animation: gradient 4s linear infinite;
        }
      `}</style>
    </section>
  );
}
