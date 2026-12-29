import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { QUIZ_STEPS, recommend } from '../config/booking';

const textBtn = "cursor-pointer inline-flex items-center gap-1.5 min-h-11 px-3 text-sm font-medium text-slate-300 hover:text-white transition";

export default function Quiz({ onBook }) {
  const [answers, setAnswers] = useState([]);
  const [choice, setChoice] = useState(0);
  const headingRef = useRef(null);
  const interacted = useRef(false);

  const step = QUIZ_STEPS[answers.length];
  const result = step ? null : recommend(Object.fromEntries(QUIZ_STEPS.map((s, i) => [s.id, answers[i]])));
  const pick = result?.packages[choice];

  // Announce each new step to screen readers, but never steal focus on page load.
  useEffect(() => {
    if (interacted.current) headingRef.current?.focus({ preventScroll: true });
  }, [answers.length]);

  const go = (next) => {
    interacted.current = true;
    setChoice(0);
    setAnswers(next);
  };

  return (
    <section id="quiz" className="scroll-mt-16 py-20 px-4 sm:px-8 lg:px-12 bg-slate-950">
      <SectionHeader
        eyebrow="3 quick questions"
        title={<>Find Your <span className="text-cyan-400">Lane</span></>}
        subtitle="Not sure where to start? Answer three questions and we'll suggest the right programme and package."
      />

      <div className="max-w-2xl mx-auto bg-white/5 rounded-2xl border border-white/10 p-5 sm:p-8">
        <div className="flex gap-2 mb-6" aria-hidden="true">
          {QUIZ_STEPS.map((s, i) => (
            <span key={s.id} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= answers.length ? 'bg-cyan-400' : 'bg-white/10'}`} />
          ))}
        </div>

        {step ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-300">
              Step {answers.length + 1} of {QUIZ_STEPS.length}
            </p>
            <h3 ref={headingRef} tabIndex={-1} className="mt-1 mb-5 text-xl sm:text-2xl font-bold text-white outline-none">
              {step.question}
            </h3>
            <div className="grid gap-3">
              {step.options.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => go([...answers, o.value])}
                  className="group cursor-pointer w-full min-h-14 flex items-center justify-between gap-4 text-left px-4 py-3.5 rounded-xl bg-slate-900/60 border border-white/10 hover:border-cyan-400/60 hover:bg-slate-900 active:scale-[0.99] transition"
                >
                  <span>
                    <span className="block text-base font-semibold text-white">{o.label}</span>
                    {o.hint && <span className="block text-sm text-slate-400 mt-0.5">{o.hint}</span>}
                  </span>
                  <ArrowRight className="w-5 h-5 shrink-0 text-cyan-300" aria-hidden="true" />
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-orange-300">
              <Sparkles className="w-4 h-4" aria-hidden="true" /> Your lane
            </p>
            <h3 ref={headingRef} tabIndex={-1} className="mt-2 text-2xl sm:text-3xl font-extrabold text-white outline-none">
              You belong in our {pick.label === 'Monthly Unlimited' ? 'Monthly Unlimited Squad' : `${pick.label} package`}!
            </h3>
            <p className="mt-3 text-3xl font-extrabold text-cyan-300">{pick.price}</p>
            <p className="mt-1 text-sm text-slate-400">{pick.group} · excludes pool entry fees</p>
            <p className="mt-5 text-slate-300">
              Suggested programme: <span className="font-semibold text-white">{result.programme}</span>
            </p>

            {result.packages.length > 1 && (
              <div className="mt-5 flex flex-wrap justify-center gap-2" role="group" aria-label="Choose a pack size">
                {result.packages.map((p, i) => (
                  <button
                    key={p.key}
                    type="button"
                    aria-pressed={i === choice}
                    onClick={() => setChoice(i)}
                    className={`cursor-pointer min-h-11 px-4 rounded-xl text-sm font-semibold border transition ${i === choice ? 'bg-cyan-400/15 border-cyan-400 text-white' : 'bg-white/5 border-white/10 text-slate-300 hover:border-cyan-400/50'}`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => onBook({
                audience: answers[0],
                selection: pick.key,
                quiz: { programme: result.programme, goal: result.goal, frequency: result.frequency },
              })}
              className="cursor-pointer mt-7 w-full sm:w-auto min-h-12 px-8 py-3.5 font-semibold text-white rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg shadow-cyan-950/50 active:scale-95 transition"
            >
              Claim My Spot & Book Now
            </button>
          </div>
        )}

        {answers.length > 0 && (
          <div className="mt-5 flex justify-between">
            <button type="button" onClick={() => go(answers.slice(0, -1))} className={textBtn}>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back
            </button>
            <button type="button" onClick={() => go([])} className={textBtn}>
              <RotateCcw className="w-4 h-4" aria-hidden="true" /> Start again
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
