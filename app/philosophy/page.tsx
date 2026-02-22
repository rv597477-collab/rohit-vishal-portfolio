'use client';
import { useEffect, useRef, useState } from 'react';

const principles = [
  {
    number: '01',
    title: 'Ship Production-Grade. Always.',
    body: 'Every system I build is designed for production from day one. No prototypes that become permanent. No technical debt by design. Clean, tested, production-ready code — every single time.',
  },
  {
    number: '02',
    title: 'Simplicity Is The Ultimate Sophistication.',
    body: 'The most elegant solution is usually the simplest one. I cut through complexity to find the clean architectural path. Less abstraction. More direct engineering.',
  },
  {
    number: '03',
    title: 'Own The Entire Stack.',
    body: 'From the database schema to the deployment pipeline, from the CSS pixel to the server configuration. Full-stack ownership means full understanding. No gaps. No blind spots.',
  },
  {
    number: '04',
    title: 'Speed Without Compromise.',
    body: 'Fast doesn\'t mean sloppy. I ship quickly because I\'ve internalized the patterns, not because I skip the important steps. Velocity is a product of experience, not recklessness.',
  },
  {
    number: '05',
    title: 'Build For Scale From Day One.',
    body: 'Whether it\'s handling 100 users or 100,000, the architecture should be ready. I design systems that scale horizontally, handle failures gracefully, and perform under real-world load.',
  },
];

function PrincipleCard({ number, title, body, index }: { number: string; title: string; body: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`min-h-[70vh] flex items-center justify-center py-16 transition-all duration-1000 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      }`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="max-w-4xl mx-auto px-6 w-full">
        <div className="glass rounded-3xl p-12 md:p-16 relative overflow-hidden group">
          <div className="absolute top-8 right-8 text-[120px] font-extrabold text-white/[0.02] leading-none" style={{ fontFamily: 'Syne, sans-serif' }}>
            {number}
          </div>
          <div className="relative z-10">
            <span className="text-cyan text-xs tracking-[0.3em] uppercase font-mono">
              Principle {number}
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-extrabold gradient-text leading-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
              {title}
            </h2>
            <p className="mt-6 text-foreground/50 text-base md:text-lg leading-relaxed max-w-2xl">
              {body}
            </p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-cyan/5 via-transparent to-violet/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </div>
    </div>
  );
}

export default function PhilosophyPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="pt-32 pb-16 text-center px-6">
        <span className="text-cyan text-xs tracking-[0.3em] uppercase font-mono">Core Beliefs</span>
        <h1 className="mt-4 text-5xl md:text-7xl font-extrabold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>
          Engineering Philosophy
        </h1>
        <p className="mt-6 text-foreground/40 max-w-xl mx-auto text-sm leading-relaxed">
          Five principles that guide every system, every decision, every line of code.
        </p>
      </div>

      {/* Principles */}
      {principles.map((p, i) => (
        <PrincipleCard key={p.number} {...p} index={i} />
      ))}

      {/* Closing */}
      <div className="py-32 text-center px-6">
        <div className="w-20 h-0.5 bg-gradient-to-r from-cyan to-violet mx-auto mb-8" />
        <p className="text-foreground/20 text-sm font-mono">
          These are not just words. They are the foundation of every system I build.
        </p>
      </div>
    </div>
  );
}
