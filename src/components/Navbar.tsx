import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = ['Results', 'Work With Me', 'Philosophy', 'FAQ'];
const NAV_DELAYS = [100, 150, 200, 250];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* ── NAVBAR ── */}
      <nav 
        className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-300 ${
          scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10 shadow-lg py-3' : 'bg-transparent py-5'
        }`}
      >
        {/* LEFT — Wordmark */}
        <div
          className="animate-blur-fade-up flex flex-col"
          style={{ animationDelay: '0ms' }}
        >
          <span className="text-sm font-semibold text-white tracking-[0.15em] uppercase">
            MANAN VASA
          </span>
          <span className="text-xs font-light text-white/50 tracking-[0.05em]">
            Business Transformation Architect
          </span>
        </div>

        {/* CENTER — Desktop nav links (hidden below lg) */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/ /g, '-')}`}
              className="animate-blur-fade-up text-sm font-light text-white/70 hover:text-white transition-colors"
              style={{ animationDelay: `${NAV_DELAYS[i]}ms` }}
            >
              {link}
            </a>
          ))}
        </div>

        {/* RIGHT — Desktop CTA + phone (hidden below lg) */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="/apply.html"
            className="animate-blur-fade-up liquid-glass rounded-full px-5 py-2 text-sm font-medium text-white cursor-pointer no-underline"
            style={{ animationDelay: '300ms' }}
          >
            Apply for Cohort
          </a>

          <div className="w-px h-5 bg-white/20" />

          <span
            className="animate-blur-fade-up text-xs font-light text-white/50"
            style={{ animationDelay: '350ms' }}
          >
            +91 80970 10410
          </span>
        </div>

        {/* RIGHT — Mobile hamburger (visible below lg) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden animate-blur-fade-up liquid-glass w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
          style={{ animationDelay: '300ms' }}
          aria-label="Toggle menu"
        >
          <div className="relative w-5 h-5">
            <Menu
              size={20}
              className={`absolute inset-0 text-white transition-all duration-500 ${
                menuOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'
              }`}
            />
            <X
              size={20}
              className={`absolute inset-0 text-white transition-all duration-500 ${
                menuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
              }`}
            />
          </div>
        </button>
      </nav>

      {/* ── MOBILE MENU ── */}
      <div
        className={`lg:hidden fixed top-[72px] left-0 w-full z-40 transition-all duration-500 ease-out ${
          menuOpen ? 'mobile-menu-enter' : 'mobile-menu-exit'
        }`}
      >
        <div className="bg-black/90 backdrop-blur-lg border-t border-b border-white/10 px-4 py-3">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/ /g, '-')}`}
              className="block py-3 px-4 rounded-lg text-white/80 text-sm font-light hover:bg-white/5 transition-all"
              style={{
                transitionDelay: menuOpen ? `${i * 50}ms` : '0ms',
                transform: menuOpen ? 'translateX(0)' : 'translateX(-12px)',
                opacity: menuOpen ? 1 : 0,
              }}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}

          <div className="border-t border-white/10 mt-2 pt-3 pb-1">
            <a 
              href="/apply.html"
              className="liquid-glass rounded-full w-full block text-center py-3 text-white text-sm font-medium cursor-pointer no-underline"
            >
              Apply for Cohort
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
