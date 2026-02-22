'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { allRoutes, mainNavRoutes } from '@/lib/navigation';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [closing, setClosing] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setClosing(false);
  }, [pathname]);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setMenuOpen(false);
      setClosing(false);
    }, 400);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass py-3' : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg glass flex items-center justify-center group-hover:glow-cyan transition-all duration-300">
              <span className="gradient-text font-bold text-lg" style={{ fontFamily: 'Syne, sans-serif' }}>RV</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {mainNavRoutes.map((route) => (
              <Link
                key={route.path}
                href={route.path}
                className={`nav-link text-sm tracking-wide transition-colors duration-300 ${
                  pathname === route.path ? 'text-cyan' : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                {route.name}
              </Link>
            ))}
          </div>

          <button
            onClick={() => (menuOpen ? handleClose() : setMenuOpen(true))}
            className="relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-[60]"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-[1.5px] bg-foreground transition-all duration-300 ${
                menuOpen ? 'rotate-45 translate-y-[3.75px]' : ''
              }`}
            />
            <span
              className={`block w-6 h-[1.5px] bg-foreground transition-all duration-300 ${
                menuOpen ? '-rotate-45 -translate-y-[3.75px]' : ''
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Full-screen overlay menu */}
      {menuOpen && (
        <div
          className={`fixed inset-0 z-[55] bg-background/95 backdrop-blur-xl ${
            closing ? 'menu-slide-out' : 'menu-slide-in'
          }`}
        >
          <div className="h-full flex items-center justify-center">
            <div className="max-w-5xl mx-auto px-6 w-full">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-1">
                {allRoutes.map((route, i) => (
                  <Link
                    key={route.path}
                    href={route.path}
                    onClick={handleClose}
                    className="group py-2 block"
                    style={{
                      opacity: closing ? 0 : 1,
                      transform: closing ? 'translateY(10px)' : 'translateY(0)',
                      animation: closing ? 'none' : `fadeInUp 0.4s ease-out ${i * 0.03}s both`,
                    }}
                  >
                    <span className="text-foreground/30 text-xs font-mono">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`block text-base font-semibold transition-colors duration-300 ${
                        pathname === route.path
                          ? 'gradient-text'
                          : 'text-foreground/70 group-hover:text-cyan'
                      }`}
                      style={{ fontFamily: 'Syne, sans-serif' }}
                    >
                      {route.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
