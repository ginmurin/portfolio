import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { scrollToTarget } from '../hooks/useSmoothScroll';

interface NavbarProps {
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('about');

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          setScrolled(scrollY > 20);

          // Calculate total document progress
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (docHeight > 0) {
            const progress = Math.min(1, Math.max(0, scrollY / docHeight));
            setScrollProgress(progress);
          }

          // Active section observation
          const sectionIds = ['about', 'skills', 'projects', 'experience', 'achievements', 'contact'];
          const viewportMiddle = scrollY + 160;

          for (let i = sectionIds.length - 1; i >= 0; i--) {
            const el = document.getElementById(sectionIds[i]);
            if (el && el.offsetTop <= viewportMiddle) {
              setActiveSection(sectionIds[i]);
              break;
            }
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Overview', href: '#about', id: 'about', code: '01' },
    { label: 'Capabilities', href: '#skills', id: 'skills', code: '02' },
    { label: 'Flagships', href: '#projects', id: 'projects', code: '03' },
    { label: 'Record', href: '#experience', id: 'experience', code: '04' },
    { label: 'Honors', href: '#achievements', id: 'achievements', code: '05' },
    { label: 'Contact', href: '#contact', id: 'contact', code: '06' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollToTarget(href);
  };

  const activeLink = navLinks.find((l) => l.id === activeSection) || navLinks[0];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0e0f12]/95 backdrop-blur-md border-b border-[#23252e] py-3.5'
          : 'bg-[#0e0f12] border-b border-[#1c1e26] py-4'
      }`}
    >
      {/* Top Hairline Scroll Progress Beam */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-200 transition-transform duration-75 will-change-transform"
          style={{
            transform: `scaleX(${scrollProgress})`,
            transformOrigin: 'left',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 lg:gap-4">
          {/* Masthead Monogram / Name */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(0);
            }}
            className="group flex items-baseline gap-2 shrink-0"
          >
            <span className="font-editorial text-lg tracking-normal font-semibold text-zinc-100 group-hover:text-amber-400 transition-colors whitespace-nowrap">
              John Emmanuel Sevilla
            </span>

            {/* Active Section Telemetry Tag (Extra Large screens only to ensure zero navbar crowding) */}
            <span className="hidden xl:inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400 ml-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span>SEC {activeLink.code} // {activeLink.label.toUpperCase()}</span>
            </span>
          </a>

          {/* Desktop Navigation Links (Visible on Large Desktops >= 1024px) */}
          <nav className="hidden lg:flex items-center gap-4 lg:gap-5 text-xs text-zinc-400">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`transition-colors tracking-wide py-1 whitespace-nowrap relative flex items-center gap-1 ${
                    isActive
                      ? 'text-amber-400 font-medium'
                      : 'hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <span className="w-1 h-1 rounded-full bg-amber-400 inline-block mr-0.5" />
                  )}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Direct Links (Visible on Large Desktops >= 1024px) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-1.5 rounded border border-zinc-800 hover:border-zinc-700 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 transition-colors flex items-center justify-center cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-zinc-500" />
              )}
            </button>

            <a
              href="https://github.com/ginmurin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-100 transition-colors px-2 py-1 font-mono"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-500" />
            </a>

            <button
              onClick={onOpenContact}
              className="text-xs px-3 py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/80 transition-colors whitespace-nowrap cursor-pointer hover:border-amber-500/40"
            >
              Get in Touch
            </button>
          </div>

          {/* Mobile & Tablet Menu Controls (< 1024px) */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-1.5 rounded border border-zinc-800 text-zinc-400 hover:text-zinc-100 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-zinc-500" />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-zinc-400 hover:text-zinc-100 cursor-pointer"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#23252e] bg-[#0e0f12] px-4 pt-3 pb-5 space-y-3">
          <div className="text-[11px] uppercase tracking-wider text-zinc-500 pb-2 border-b border-zinc-900 flex items-center justify-between font-mono">
            <span>Navigation Index</span>
            <span className="text-amber-400">SEC {activeLink.code}</span>
          </div>
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block text-sm py-1 transition-colors ${
                  isActive ? 'text-amber-400 font-medium' : 'text-zinc-300 hover:text-zinc-100'
                }`}
              >
                <span className="font-mono text-xs text-zinc-500 mr-2">{link.code}</span>
                {link.label}
              </a>
            );
          })}
          <div className="pt-3 border-t border-zinc-900 flex items-center justify-between">
            <a
              href="https://github.com/ginmurin"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-zinc-400 flex items-center gap-1"
            >
              <span>github.com/ginmurin</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-500" />
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="text-xs px-3 py-1.5 rounded bg-zinc-800 text-zinc-200 border border-zinc-700"
            >
              Get in Touch
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
