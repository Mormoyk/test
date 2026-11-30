import { useEffect, useState } from 'react';
import { ArrowRight, ChevronRight, Clock, School, Trophy, UserPlus } from 'lucide-react';
import { CLUB_LOGO_PATH, ELIGIBLE_COLLEGES, OLYMPIAD_TARGET_ISO } from '../data/clubData';
import { HeroWaveCanvas } from './HeroWaveCanvas';

interface HeroSectionProps {
  onOpenRegister: () => void;
  onOpenInstitutes: () => void;
}

interface TimeRemaining {
  days: string;
  hours: string;
  mins: string;
  secs: string;
}

function getTimeRemaining(targetIso: string): TimeRemaining {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  };
}

export function HeroSection({ onOpenRegister, onOpenInstitutes }: HeroSectionProps) {
  const [countdown, setCountdown] = useState<TimeRemaining>(() =>
    getTimeRemaining(OLYMPIAD_TARGET_ISO)
  );
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown(getTimeRemaining(OLYMPIAD_TARGET_ISO));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[calc(100vh-68px)] items-center overflow-hidden py-12 lg:py-16"
      style={{
        background:
          'radial-gradient(ellipse 75% 65% at 78% 46%, rgba(13, 81, 145, 0.55) 0%, rgba(11, 46, 102, 0.30) 45%, transparent 74%), radial-gradient(ellipse 80% 55% at 18% 95%, rgba(29, 78, 216, 0.36) 0%, transparent 70%), linear-gradient(165deg, #030712 0%, #061024 44%, #091d42 78%, #0d366d 100%)',
      }}
    >
      {/* Dot Matrix + Animated Wave Ribbons + Atmospheric Glows */}
      <div className="hero-dot-matrix pointer-events-none absolute -inset-10 z-0 opacity-45" aria-hidden="true" />
      <HeroWaveCanvas />
      <div
        className="pointer-events-none absolute -top-28 -left-28 z-0 h-[420px] w-[420px] rounded-full bg-blue-600/25 blur-[80px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 -bottom-32 z-0 h-[460px] w-[460px] rounded-full bg-sky-500/20 blur-[85px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-20 bg-gradient-to-b from-transparent to-[#040916]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Kinetic Typography, Journey Strip & Primary Actions */}
          <div className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
            <div className="mb-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-sky-200/90 lg:justify-start">
              <span className="font-semibold text-sky-300">Adamjee Cantonment College</span>
              <span aria-hidden="true" className="text-sky-400/60">·</span>
              <span>Dhaka Cantonment</span>
              <span aria-hidden="true" className="text-sky-400/60">·</span>
              <span>Math Olympiad 11–12 Dec 2026</span>
            </div>

            <h1
              className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4rem] leading-[1.02]"
              style={{ textWrap: 'balance' }}
            >
              <span className="hero-title-shimmer block">Adamjee Cantonment</span>
              <span className="mt-1 inline-flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <span>Mathematics Club</span>
                <span className="inline-flex items-center rounded-xl bg-gradient-to-br from-[#1d70b8] to-[#0a3c70] px-3 py-1 text-2xl font-bold text-white ring-1 ring-sky-300/40 shadow-[0_10px_28px_rgba(13,81,145,0.55)] sm:text-3xl">
                  2026
                </span>
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300 lg:mx-0 sm:text-[1.0625rem]">
              Cultivating analytical rigor, Olympiad problem-solving, and mathematical leadership for{' '}
              <strong className="font-semibold text-white">Class XI, Class XII &amp; A-Level</strong>{' '}
              students through weekly seminars, team relays, and annual carnivals.
            </p>
            <p className="mt-2 text-sm font-semibold text-sky-300">
              Online Registration Deadline: 5th December 2026 · Free Entry for Verified Students
            </p>

            {/* 4-Step Inline Journey Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-xs font-medium text-slate-200 lg:justify-start">
              <span className="inline-flex items-center gap-1.5 text-sky-200">
                <UserPlus className="h-3.5 w-3.5 text-sky-400" />
                1. Join Club
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-sky-500/70" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">2. Weekly Circles</span>
              <ChevronRight className="h-3.5 w-3.5 text-sky-500/70" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">3. Compete in Segments</span>
              <ChevronRight className="h-3.5 w-3.5 text-sky-500/70" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-sky-200">
                4. Get Entry Pass
              </span>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="btn-beam-wrap">
                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-[10.5px] bg-[#091c3a] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0d2852] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <UserPlus className="h-4 w-4 text-sky-300" />
                  <span>Register Now</span>
                  <ArrowRight className="h-4 w-4 text-sky-300" />
                </button>
              </span>

              <a
                href="#segments"
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-950/50 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-sky-300/60 hover:bg-sky-900/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Trophy className="h-4 w-4 text-sky-400" />
                <span>Browse Segments</span>
              </a>

              <button
                type="button"
                onClick={onOpenInstitutes}
                className="inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-xl border border-sky-400/25 bg-slate-900/60 px-4 py-3 text-sm font-medium text-sky-100 backdrop-blur-md transition-all hover:border-sky-300/55 hover:bg-sky-950/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <School className="h-4 w-4 text-sky-400" />
                <span>Eligible Colleges ({ELIGIBLE_COLLEGES.length})</span>
              </button>
            </div>
          </div>

          {/* Right Column: Large Circular ACCMC Logo Stage with Blue Glow */}
          <div className="order-1 flex items-center justify-center lg:order-2 lg:col-span-5">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative flex items-center justify-center p-6 sm:p-8"
              style={{ perspective: '1000px' }}
            >
              <div
                className="hero-blue-shade pointer-events-none absolute h-[320px] w-[320px] rounded-full sm:h-[410px] sm:w-[410px]"
                aria-hidden="true"
              />
              <div
                className="hero-blue-pulse pointer-events-none absolute h-[290px] w-[290px] rounded-full sm:h-[370px] sm:w-[370px]"
                aria-hidden="true"
              />
              <div
                className="hero-blue-pulse hero-blue-pulse-delay pointer-events-none absolute h-[290px] w-[290px] rounded-full sm:h-[370px] sm:w-[370px]"
                aria-hidden="true"
              />

              <div
                className="relative z-10 transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >
                {!imgError ? (
                  <img
                    src={CLUB_LOGO_PATH}
                    alt="Adamjee Cantonment College Mathematics Club Official Crest"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-60 w-60 rounded-full object-contain drop-shadow-[0_22px_50px_rgba(13,81,145,0.75)] ring-2 ring-sky-300/35 sm:h-76 sm:w-76 lg:h-[330px] lg:w-[330px]"
                  />
                ) : (
                  <div className="flex h-64 w-64 flex-col items-center justify-center rounded-full border-4 border-sky-400/50 bg-[#0d5191] text-center shadow-2xl sm:h-80 sm:w-80">
                    <span className="font-display text-3xl font-extrabold text-white">ACCMC</span>
                    <span className="mt-1 text-xs font-medium text-sky-100">
                      Mathematics Club
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Bottom HUD: Live Countdown + 4 Quantitative Metrics */}
        <div className="mt-12 rounded-2xl border border-sky-400/20 bg-[#061229]/80 p-5 shadow-[0_18px_48px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-6">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Countdown */}
            <div className="lg:col-span-6">
              <div className="mb-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-200 lg:justify-start">
                <Clock className="h-3.5 w-3.5 text-sky-400" />
                <span>Countdown to Olympiad Kickoff · 11 December 2026</span>
              </div>
              <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                {[
                  { label: 'Days', value: countdown.days },
                  { label: 'Hours', value: countdown.hours },
                  { label: 'Mins', value: countdown.mins },
                  { label: 'Secs', value: countdown.secs },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl border border-sky-400/20 bg-[#0a1b3d]/85 px-2 py-3 text-center"
                  >
                    <div className="font-mono-nums text-2xl font-bold leading-none text-white sm:text-3xl">
                      {unit.value}
                    </div>
                    <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-300/80">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Key Club Metrics */}
            <div className="grid grid-cols-2 gap-4 border-t border-sky-400/15 pt-5 text-center sm:grid-cols-4 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <div>
                <div className="font-mono-nums text-2xl font-bold text-white sm:text-3xl">6+</div>
                <div className="mt-1 text-xs text-slate-300">Flagship Segments</div>
              </div>
              <div>
                <div className="font-mono-nums text-2xl font-bold text-white sm:text-3xl">650+</div>
                <div className="mt-1 text-xs text-slate-300">Active Members</div>
              </div>
              <div>
                <div className="font-mono-nums text-2xl font-bold text-white sm:text-3xl">45+</div>
                <div className="mt-1 text-xs text-slate-300">National Awards</div>
              </div>
              <div>
                <div className="font-mono-nums text-2xl font-bold text-white sm:text-3xl">24</div>
                <div className="mt-1 text-xs text-slate-300">Invited Colleges</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
