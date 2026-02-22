'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useScrollReveal, useCountUp } from '@/lib/hooks';

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = Math.min(80, Math.floor(window.innerWidth / 15));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 255, ${p.opacity})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - p.x;
          const dy = particles[j].y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.06 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animId = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0" />;
}

function StatBox({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(value);
  return (
    <div ref={ref} className="glass glass-hover rounded-2xl p-6 text-center tilt-card">
      <div className="text-4xl md:text-5xl font-extrabold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>
        {count}{suffix}
      </div>
      <div className="mt-2 text-xs text-foreground/50 uppercase tracking-wider">{label}</div>
    </div>
  );
}

function Marquee() {
  const techs = ['JavaScript', 'TypeScript', 'Python', 'Go', 'Rust', 'PHP 8', 'Docker', 'Redis', 'WebSockets', 'NGINX', 'GitHub Actions', 'CI/CD', 'Stripe', 'Razorpay', 'GraphQL', 'REST APIs', 'React', 'Next.js', 'Node.js', 'PostgreSQL'];
  const doubled = [...techs, ...techs];

  return (
    <div className="overflow-hidden py-8 border-y border-white/5">
      <div className="animate-marquee flex whitespace-nowrap">
        {doubled.map((tech, i) => (
          <span key={i} className="mx-8 text-foreground/20 text-sm font-mono uppercase tracking-wider">
            {tech} <span className="text-cyan/30 mx-4">&#x2022;</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const featuredProjects = [
  {
    num: '01',
    title: 'Enterprise Analytics Dashboard',
    desc: 'Real-time data visualization platform with multi-tenant architecture, WebSocket feeds, and role-based access control.',
    tags: ['React', 'TypeScript', 'WebSockets', 'PostgreSQL'],
  },
  {
    num: '02',
    title: 'AI Bot Network',
    desc: 'Distributed bot infrastructure handling 50K+ concurrent sessions with auto-scaling and intelligent routing.',
    tags: ['Python', 'Go', 'Redis', 'Docker'],
  },
  {
    num: '03',
    title: 'Payment Gateway Integration',
    desc: 'Multi-provider payment system supporting Stripe & Razorpay with automated reconciliation.',
    tags: ['Node.js', 'Stripe', 'Razorpay', 'GraphQL'],
  },
];

const services = [
  { icon: '⚡', title: 'Full-Stack Development', desc: 'End-to-end web applications with modern frameworks.' },
  { icon: '🤖', title: 'Automation Systems', desc: 'Custom bots, scrapers, and workflow automation.' },
  { icon: '☁️', title: 'Cloud Architecture', desc: 'Scalable infrastructure on AWS, GCP, and bare metal.' },
  { icon: '🔗', title: 'API Engineering', desc: 'RESTful & GraphQL APIs built for performance.' },
  { icon: '🛡️', title: 'DevOps & CI/CD', desc: 'Containerized deployments with automated pipelines.' },
  { icon: '📊', title: 'Data Dashboards', desc: 'Real-time analytics and visualization platforms.' },
];

export default function Home() {
  const revealRef1 = useScrollReveal();
  const revealRef2 = useScrollReveal();
  const revealRef3 = useScrollReveal();
  const revealRef4 = useScrollReveal();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <ParticleCanvas />
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="animate-fade-in-up">
            <p className="text-cyan text-xs tracking-[0.3em] uppercase font-mono mb-6">
              Elite Web Architect &bull; Automation Developer &bull; Systems Engineer
            </p>
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold leading-[0.9] mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              Digital Systems.
              <br />
              <span className="gradient-text">Engineered at Scale.</span>
            </h1>
            <p className="text-foreground/40 text-sm md:text-base max-w-xl mx-auto mb-10 leading-relaxed">
              Production-grade infrastructure. Scalable architecture. Built by Rohit Vishal from Gujarat, India.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/projects"
                className="group px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan to-violet text-background font-semibold text-sm tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-cyan/25"
              >
                View Projects
                <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </Link>
              <Link
                href="/contact"
                className="px-8 py-3.5 rounded-full glass glass-hover text-foreground font-medium text-sm tracking-wide transition-all duration-300"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-5 h-8 rounded-full border border-foreground/20 flex items-start justify-center p-1.5">
            <div className="w-1 h-2 bg-cyan rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Marquee */}
      <Marquee />

      {/* Stats */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatBox value={20} suffix="+" label="Projects Delivered" />
          <StatBox value={15} suffix="+" label="Clients Served" />
          <StatBox value={3} suffix="+" label="Years Experience" />
          <StatBox value={100} suffix="%" label="Delivery Rate" />
        </div>
      </section>

      {/* Featured Systems */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div ref={revealRef1} className="reveal mb-16">
            <span className="text-cyan text-xs tracking-[0.3em] uppercase font-mono">Featured Work</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-extrabold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>
              Systems That Scale
            </h2>
          </div>
          <div ref={revealRef2} className="reveal stagger-children grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <div
                key={project.num}
                className="glass glass-hover rounded-2xl p-8 group transition-all duration-500 tilt-card"
              >
                <span className="text-cyan/30 text-6xl font-extrabold" style={{ fontFamily: 'Syne, sans-serif' }}>{project.num}</span>
                <h3 className="mt-4 text-xl font-bold text-foreground group-hover:text-cyan transition-colors duration-300" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {project.title}
                </h3>
                <p className="mt-3 text-sm text-foreground/40 leading-relaxed">{project.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-3 py-1 rounded-full bg-cyan/5 text-cyan/60 border border-cyan/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div ref={revealRef3} className="reveal mb-16">
            <span className="text-cyan text-xs tracking-[0.3em] uppercase font-mono">What I Build</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-extrabold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>
              Services & Expertise
            </h2>
          </div>
          <div ref={revealRef4} className="reveal stagger-children grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="glass glass-hover rounded-2xl p-8 group transition-all duration-500"
              >
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="text-lg font-bold text-foreground group-hover:text-cyan transition-colors duration-300" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-foreground/40">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center glass rounded-3xl p-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan/5 via-transparent to-violet/5" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold gradient-text mb-6" style={{ fontFamily: 'Syne, sans-serif' }}>
              Ready to Build Something Exceptional?
            </h2>
            <p className="text-foreground/40 text-sm mb-8 max-w-lg mx-auto">
              Let&apos;s architect a system that scales with your ambition. From concept to deployment.
            </p>
            <Link
              href="/contact"
              className="inline-block px-10 py-4 rounded-full bg-gradient-to-r from-cyan to-violet text-background font-semibold text-sm tracking-wide hover:shadow-lg hover:shadow-cyan/25 transition-all duration-300"
            >
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
