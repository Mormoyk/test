import { JOIN_STEPS } from '../data/clubData';

interface HowToJoinSectionProps {
  onOpenRegister: () => void;
}

export function HowToJoinSection({ onOpenRegister }: HowToJoinSectionProps) {
  return (
    <section id="how-it-works" className="sec-band-navy border-t border-sky-400/10 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Participation Roadmap
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              How to Join &amp; Compete at ACCMC
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-300">
            Four clear steps from online registration to weekly problem circles and national Olympiad representation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {JOIN_STEPS.map((step) => (
            <article
              key={step.number}
              className="group relative flex flex-col justify-between rounded-2xl border border-sky-400/15 bg-[#08152e]/85 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-[#0b1c3d]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-nums text-2xl font-bold text-sky-400">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 ml-4 bg-gradient-to-r from-sky-400/35 to-transparent" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {step.description}
                </p>
              </div>
              {step.number === '01' && (
                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="mt-5 inline-flex items-center text-xs font-semibold text-sky-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded self-start"
                >
                  Open Registration Form →
                </button>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
