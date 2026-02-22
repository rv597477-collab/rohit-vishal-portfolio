'use client';
import { useScrollReveal } from '@/lib/hooks';
import SectionHeading from '@/components/SectionHeading';

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
      </svg>
    ),
    title: 'Full-Stack Development',
    desc: 'Complete web applications from database to deployment. React, Next.js, Node.js, PostgreSQL, and beyond.',
    deliverables: ['Frontend SPA/SSR applications', 'REST & GraphQL API backends', 'Database design & optimization', 'Authentication & authorization', 'Real-time features with WebSockets'],
    color: 'cyan',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
      </svg>
    ),
    title: 'AI & Automation Systems',
    desc: 'Custom bots, intelligent scrapers, and workflow automation that run 24/7 without supervision.',
    deliverables: ['Telegram & Discord bots', 'Web scraping pipelines', 'Workflow automation', 'AI-powered chatbots', 'Data processing pipelines'],
    color: 'violet',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 1.332-7.257 3 3 0 0 0-3.758-3.848 5.25 5.25 0 0 0-10.233 2.33A4.502 4.502 0 0 0 2.25 15Z" />
      </svg>
    ),
    title: 'Cloud Architecture',
    desc: 'Scalable, resilient infrastructure on AWS, GCP, or bare metal. Designed for 99.99% uptime.',
    deliverables: ['Cloud migration strategies', 'Auto-scaling infrastructure', 'Load balancing & CDN setup', 'Disaster recovery planning', 'Cost optimization'],
    color: 'green',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
    title: 'API Engineering',
    desc: 'High-performance RESTful and GraphQL APIs designed for scale, security, and developer experience.',
    deliverables: ['API architecture design', 'Rate limiting & caching', 'API documentation', 'Third-party integrations', 'Payment gateway integration'],
    color: 'cyan',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25" />
      </svg>
    ),
    title: 'DevOps & CI/CD',
    desc: 'Automated deployment pipelines, containerization, and infrastructure as code.',
    deliverables: ['Docker containerization', 'GitHub Actions workflows', 'NGINX reverse proxy setup', 'SSL & security hardening', 'Monitoring & alerting'],
    color: 'violet',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
      </svg>
    ),
    title: 'Data & Analytics Dashboards',
    desc: 'Real-time analytics platforms with interactive charts, KPIs, and data-driven insights.',
    deliverables: ['Custom dashboard UIs', 'Real-time data visualization', 'KPI tracking systems', 'Reporting automation', 'Data pipeline integration'],
    color: 'green',
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Services"
          title="What I Engineer"
          subtitle="Production-grade digital systems tailored to your exact specifications. Every service is delivered with enterprise-level quality."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, i) => {
            const ref = useScrollReveal();
            return (
              <div
                key={service.title}
                ref={ref}
                className="reveal glass glass-hover rounded-2xl p-8 group transition-all duration-500"
              >
                <div className={`text-${service.color} mb-6`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-foreground group-hover:text-cyan transition-colors duration-300 mb-3" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {service.title}
                </h3>
                <p className="text-sm text-foreground/40 leading-relaxed mb-6">{service.desc}</p>
                <div className="space-y-2">
                  <span className="text-xs text-foreground/30 uppercase tracking-wider">Deliverables</span>
                  {service.deliverables.map((d) => (
                    <div key={d} className="flex items-center gap-3 text-sm text-foreground/60">
                      <span className="w-1 h-1 rounded-full bg-cyan flex-shrink-0" />
                      {d}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
