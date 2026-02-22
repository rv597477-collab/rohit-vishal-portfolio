import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 mt-32">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg glass flex items-center justify-center">
                <span className="gradient-text font-bold text-lg" style={{ fontFamily: 'Syne, sans-serif' }}>RV</span>
              </div>
              <div>
                <p className="font-semibold text-foreground" style={{ fontFamily: 'Syne, sans-serif' }}>Rohit Vishal</p>
                <p className="text-xs text-foreground/40">Digital Systems Engineer</p>
              </div>
            </div>
            <p className="text-sm text-foreground/40 max-w-md leading-relaxed">
              Building production-grade digital infrastructure. Logic-first. Build-fast. Ship relentlessly.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground/60 mb-4 uppercase tracking-wider" style={{ fontFamily: 'Syne, sans-serif' }}>Navigate</h4>
            <div className="space-y-2">
              {[
                { name: 'About', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Projects', path: '/projects' },
                { name: 'Tech Stack', path: '/tech-stack' },
                { name: 'Contact', path: '/contact' },
              ].map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="block text-sm text-foreground/40 hover:text-cyan transition-colors duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground/60 mb-4 uppercase tracking-wider" style={{ fontFamily: 'Syne, sans-serif' }}>Connect</h4>
            <div className="space-y-2">
              <a href="mailto:rohitvishal76@gmail.com" className="block text-sm text-foreground/40 hover:text-cyan transition-colors duration-300">Email</a>
              <a href="https://t.me/rohitvishal9" target="_blank" rel="noopener noreferrer" className="block text-sm text-foreground/40 hover:text-cyan transition-colors duration-300">Telegram</a>
              <a href="https://instagram.com/niyaalwayshere" target="_blank" rel="noopener noreferrer" className="block text-sm text-foreground/40 hover:text-cyan transition-colors duration-300">Instagram</a>
              <a href="https://t.me/OwnerxD_699" target="_blank" rel="noopener noreferrer" className="block text-sm text-foreground/40 hover:text-cyan transition-colors duration-300">Channel</a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-foreground/30">
            &copy; {new Date().getFullYear()} Rohit Vishal. All systems operational.
          </p>
          <p className="text-xs text-foreground/20">
            Gujarat, India &mdash; Engineered with precision
          </p>
        </div>
      </div>
    </footer>
  );
}
