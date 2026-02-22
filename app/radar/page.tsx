'use client';
import { useEffect, useRef, useState } from 'react';

const skills = [
  { name: 'Frontend', value: 95 },
  { name: 'Backend', value: 90 },
  { name: 'DevOps', value: 85 },
  { name: 'AI/ML', value: 92 },
  { name: 'Architecture', value: 95 },
  { name: 'Automation', value: 88 },
  { name: 'Cloud', value: 80 },
  { name: 'Security', value: 78 },
];

export default function RadarPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 2000;

    const animate = () => {
      const elapsed = Date.now() - start;
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(eased);
      if (p < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const size = Math.min(600, window.innerWidth - 40);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const maxR = size * 0.38;
    const sides = skills.length;
    const angleStep = (Math.PI * 2) / sides;
    const startAngle = -Math.PI / 2;

    ctx.clearRect(0, 0, size, size);

    // Grid layers
    for (let layer = 1; layer <= 5; layer++) {
      const r = (maxR / 5) * layer;
      ctx.beginPath();
      for (let i = 0; i <= sides; i++) {
        const angle = startAngle + i * angleStep;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.03 + layer * 0.01})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Axis lines
    for (let i = 0; i < sides; i++) {
      const angle = startAngle + i * angleStep;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + maxR * Math.cos(angle), cy + maxR * Math.sin(angle));
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Data polygon
    ctx.beginPath();
    for (let i = 0; i <= sides; i++) {
      const idx = i % sides;
      const angle = startAngle + idx * angleStep;
      const r = (skills[idx].value / 100) * maxR * progress;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();

    // Fill
    const gradient = ctx.createLinearGradient(cx - maxR, cy - maxR, cx + maxR, cy + maxR);
    gradient.addColorStop(0, 'rgba(0, 212, 255, 0.15)');
    gradient.addColorStop(1, 'rgba(124, 58, 237, 0.15)');
    ctx.fillStyle = gradient;
    ctx.fill();

    // Stroke
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.6)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Data points
    for (let i = 0; i < sides; i++) {
      const angle = startAngle + i * angleStep;
      const r = (skills[i].value / 100) * maxR * progress;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);

      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#00d4ff';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 212, 255, 0.2)';
      ctx.fill();
    }

    // Labels
    ctx.font = '13px "Syne", sans-serif';
    ctx.textAlign = 'center';
    for (let i = 0; i < sides; i++) {
      const angle = startAngle + i * angleStep;
      const labelR = maxR + 30;
      const x = cx + labelR * Math.cos(angle);
      const y = cy + labelR * Math.sin(angle);

      ctx.fillStyle = 'rgba(240, 244, 255, 0.7)';
      ctx.fillText(skills[i].name, x, y);

      ctx.font = '11px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#00d4ff';
      ctx.fillText(`${Math.round(skills[i].value * progress)}%`, x, y + 16);
      ctx.font = '13px "Syne", sans-serif';
    }
  }, [progress]);

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-cyan text-xs tracking-[0.3em] uppercase font-mono">Skill Analysis</span>
        <h1 className="mt-3 text-4xl md:text-5xl font-extrabold gradient-text mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
          Competency Radar
        </h1>
        <p className="text-foreground/50 max-w-xl mx-auto text-sm leading-relaxed mb-16">
          A visual representation of core competencies across key engineering domains.
        </p>

        <div className="flex justify-center">
          <canvas ref={canvasRef} />
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map((skill) => (
            <div key={skill.name} className="glass glass-hover rounded-xl p-4 text-center">
              <div className="text-2xl font-bold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>
                {Math.round(skill.value * progress)}%
              </div>
              <div className="text-xs text-foreground/40 mt-1">{skill.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
