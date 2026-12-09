import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color] duration-150 ease-out ${
        scrolled || mobileOpen
          ? 'bg-ink-bg/90 backdrop-blur-md border-b border-[#eef0f5]/[0.08]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          className="flex items-center gap-3 text-ink-text hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-400/50 rounded-md"
        >
          <span className="w-7 h-7 rounded-md bg-ink-card border border-[#eef0f5]/[0.1] flex items-center justify-center font-mono text-xs font-medium text-ink-text">
            P
          </span>
          <span className="text-[15px] font-medium tracking-[-0.01em]">
            Pratik Chandra Thakur
          </span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="text-sm text-ink-secondary hover:text-ink-text transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-400/50 rounded px-1 py-1"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/Pratik_Chandra_Thakur_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 px-4 rounded-lg bg-ink-raised border border-[#eef0f5]/[0.08] text-sm font-medium text-ink-text hover:bg-[#222735] transition-colors duration-150 inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-400/50"
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden h-9 w-9 rounded-lg bg-ink-card border border-[#eef0f5]/[0.08] flex items-center justify-center text-ink-secondary hover:text-ink-text transition-colors duration-150"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-4 h-4" strokeWidth={1.5} /> : <Menu className="w-4 h-4" strokeWidth={1.5} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#eef0f5]/[0.08] bg-ink-bg px-6 py-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block h-10 leading-10 text-sm text-ink-secondary hover:text-ink-text transition-colors duration-150"
            >
              {item.name}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="/Pratik_Chandra_Thakur_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="h-10 px-4 rounded-lg bg-ink-raised border border-[#eef0f5]/[0.08] text-sm font-medium text-ink-text inline-flex items-center"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
