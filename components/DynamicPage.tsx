'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { DynamicPageData } from '@/lib/dynamic-pages';

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) setVisible(true); },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`glass glass-hover rounded-xl p-6 text-center transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="text-3xl md:text-4xl font-extrabold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>
        {value}
      </div>
      <div className="text-xs text-foreground/40 mt-2 uppercase tracking-wider">{label}</div>
    </div>
  );
}

function FeatureCard({ title, desc, index }: { title: string; desc: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`glass glass-hover rounded-2xl p-8 group transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="w-10 h-10 rounded-lg glass flex items-center justify-center mb-4 group-hover:glow-cyan transition-all duration-300">
        <span className="text-cyan text-lg font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className="text-xl font-bold text-foreground group-hover:text-cyan transition-colors duration-300 mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
        {title}
      </h3>
      <p className="text-sm text-foreground/40 leading-relaxed">{desc}</p>
    </div>
  );
}

export default function DynamicPageTemplate({ data }: { data: DynamicPageData }) {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan/5 via-transparent to-transparent" />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="animate-fade-in-up">
            <span className="text-cyan text-xs tracking-[0.3em] uppercase font-mono">{data.subtitle}</span>
            <h1 className="mt-4 text-5xl md:text-7xl lg:text-8xl font-extrabold gradient-text leading-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
              {data.headline}
            </h1>
            <p className="mt-6 text-foreground/50 max-w-2xl text-base leading-relaxed">
              {data.description}
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {data.stats.map((stat, i) => (
            <AnimatedStat key={i} value={stat.value} label={stat.label} />
          ))}
        </div>
      </section>

      {/* Decorative line */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <span className="text-cyan text-xs tracking-[0.3em] uppercase font-mono">Capabilities</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-extrabold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>
              Core Deliverables
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.features.map((feature, i) => (
              <FeatureCard key={i} title={feature.title} desc={feature.desc} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center glass rounded-3xl p-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan/5 via-transparent to-violet/5" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-extrabold gradient-text mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Interested in {data.title}?
            </h2>
            <p className="text-foreground/40 text-sm mb-8 max-w-md mx-auto">
              Let&apos;s discuss how this expertise can be applied to your project.
            </p>
            <Link
              href="/contact"
              className="inline-block px-10 py-4 rounded-full bg-gradient-to-r from-cyan to-violet text-background font-semibold text-sm tracking-wide hover:shadow-lg hover:shadow-cyan/25 transition-all duration-300"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
