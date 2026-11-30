import { useState } from 'react';
import { CheckCircle2, HelpCircle, Lightbulb, XCircle } from 'lucide-react';
import { EXECUTIVE_TEAM, WEEKLY_CHALLENGES } from '../data/clubData';

export function ChallengeAndTeamSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [answerInput, setAnswerInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const challenge = WEEKLY_CHALLENGES[activeIdx];

  const handleSelectProblem = (idx: number) => {
    setActiveIdx(idx);
    setAnswerInput('');
    setStatus('idle');
    setShowHint(false);
    setShowSolution(false);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = answerInput.trim().toLowerCase();
    if (!normalized) return;
    if (challenge.acceptedAnswers.includes(normalized)) {
      setStatus('correct');
    } else {
      setStatus('wrong');
    }
  };

  return (
    <section id="challenge" className="sec-band-navy border-t border-sky-400/10 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Cols: Interactive Problem of the Week */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Interactive Practice Arena
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Problem of the Week
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
              Sharpen your Olympiad instincts before the December rounds. Select a topic, test your solution, and inspect the complete proof.
            </p>

            {/* Topic Selector Tabs */}
            <div className="mt-6 flex flex-wrap gap-2">
              {WEEKLY_CHALLENGES.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectProblem(idx)}
                    className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      active
                        ? 'bg-[#0d5191] text-white ring-1 ring-sky-300/40'
                        : 'border border-sky-400/20 bg-[#08152e] text-slate-300 hover:border-sky-400/45 hover:text-white'
                    }`}
                  >
                    {item.topic}
                  </button>
                );
              })}
            </div>

            {/* Problem Card */}
            <div className="mt-5 rounded-2xl border border-sky-400/20 bg-[#081632]/90 p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-300">
                <span>{challenge.topic}</span>
                <span aria-hidden="true" className="text-sky-400/50">·</span>
                <span className="text-slate-300">{challenge.difficulty}</span>
              </div>

              <h3 className="mt-2 font-display text-xl font-bold text-white">
                {challenge.title}
              </h3>

              <p className="mt-3 rounded-xl border border-sky-400/15 bg-[#050e21] p-4 font-mono-nums text-sm leading-relaxed text-slate-100 sm:text-base">
                {challenge.statement}
              </p>

              {/* Answer Form */}
              <form onSubmit={handleVerify} className="mt-5 flex flex-col gap-3 sm:flex-row">
                <div className="flex-1">
                  <label htmlFor="challenge-answer" className="sr-only">
                    Your Answer
                  </label>
                  <input
                    id="challenge-answer"
                    type="text"
                    value={answerInput}
                    onChange={(e) => {
                      setAnswerInput(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder={challenge.unitHint}
                    className="w-full rounded-xl border border-sky-400/25 bg-[#050d20] px-4 py-2.5 font-mono-nums text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
                  />
                </div>
                <button
                  type="submit"
                  className="whitespace-nowrap shrink-0 rounded-xl bg-[#0d5191] px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-sky-300/35 transition-colors hover:bg-[#1565b3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  Check Answer
                </button>
              </form>

              {/* Feedback Message (paired icon + text for accessibility) */}
              {status === 'correct' && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-950/40 px-4 py-2.5 text-xs font-medium text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Correct! {challenge.answer} is the exact answer. Review the proof below if needed.</span>
                </div>
              )}
              {status === 'wrong' && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-950/40 px-4 py-2.5 text-xs font-medium text-amber-200">
                  <XCircle className="h-4 w-4 shrink-0 text-amber-400" />
                  <span>Not quite. Double-check your modular cycle or use the hint below.</span>
                </div>
              )}

              {/* Hint & Solution Controls */}
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-sky-400/15 pt-4">
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                </button>

                <span aria-hidden="true" className="text-sky-400/40">·</span>

                <button
                  type="button"
                  onClick={() => setShowSolution((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>{showSolution ? 'Hide Full Proof' : 'Reveal Full Proof'}</span>
                </button>
              </div>

              {showHint && (
                <div className="mt-4 rounded-xl border border-sky-400/20 bg-sky-950/35 p-4 text-xs leading-relaxed text-sky-100">
                  <strong className="font-semibold text-sky-300">Hint: </strong>
                  {challenge.hint}
                </div>
              )}

              {showSolution && (
                <div className="mt-4 rounded-xl border border-sky-400/20 bg-[#050d20] p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                    Step-by-Step Solution (Answer: {challenge.answer})
                  </div>
                  <ol className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-200 list-decimal pl-4">
                    {challenge.solutionSteps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>

          {/* Right 5 Cols: Executive Committee & Faculty Moderator */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Leadership 2026
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Moderators &amp; Executive Panel
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Guided by the Department of Mathematics and led by dedicated student Olympiad organizers.
            </p>

            <div className="mt-6 space-y-3">
              {EXECUTIVE_TEAM.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center gap-4 rounded-xl border border-sky-400/15 bg-[#08152e]/85 p-4 transition-colors hover:border-sky-400/35"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0d5191] to-[#1e78d6] font-display text-sm font-bold text-white ring-1 ring-sky-300/40">
                    {member.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-display text-sm font-bold text-white">
                      {member.name}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
                      <span className="font-medium text-sky-300">{member.role}</span>
                      <span aria-hidden="true" className="text-sky-400/50">·</span>
                      <span className="truncate">{member.division}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
