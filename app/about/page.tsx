'use client';
import { useScrollReveal } from '@/lib/hooks';
import SectionHeading from '@/components/SectionHeading';

const timeline = [
  { year: '2021', title: 'Genesis', desc: 'Started self-learning web development. Built first projects with HTML, CSS, and JavaScript.' },
  { year: '2022', title: 'Acceleration', desc: 'Mastered React, Node.js, and databases. Delivered first freelance projects.' },
  { year: '2023', title: 'Systems Thinking', desc: 'Expanded to Python, Go, and DevOps. Built complex automation systems.' },
  { year: '2024', title: 'Enterprise Scale', desc: 'Delivered enterprise-grade SaaS platforms. Adopted Rust, microservices, and cloud-native architecture.' },
  { year: '2025', title: 'Digital Dominance', desc: 'Leading full-stack engineering across 20+ production systems. AI integration and advanced cloud infrastructure.' },
];

const traits = [
  { name: 'Problem Solving', value: 96 },
  { name: 'System Architecture', value: 94 },
  { name: 'Speed of Execution', value: 92 },
  { name: 'Code Quality', value: 90 },
  { name: 'Adaptability', value: 95 },
  { name: 'Communication', value: 88 },
];

function TraitBar({ name, value }: { name: string; value: number }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal">
      <div className="flex justify-between mb-2">
        <span className="text-sm text-foreground/70">{name}</span>
        <span className="text-sm text-cyan">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan to-violet skill-bar-fill"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default function AboutPage() {
  const revealRef1 = useScrollReveal();
  const revealRef2 = useScrollReveal();

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="About Me"
          title="The Engineer Behind the Systems"
          subtitle="Logic-first. Build-fast. Ship relentlessly."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
          {/* CSS Art Portrait */}
          <div ref={revealRef1} className="reveal flex items-center justify-center">
            <div className="relative w-72 h-72">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full border animate-pulse-glow"
                  style={{
                    width: `${280 - i * 40}px`,
                    height: `${280 - i * 40}px`,
                    top: `${i * 20}px`,
                    left: `${i * 20}px`,
                    borderColor: i % 2 === 0 ? 'rgba(0,212,255,0.15)' : 'rgba(124,58,237,0.15)',
                    animationDelay: `${i * 0.5}s`,
                  }}
                />
              ))}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl font-extrabold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>RV</span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div ref={revealRef2} className="reveal flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              Rohit Vishal
            </h3>
            <div className="flex gap-4 mb-6 text-xs text-foreground/40">
              <span className="px-3 py-1 rounded-full glass">20 years old</span>
              <span className="px-3 py-1 rounded-full glass">Gujarat, India</span>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed mb-4">
              Self-taught systems architect who builds production-grade digital infrastructure from scratch.
              I don&apos;t just write code — I engineer complete systems that handle real traffic,
              process real payments, and scale under real load.
            </p>
            <p className="text-foreground/40 text-sm leading-relaxed">
              From bare-metal servers to cloud-native architectures, from payment gateways to AI bot networks,
              every system I build is designed for production from day one. No prototypes. No half-measures.
              Pure engineering.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <SectionHeading label="Journey" title="Evolution Timeline" />
        <div className="relative mb-32">
          {/* Timeline line */}
          <div className="absolute top-0 left-1/2 -translate-x-px w-0.5 h-full bg-gradient-to-b from-cyan/20 via-violet/20 to-transparent hidden md:block" />
          <div className="space-y-12">
            {timeline.map((item, i) => {
              const ref = useScrollReveal();
              return (
                <div
                  key={item.year}
                  ref={ref}
                  className={`reveal flex flex-col md:flex-row items-center gap-8 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="glass rounded-2xl p-6 glass-hover">
                      <h4 className="text-lg font-bold text-foreground" style={{ fontFamily: 'Syne, sans-serif' }}>{item.title}</h4>
                      <p className="mt-2 text-sm text-foreground/40">{item.desc}</p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 w-16 h-16 rounded-full glass flex items-center justify-center glow-cyan">
                    <span className="text-cyan font-bold text-sm">{item.year}</span>
                  </div>
                  <div className="flex-1 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Trait Bars */}
        <SectionHeading label="Strengths" title="Core Competencies" />
        <div className="max-w-2xl mx-auto space-y-6">
          {traits.map((trait) => (
            <TraitBar key={trait.name} name={trait.name} value={trait.value} />
          ))}
        </div>
      </div>
    </div>
  );
}
