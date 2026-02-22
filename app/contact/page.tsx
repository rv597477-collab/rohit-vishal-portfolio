'use client';
import { useState, FormEvent } from 'react';
import SectionHeading from '@/components/SectionHeading';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      const existing = JSON.parse(localStorage.getItem('rv_contacts') || '[]');
      existing.push({ ...formData, timestamp: new Date().toISOString() });
      localStorage.setItem('rv_contacts', JSON.stringify(existing));
      setSending(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const contactInfo = [
    { label: 'Email', value: 'rohitvishal76@gmail.com', href: 'mailto:rohitvishal76@gmail.com', icon: '✉' },
    { label: 'Telegram', value: '@rohitvishal9', href: 'https://t.me/rohitvishal9', icon: '✈' },
    { label: 'Instagram', value: '@niyaalwayshere', href: 'https://instagram.com/niyaalwayshere', icon: '◐' },
    { label: 'Channel', value: '@OwnerxD_699', href: 'https://t.me/OwnerxD_699', icon: '▶' },
    { label: 'Location', value: 'Gujarat, India', href: '#', icon: '◉' },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Contact"
          title="Let's Connect"
          subtitle="Have a project in mind? Let's discuss how I can engineer a solution for you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-8" style={{ fontFamily: 'Syne, sans-serif' }}>
              Direct Contact
            </h3>
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="glass glass-hover rounded-xl p-5 flex items-center gap-4 group transition-all duration-300 block"
                >
                  <div className="w-12 h-12 rounded-lg glass flex items-center justify-center text-cyan text-xl group-hover:glow-cyan transition-all duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-xs text-foreground/30 uppercase tracking-wider">{info.label}</div>
                    <div className="text-sm text-foreground/70 group-hover:text-cyan transition-colors duration-300">{info.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="glass rounded-2xl p-8">
            <h3 className="text-xl font-bold text-foreground mb-8" style={{ fontFamily: 'Syne, sans-serif' }}>
              Send a Message
            </h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in-up">
                <div className="w-16 h-16 rounded-full bg-green/10 flex items-center justify-center mb-4">
                  <span className="text-green text-2xl">&#x2713;</span>
                </div>
                <h4 className="text-lg font-bold text-foreground" style={{ fontFamily: 'Syne, sans-serif' }}>Message Sent!</h4>
                <p className="text-sm text-foreground/40 mt-2">Thank you for reaching out. I&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs text-foreground/40 uppercase tracking-wider mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-cyan/50 transition-colors duration-300"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs text-foreground/40 uppercase tracking-wider mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-cyan/50 transition-colors duration-300"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs text-foreground/40 uppercase tracking-wider mb-2">Subject</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-cyan/50 transition-colors duration-300"
                    placeholder="Project inquiry"
                  />
                </div>
                <div>
                  <label className="block text-xs text-foreground/40 uppercase tracking-wider mb-2">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-cyan/50 transition-colors duration-300 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-3.5 rounded-lg bg-gradient-to-r from-cyan to-violet text-background font-semibold text-sm tracking-wide hover:shadow-lg hover:shadow-cyan/25 transition-all duration-300 disabled:opacity-50"
                >
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
