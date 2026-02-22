'use client';
import { useEffect, useRef, useState } from 'react';

const sections = [
  {
    title: 'The future belongs to builders.',
    body: 'Not talkers. Not planners who never ship. Builders. The ones who turn ideas into running systems before the world catches up.',
  },
  {
    title: 'Systems that scale. Logic that prevails.',
    body: 'Every line of code is a decision. Every architecture choice ripples through the entire stack. We choose precision over speed, and then we move fast anyway.',
  },
  {
    title: 'Ship relentlessly.',
    body: 'Done is better than perfect — but production-grade is non-negotiable. We ship fast, we ship often, and everything we ship works under real load.',
  },
  {
    title: 'Complexity is the enemy.',
    body: 'The best systems are the ones that look simple on the surface but handle immense complexity underneath. Elegance is engineering.',
  },
  {
    title: 'Build what matters.',
    body: 'Every project is an opportunity to create something that moves the needle. We don\'t build for vanity — we build for impact.',
  },
  {
    title: 'Ownership is everything.',
    body: 'From the first line of code to the final deployment. From the database schema to the error handling. Full ownership. Full accountability.',
  },
];

function WordRevealSection({ title, body }: { title: string; body: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const titleWords = title.split(' ');
  const bodyWords = body.split(' ');
  const allWords = [...titleWords, ...bodyWords];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (wordIndex >= allWords.length) return;

    const timer = setTimeout(() => {
      setWordIndex(prev => prev + 1);
    }, 80);

    return () => clearTimeout(timer);
  }, [visible, wordIndex, allWords.length]);

  return (
    <div ref={ref} className="min-h-[60vh] flex items-center justify-center py-24">
      <div className="max-w-4xl mx-auto text-center px-6">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-8" style={{ fontFamily: 'Syne, sans-serif' }}>
          {titleWords.map((word, i) => (
            <span
              key={i}
              className={`inline-block mr-[0.3em] transition-all duration-500 ${
                i < wordIndex ? 'opacity-100 translate-y-0 gradient-text' : 'opacity-0 translate-y-4'
              }`}
            >
              {word}
            </span>
          ))}
        </h2>
        <p className="text-lg md:text-xl leading-relaxed">
          {bodyWords.map((word, i) => {
            const globalIdx = titleWords.length + i;
            return (
              <span
                key={i}
                className={`inline-block mr-[0.3em] transition-all duration-300 ${
                  globalIdx < wordIndex ? 'opacity-60' : 'opacity-0 translate-y-2'
                }`}
              >
                {word}
              </span>
            );
          })}
        </p>
      </div>
    </div>
  );
}

export default function ManifestoPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="h-screen flex items-center justify-center px-6">
        <div className="text-center animate-fade-in-up">
          <span className="text-cyan text-xs tracking-[0.3em] uppercase font-mono">The Manifesto</span>
          <h1 className="mt-6 text-5xl md:text-7xl lg:text-8xl font-extrabold gradient-text leading-tight" style={{ fontFamily: 'Syne, sans-serif' }}>
            What We<br />Believe In.
          </h1>
          <div className="mt-8 animate-float">
            <span className="text-foreground/20 text-sm">Scroll to reveal</span>
          </div>
        </div>
      </div>

      {/* Word-reveal sections */}
      {sections.map((section, i) => (
        <WordRevealSection key={i} title={section.title} body={section.body} />
      ))}

      {/* Final */}
      <div className="h-[50vh] flex items-center justify-center px-6">
        <div className="text-center">
          <div className="w-20 h-0.5 bg-gradient-to-r from-cyan to-violet mx-auto mb-8" />
          <p className="text-foreground/30 text-sm font-mono tracking-wider">
            &mdash; Rohit Vishal, 2025
          </p>
        </div>
      </div>
    </div>
  );
}
