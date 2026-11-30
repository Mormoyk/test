import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLUB_LOGO_PATH } from '../data/clubData';

interface NavbarProps {
  onOpenRegister: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'How to Join', href: '#how-it-works' },
  { label: 'Segments', href: '#segments' },
  { label: 'Challenge', href: '#challenge' },
  { label: 'Contact', href: '#contact-location' },
];

export function Navbar({ onOpenRegister }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#0d5191] via-sky-400 to-white shadow-[0_0_16px_rgba(56,189,248,0.85)]"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'border-b border-sky-400/25 bg-[#040a18]/92 shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-xl'
            : 'border-b border-sky-400/15 bg-[#050d20]/75 backdrop-blur-lg'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-3 whitespace-nowrap text-lg font-extrabold tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg"
          >
            <img
              src={CLUB_LOGO_PATH}
              alt="Adamjee Cantonment College Mathematics Club Logo"
              referrerPolicy="no-referrer"
              className="h-10 w-10 rounded-full object-contain ring-1 ring-sky-300/35 shadow-md"
            />
            <span className="font-display whitespace-nowrap">ACCMC</span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap shrink-0 py-1 text-sm font-medium text-slate-300 transition-colors hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-sky-400 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onOpenRegister}
              className="hidden sm:inline-flex whitespace-nowrap shrink-0 items-center justify-center rounded-lg bg-[#0d5191] px-4 py-2 text-sm font-semibold text-white ring-1 ring-sky-300/35 shadow-[0_6px_20px_rgba(13,81,145,0.45)] transition-all duration-200 hover:bg-[#1565b3] hover:shadow-[0_8px_24px_rgba(56,189,248,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              Join Club
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-950/50 text-slate-100 transition-colors hover:bg-sky-900/60 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-sky-400/15 bg-[#050d21]/98 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-sky-900/40 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenRegister();
                }}
                className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-[#0d5191] px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-sky-300/30 hover:bg-[#1565b3]"
              >
                Join Club
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
