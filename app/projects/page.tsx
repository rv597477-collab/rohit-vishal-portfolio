'use client';
import { useState } from 'react';
import { useScrollReveal } from '@/lib/hooks';
import SectionHeading from '@/components/SectionHeading';

const categories = ['All', 'SaaS', 'AI', 'Cloud', 'Automation', 'UI/UX'];

const projects = [
  { title: 'Enterprise Analytics Dashboard', category: 'SaaS', status: 'Live', desc: 'Real-time data visualization platform with multi-tenant architecture and WebSocket feeds.', tags: ['React', 'TypeScript', 'WebSockets'] },
  { title: 'AI Bot Network', category: 'AI', status: 'Live', desc: 'Distributed bot infrastructure handling 50K+ concurrent sessions with intelligent routing.', tags: ['Python', 'Go', 'Redis'] },
  { title: 'Cloud Deployment Platform', category: 'Cloud', status: 'Live', desc: 'One-click deployment system with auto-scaling, monitoring, and rollback capabilities.', tags: ['Docker', 'NGINX', 'GitHub Actions'] },
  { title: 'Payment Gateway System', category: 'SaaS', status: 'Live', desc: 'Multi-provider payment processing with Stripe & Razorpay integration and automated reconciliation.', tags: ['Node.js', 'Stripe', 'GraphQL'] },
  { title: 'Workflow Automation Engine', category: 'Automation', status: 'Live', desc: 'Visual workflow builder for automating business processes with 100+ integrations.', tags: ['TypeScript', 'Redis', 'WebSockets'] },
  { title: 'AI Content Generator', category: 'AI', status: 'Dev', desc: 'GPT-powered content generation platform with brand voice training and SEO optimization.', tags: ['Python', 'React', 'PostgreSQL'] },
  { title: 'E-Commerce Platform', category: 'SaaS', status: 'Live', desc: 'Full-featured marketplace with inventory management, order tracking, and analytics.', tags: ['Next.js', 'Stripe', 'PostgreSQL'] },
  { title: 'Infrastructure Monitor', category: 'Cloud', status: 'Live', desc: 'Real-time server monitoring with alerting, log aggregation, and performance metrics.', tags: ['Go', 'Redis', 'Docker'] },
  { title: 'Design System Library', category: 'UI/UX', status: 'Live', desc: 'Comprehensive component library with 50+ production-ready React components.', tags: ['React', 'TypeScript', 'Tailwind'] },
  { title: 'Data Scraping Pipeline', category: 'Automation', status: 'Live', desc: 'Distributed web scraping system processing 1M+ pages daily with anti-detection.', tags: ['Python', 'Redis', 'Docker'] },
  { title: 'Conversational AI Platform', category: 'AI', status: 'Dev', desc: 'Multi-channel AI assistant platform with natural language understanding and context memory.', tags: ['Python', 'TypeScript', 'WebSockets'] },
  { title: 'Portfolio & Brand UI Kit', category: 'UI/UX', status: 'Live', desc: 'Premium UI kit with glassmorphism components, animations, and dark-mode-first design.', tags: ['React', 'CSS', 'Figma'] },
];

export default function ProjectsPage() {
  const [active, setActive] = useState('All');
  const ref = useScrollReveal();

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Portfolio"
          title="Projects & Systems"
          subtitle="A selection of production-grade systems built from the ground up."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm transition-all duration-300 ${
                active === cat
                  ? 'bg-gradient-to-r from-cyan to-violet text-background font-semibold'
                  : 'glass text-foreground/50 hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div ref={ref} className="reveal stagger-children grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.title}
              className="glass glass-hover rounded-2xl p-6 group transition-all duration-500 tilt-card"
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`text-xs px-3 py-1 rounded-full ${
                  project.status === 'Live'
                    ? 'bg-green/10 text-green border border-green/20'
                    : 'bg-violet/10 text-violet border border-violet/20'
                }`}>
                  {project.status}
                </span>
                <span className="text-xs text-foreground/30">{project.category}</span>
              </div>
              <h3 className="text-lg font-bold text-foreground group-hover:text-cyan transition-colors duration-300 mb-2" style={{ fontFamily: 'Syne, sans-serif' }}>
                {project.title}
              </h3>
              <p className="text-sm text-foreground/40 leading-relaxed mb-4">{project.desc}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-cyan/5 text-cyan/60 border border-cyan/10">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
