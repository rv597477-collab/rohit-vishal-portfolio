'use client';
import { useScrollReveal } from '@/lib/hooks';
import SectionHeading from '@/components/SectionHeading';

const categories = [
  {
    name: 'Languages',
    skills: [
      { name: 'JavaScript', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Python', level: 88 },
      { name: 'PHP 8', level: 85 },
      { name: 'Go', level: 80 },
      { name: 'Rust', level: 70 },
    ],
  },
  {
    name: 'Frontend',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'HTML5 / CSS3', level: 95 },
      { name: 'WebSockets', level: 85 },
      { name: 'Canvas / SVG', level: 78 },
    ],
  },
  {
    name: 'Backend & DB',
    skills: [
      { name: 'Node.js', level: 92 },
      { name: 'PostgreSQL', level: 88 },
      { name: 'Redis', level: 85 },
      { name: 'GraphQL', level: 82 },
      { name: 'REST APIs', level: 95 },
    ],
  },
  {
    name: 'DevOps & Cloud',
    skills: [
      { name: 'Docker', level: 88 },
      { name: 'NGINX', level: 85 },
      { name: 'GitHub Actions', level: 90 },
      { name: 'CI/CD Pipelines', level: 88 },
      { name: 'Linux / Shell', level: 85 },
    ],
  },
  {
    name: 'Integrations',
    skills: [
      { name: 'Stripe', level: 85 },
      { name: 'Razorpay', level: 82 },
      { name: 'Telegram API', level: 90 },
      { name: 'Discord API', level: 88 },
      { name: 'OpenAI API', level: 80 },
    ],
  },
];

function SkillBar({ name, level }: { name: string; level: number }) {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal">
      <div className="flex justify-between mb-2">
        <span className="text-sm text-foreground/70">{name}</span>
        <span className="text-sm text-cyan font-mono">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full rounded-full skill-bar-fill"
          style={{
            width: `${level}%`,
            background: level >= 90
              ? 'linear-gradient(90deg, #00d4ff, #00ff88)'
              : level >= 80
              ? 'linear-gradient(90deg, #00d4ff, #7c3aed)'
              : 'linear-gradient(90deg, #7c3aed, #00d4ff)',
          }}
        />
      </div>
    </div>
  );
}

export default function TechStackPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Tech Stack"
          title="Tools of the Trade"
          subtitle="A comprehensive toolkit built over 3+ years of production engineering."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {categories.map((cat) => {
            const ref = useScrollReveal();
            return (
              <div key={cat.name} ref={ref} className="reveal">
                <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-3" style={{ fontFamily: 'Syne, sans-serif' }}>
                  <span className="w-2 h-2 rounded-full bg-cyan" />
                  {cat.name}
                </h3>
                <div className="space-y-4">
                  {cat.skills.map((skill) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} />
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
