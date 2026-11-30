import { useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { MATH_SEGMENTS, MathSegment, SegmentCategory } from '../data/clubData';

interface SegmentsSectionProps {
  onSelectSegment: (segment: MathSegment) => void;
}

const CATEGORIES: SegmentCategory[] = [
  'All',
  'Olympiads',
  'Team Events',
  'Logic & Speed',
  'Workshops',
];

function SegmentMotifArt({ motif }: { motif: MathSegment['motif'] }) {
  return (
    <div className="relative h-44 w-full overflow-hidden border-b border-sky-400/15 bg-gradient-to-br from-[#081a38] via-[#0b2550] to-[#061229]">
      {/* Subtle geometric grid backdrop */}
      <svg
        className="absolute inset-0 h-full w-full opacity-35"
        viewBox="0 0 400 180"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${motif}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" stroke="#38bdf8" strokeOpacity="0.22" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="400" height="180" fill={`url(#grid-${motif})`} />

        {motif === 'euler' && (
          <>
            <circle cx="200" cy="90" r="56" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.7" />
            <circle cx="200" cy="90" r="34" stroke="#f59e0b" strokeWidth="1.2" strokeOpacity="0.6" strokeDasharray="4 4" />
            <polygon points="200,34 252,124 148,124" stroke="#e0f2fe" strokeWidth="1.6" fill="rgba(56,189,248,0.08)" />
            <line x1="200" y1="34" x2="200" y2="124" stroke="#7dd3fc" strokeWidth="1" strokeDasharray="3 3" />
          </>
        )}

        {motif === 'lattice' && (
          <>
            <path d="M70 90 L150 48 L250 132 L330 90" stroke="#38bdf8" strokeWidth="1.8" strokeOpacity="0.75" />
            <path d="M70 90 L150 132 L250 48 L330 90" stroke="#a3e635" strokeWidth="1.2" strokeOpacity="0.5" />
            {[
              [70, 90],
              [150, 48],
              [150, 132],
              [250, 48],
              [250, 132],
              [330, 90],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="6" fill="#0d5191" stroke="#e0f2fe" strokeWidth="1.6" />
            ))}
          </>
        )}

        {motif === 'cube' && (
          <>
            <g transform="translate(152,42)">
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={c * 32}
                    y={r * 32}
                    width="28"
                    height="28"
                    rx="4"
                    fill={
                      (r + c) % 4 === 0
                        ? 'rgba(249,115,22,0.35)'
                        : (r + c) % 4 === 1
                        ? 'rgba(56,189,248,0.35)'
                        : (r + c) % 4 === 2
                        ? 'rgba(163,230,53,0.3)'
                        : 'rgba(159,18,57,0.38)'
                    }
                    stroke="#bae6fd"
                    strokeWidth="1.1"
                  />
                ))
              )}
            </g>
          </>
        )}

        {motif === 'fractal' && (
          <>
            <polygon points="200,26 274,150 126,150" stroke="#7dd3fc" strokeWidth="1.5" fill="none" />
            <polygon points="200,150 237,88 163,88" stroke="#38bdf8" strokeWidth="1.4" fill="rgba(56,189,248,0.1)" />
            <polygon points="200,57 218,88 182,88" stroke="#f59e0b" strokeWidth="1.2" fill="none" />
            <polygon points="163,119 181,150 145,150" stroke="#f59e0b" strokeWidth="1.2" fill="none" />
            <polygon points="237,119 255,150 219,150" stroke="#f59e0b" strokeWidth="1.2" fill="none" />
          </>
        )}

        {motif === 'cipher' && (
          <>
            <rect x="128" y="34" width="144" height="112" rx="8" stroke="#38bdf8" strokeWidth="1.4" fill="rgba(13,81,145,0.22)" />
            <line x1="176" y1="34" x2="176" y2="146" stroke="#7dd3fc" strokeOpacity="0.45" />
            <line x1="224" y1="34" x2="224" y2="146" stroke="#7dd3fc" strokeOpacity="0.45" />
            <line x1="128" y1="71" x2="272" y2="71" stroke="#7dd3fc" strokeOpacity="0.45" />
            <line x1="128" y1="109" x2="272" y2="109" stroke="#7dd3fc" strokeOpacity="0.45" />
            <text x="148" y="58" fill="#e0f2fe" fontSize="14" fontFamily="monospace">9</text>
            <text x="196" y="96" fill="#38bdf8" fontSize="14" fontFamily="monospace">π</text>
            <text x="244" y="133" fill="#a3e635" fontSize="14" fontFamily="monospace">7</text>
          </>
        )}

        {motif === 'calculus' && (
          <>
            <line x1="40" y1="135" x2="360" y2="135" stroke="#7dd3fc" strokeOpacity="0.4" />
            <line x1="120" y1="20" x2="120" y2="160" stroke="#7dd3fc" strokeOpacity="0.4" />
            <path
              d="M 55 128 Q 140 120 195 75 T 340 36"
              stroke="#38bdf8"
              strokeWidth="2.2"
              fill="none"
            />
            <path
              d="M 140 135 L 140 104 Q 175 88 225 65 L 225 135 Z"
              fill="rgba(56,189,248,0.18)"
              stroke="#7dd3fc"
              strokeOpacity="0.5"
            />
          </>
        )}
      </svg>

      {/* Bottom fade scrim */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#091836] to-transparent" />
    </div>
  );
}

export function SegmentsSection({ onSelectSegment }: SegmentsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<SegmentCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? MATH_SEGMENTS
      : MATH_SEGMENTS.filter((seg) => seg.category === activeCategory);

  return (
    <section id="segments" className="sec-band-sapphire border-t border-sky-400/10 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Competitions &amp; Seminars
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Explore Mathematics Club Segments
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter event segments by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-sky-400/20 bg-[#050e22]/90 p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isActive
                      ? 'bg-[#0d5191] text-white shadow-sm ring-1 ring-sky-300/35'
                      : 'text-slate-300 hover:bg-sky-950/60 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Segment Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((segment) => (
            <article
              key={segment.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-sky-400/15 bg-[#091836]/90 transition-all duration-200 hover:-translate-y-1 hover:border-sky-400/45 hover:shadow-[0_20px_48px_rgba(4,12,32,0.75)]"
            >
              <SegmentMotifArt motif={segment.motif} />

              <div className="flex flex-1 flex-col p-6">
                {/* Unboxed clean text metadata with separators */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-300">
                  <span>{segment.category}</span>
                  <span aria-hidden="true" className="text-sky-400/50">·</span>
                  <span className="text-slate-300">{segment.teamFormat}</span>
                  <span aria-hidden="true" className="text-sky-400/50">·</span>
                  <span className="text-emerald-300">{segment.feeLabel}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-white transition-colors group-hover:text-sky-200">
                  {segment.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300">
                  {segment.shortDesc}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-sky-400/15 pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-sky-400" />
                    {segment.date}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectSegment(segment)}
                    className="inline-flex whitespace-nowrap shrink-0 items-center gap-1 font-semibold text-sky-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                  >
                    <span>View Rules</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
