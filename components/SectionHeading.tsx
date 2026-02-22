'use client';
import { useScrollReveal } from '@/lib/hooks';

export default function SectionHeading({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal mb-16 text-center">
      <span className="text-cyan text-xs tracking-[0.3em] uppercase font-mono">{label}</span>
      <h2 className="mt-3 text-4xl md:text-5xl font-extrabold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-foreground/50 max-w-2xl mx-auto text-sm leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
