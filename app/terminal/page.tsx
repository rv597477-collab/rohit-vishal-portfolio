'use client';
import { useState, useRef, useEffect, KeyboardEvent } from 'react';

interface Line {
  type: 'input' | 'output';
  content: string;
}

const commands: Record<string, string> = {
  help: `Available commands:
  help       - Show this help message
  whoami     - About Rohit Vishal
  skills     - List technical skills
  services   - Available services
  contact    - Contact information
  projects   - Notable projects
  stack      - Tech stack overview
  clear      - Clear terminal
  date       - Current date
  uptime     - System uptime
  neofetch   - System info`,

  whoami: `╔══════════════════════════════════════╗
║  Rohit Vishal                        ║
║  Age: 20 | Gujarat, India            ║
║  Role: Digital Systems Engineer      ║
║  Status: Building the future         ║
╚══════════════════════════════════════╝

Self-taught systems architect who builds
production-grade digital infrastructure.
Logic-first. Build-fast. Ship relentlessly.`,

  skills: `>> Technical Skills
──────────────────────────────
 JavaScript    ████████████████████ 95%
 TypeScript    ██████████████████── 90%
 Python        █████████████████─── 88%
 PHP 8         █████████████████─── 85%
 Go            ████████████████──── 80%
 Rust          ██████████████────── 70%
──────────────────────────────`,

  services: `>> Services Offered
──────────────────────────────
 [1] Full-Stack Development
 [2] AI & Automation Systems
 [3] Cloud Architecture
 [4] API Engineering
 [5] DevOps & CI/CD
 [6] Data Analytics Dashboards
──────────────────────────────
 All built to enterprise-grade standards.`,

  contact: `>> Contact Information
──────────────────────────────
 Email:     rohitvishal76@gmail.com
 Telegram:  @rohitvishal9
 Instagram: @niyaalwayshere
 Channel:   @OwnerxD_699
 Location:  Gujarat, India
──────────────────────────────`,

  projects: `>> Notable Projects
──────────────────────────────
 [LIVE] Enterprise Analytics Dashboard
 [LIVE] AI Bot Network (50K+ sessions)
 [LIVE] Payment Gateway System
 [LIVE] Cloud Deployment Platform
 [LIVE] Workflow Automation Engine
 [DEV]  AI Content Generator
 [LIVE] E-Commerce Platform
 [LIVE] Infrastructure Monitor
──────────────────────────────`,

  stack: `>> Tech Stack
──────────────────────────────
 Languages:    JS, TS, Python, Go, Rust, PHP 8
 Frontend:     React, Next.js, Tailwind
 Backend:      Node.js, PostgreSQL, Redis
 DevOps:       Docker, NGINX, GitHub Actions
 APIs:         GraphQL, REST, WebSockets
 Payments:     Stripe, Razorpay
──────────────────────────────`,

  date: new Date().toUTCString(),

  uptime: `System uptime: 1095 days, 14 hours, 23 minutes
All services operational. 0 incidents in 90 days.`,

  neofetch: `       ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄        rv@systems
      ████████████████████       ──────────────
     ██░░░░░░░░░░░░░░░░░██      OS: RV Systems v3.0
    ██░░████████████████░░██     Host: Gujarat, India
   ██░░██            ██░░██     Kernel: Engineer-20
   ██░░██    ▄▄▄▄    ██░░██     Uptime: 3+ years
   ██░░██   ██████   ██░░██     Shell: rohit-bash
   ██░░██    ▀▀▀▀    ██░░██     Terminal: rv-term
   ██░░██            ██░░██     CPU: Logic @ 100%
    ██░░████████████████░░██     Memory: Unlimited
     ██░░░░░░░░░░░░░░░░░██      Disk: 20+ Projects
      ████████████████████
       ▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀        ████████████████`,
};

export default function TerminalPage() {
  const [lines, setLines] = useState<Line[]>([
    { type: 'output', content: 'RV Terminal v3.0 — Type "help" for commands.' },
    { type: 'output', content: '──────────────────────────────────────────' },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines: Line[] = [...lines, { type: 'input', content: `rv@systems:~$ ${cmd}` }];

    if (trimmed === 'clear') {
      setLines([
        { type: 'output', content: 'RV Terminal v3.0 — Type "help" for commands.' },
        { type: 'output', content: '──────────────────────────────────────────' },
      ]);
      return;
    }

    if (trimmed === '') {
      setLines(newLines);
      return;
    }

    const response = commands[trimmed];
    if (response) {
      newLines.push({ type: 'output', content: response });
    } else {
      newLines.push({ type: 'output', content: `Command not found: ${trimmed}. Type "help" for available commands.` });
    }

    setLines(newLines);
    setHistory(prev => [cmd, ...prev]);
    setHistoryIdx(-1);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIdx < history.length - 1) {
        const newIdx = historyIdx + 1;
        setHistoryIdx(newIdx);
        setInput(history[newIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const newIdx = historyIdx - 1;
        setHistoryIdx(newIdx);
        setInput(history[newIdx]);
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    }
  };

  return (
    <div className="min-h-screen pt-20 px-4 pb-8 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        {/* Terminal Window */}
        <div className="rounded-xl overflow-hidden border border-white/10">
          {/* Title bar */}
          <div className="bg-white/5 px-4 py-3 flex items-center gap-3">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green/70" />
            </div>
            <span className="text-xs text-foreground/30 ml-2 font-mono">rv@systems: ~/portfolio</span>
          </div>

          {/* Terminal body */}
          <div
            className="bg-[#0a0a0f] p-6 h-[70vh] overflow-y-auto font-mono text-sm"
            onClick={() => inputRef.current?.focus()}
          >
            {lines.map((line, i) => (
              <div
                key={i}
                className={`mb-1 whitespace-pre-wrap ${
                  line.type === 'input' ? 'text-green' : 'text-cyan/80'
                }`}
              >
                {line.content}
              </div>
            ))}

            {/* Input line */}
            <div className="flex items-center text-green">
              <span className="mr-2">rv@systems:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent outline-none text-green caret-cyan"
                autoFocus
                spellCheck={false}
              />
              <span className="w-2 h-5 bg-cyan animate-blink ml-0.5" />
            </div>
            <div ref={bottomRef} />
          </div>
        </div>
      </div>
    </div>
  );
}
