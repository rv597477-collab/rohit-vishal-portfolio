'use client';
import { useState, useRef, useEffect, FormEvent } from 'react';

interface Message {
  role: 'user' | 'bot';
  content: string;
}

const responses: Record<string, string> = {
  'hello': 'Hey there! I\'m Rohit\'s AI assistant. Ask me anything about his skills, services, or experience.',
  'hi': 'Hello! Welcome. I can tell you about Rohit\'s projects, tech stack, services, and more. What would you like to know?',
  'skills': 'Rohit is proficient in JavaScript (95%), TypeScript (90%), Python (88%), Go (80%), Rust (70%), and PHP 8 (85%). He also works extensively with React, Next.js, Docker, Redis, and NGINX.',
  'services': 'Rohit offers: Full-Stack Development, AI & Automation Systems, Cloud Architecture, API Engineering, DevOps & CI/CD, and Data Analytics Dashboards. All built to enterprise-grade standards.',
  'experience': 'Rohit has 3+ years of experience, has delivered 20+ projects for 15+ clients with a 100% delivery rate. He specializes in building scalable production systems.',
  'projects': 'Notable projects include: Enterprise Analytics Dashboard, AI Bot Network (50K+ concurrent sessions), Payment Gateway System (Stripe/Razorpay), Cloud Deployment Platform, and Workflow Automation Engine.',
  'contact': 'You can reach Rohit at:\n- Email: rohitvishal76@gmail.com\n- Telegram: @rohitvishal9\n- Instagram: @niyaalwayshere\n- Channel: @OwnerxD_699',
  'location': 'Rohit is based in Gujarat, India. He works with clients globally.',
  'age': 'Rohit is 20 years old — a self-taught systems architect building production-grade digital infrastructure.',
  'stack': 'The tech stack includes: JS, TS, Python, Go, Rust, PHP 8, Docker, Redis, WebSockets, NGINX, GitHub Actions, CI/CD, Stripe, Razorpay, GraphQL, and REST APIs.',
  'pricing': 'Pricing depends on the project scope and complexity. Reach out via the contact page or email rohitvishal76@gmail.com for a custom quote.',
  'about': 'Rohit Vishal is a 20-year-old self-taught systems architect from Gujarat, India. He builds production-grade digital infrastructure — from SaaS platforms to AI bot networks. Logic-first. Build-fast. Ship relentlessly.',
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const [key, value] of Object.entries(responses)) {
    if (lower.includes(key)) return value;
  }
  return 'Great question! While I may not have the exact answer, you can reach Rohit directly at rohitvishal76@gmail.com or via Telegram @rohitvishal9. He\'d be happy to discuss this with you.';
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', content: 'Welcome to Rohit\'s AI assistant. Ask me about skills, services, projects, experience, contact info, or anything else!' },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, { role: 'bot', content: getBotResponse(userMsg) }]);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <div className="min-h-screen pt-20 flex flex-col">
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full px-4">
        {/* Header */}
        <div className="py-6 border-b border-white/5">
          <h1 className="text-2xl font-extrabold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>AI Chat Assistant</h1>
          <p className="text-xs text-foreground/40 mt-1">Powered by Rohit&apos;s knowledge base</p>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-2 h-2 rounded-full bg-green animate-pulse" />
            <span className="text-xs text-green">Online</span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto py-6 space-y-4 min-h-[60vh]">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-5 py-3 text-sm ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-r from-cyan/20 to-violet/20 text-foreground'
                    : 'glass text-foreground/80'
                }`}
              >
                <div className="text-xs mb-1 text-foreground/30">
                  {msg.role === 'user' ? 'You' : 'RV Assistant'}
                </div>
                <div className="whitespace-pre-line leading-relaxed">{msg.content}</div>
              </div>
            </div>
          ))}

          {typing && (
            <div className="flex justify-start">
              <div className="glass rounded-2xl px-5 py-3">
                <div className="text-xs mb-1 text-foreground/30">RV Assistant</div>
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan animate-bounce" style={{ animationDelay: '0s' }} />
                  <span className="w-2 h-2 rounded-full bg-cyan animate-bounce" style={{ animationDelay: '0.15s' }} />
                  <span className="w-2 h-2 rounded-full bg-cyan animate-bounce" style={{ animationDelay: '0.3s' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="py-4 border-t border-white/5">
          <form onSubmit={handleSend} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-cyan/50 transition-colors duration-300"
              placeholder="Ask about skills, projects, services..."
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan to-violet text-background font-semibold text-sm hover:shadow-lg hover:shadow-cyan/25 transition-all duration-300"
            >
              Send
            </button>
          </form>
          <div className="flex gap-2 mt-3 flex-wrap">
            {['Skills', 'Services', 'Projects', 'Contact', 'About'].map((q) => (
              <button
                key={q}
                onClick={() => { setInput(q); }}
                className="text-xs px-3 py-1.5 rounded-full glass text-foreground/40 hover:text-cyan transition-colors duration-300"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
