import { ArrowUpRight } from 'lucide-react';
import { CLUB_LOGO_PATH } from '../data/clubData';

interface FooterProps {
  onOpenRegister: () => void;
  onOpenInstitutes: () => void;
}

export function Footer({ onOpenRegister, onOpenInstitutes }: FooterProps) {
  return (
    <footer className="border-t border-sky-400/15 bg-[#030712] pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Club Crest Spotlight Card (inspired by reference spotlight) */}
        <div className="mb-12 rounded-2xl border border-sky-400/25 bg-gradient-to-r from-[#071530] via-[#0a224a] to-[#071530] p-6 shadow-[0_16px_40px_rgba(0,0,0,0.5)] sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <img
                src={CLUB_LOGO_PATH}
                alt="ACCMC Crest"
                referrerPolicy="no-referrer"
                className="h-16 w-16 shrink-0 rounded-full object-contain ring-2 ring-sky-300/40 shadow-lg"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">
                  Discipline · Elegance · Proof
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                  Adamjee Cantonment College Mathematics Club
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-slate-300">
                  Dedicated to building analytical confidence, Olympiad excellence, and a thriving community of young mathematicians across Dhaka Cantonment.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenRegister}
              className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-xl bg-[#0d5191] px-5 py-3 text-sm font-semibold text-white ring-1 ring-sky-300/40 transition-colors hover:bg-[#1565b3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span>Become a Member</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Footer Links Columns */}
        <div className="grid grid-cols-1 gap-8 border-b border-sky-400/15 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={CLUB_LOGO_PATH}
                alt="Adamjee Cantonment College Mathematics Club"
                referrerPolicy="no-referrer"
                className="h-10 w-10 rounded-full object-contain ring-1 ring-sky-300/35"
              />
              <span className="font-display text-lg font-bold text-white">
                ACCMC
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
              Official student-run academic organization under the Department of Mathematics, Adamjee Cantonment College, Dhaka-1206.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-sky-300">
              Navigation
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a href="#top" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="transition-colors hover:text-white">
                  How to Join
                </a>
              </li>
              <li>
                <a href="#segments" className="transition-colors hover:text-white">
                  Olympiad Segments
                </a>
              </li>
              <li>
                <a href="#challenge" className="transition-colors hover:text-white">
                  Weekly Challenge
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-sky-300">
              Resources &amp; Access
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="transition-colors hover:text-white"
                >
                  Online Membership &amp; Olympiad Registration
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenInstitutes}
                  className="transition-colors hover:text-white"
                >
                  Eligible Colleges List
                </button>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-white">
                  Rules &amp; FAQ
                </a>
              </li>
              <li>
                <a href="#contact-location" className="transition-colors hover:text-white">
                  Campus Directions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Adamjee Cantonment College Mathematics Club. All rights reserved.
          </p>
          <p>Dhaka Cantonment, Dhaka-1206 · Bangladesh</p>
        </div>
      </div>
    </footer>
  );
}
