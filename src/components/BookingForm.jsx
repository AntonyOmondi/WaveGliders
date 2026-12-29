import { useEffect, useRef, useState } from 'react';
import { Lock, RotateCcw, Send } from 'lucide-react';
import { WEB3FORMS_KEY, whatsappLink } from '../config/site';
import {
  AUDIENCES, LEVELS, SELECTION_GROUPS, VENUE_OPTIONS,
  bookingMailto, bookingMessage, emailBooking, findSelection, selectionFor,
} from '../config/booking';

const EMPTY = {
  audience: 'adult', swimmer: '', guardian: '', phone: '', email: '',
  selection: '', level: '', venue: '', notes: '',
};

// 16px text stops iOS zooming in when a field is tapped.
const field = "mt-1.5 w-full min-h-12 px-4 py-3 text-base rounded-xl bg-slate-900 border border-white/15 text-white placeholder:text-slate-500 focus:border-cyan-400 outline-none focus-visible:outline-2";
const labelText = "block text-sm font-medium text-slate-200";

const EMAIL_STATUS = {
  sending: 'Emailing a copy to the club…',
  sent: 'A copy has been emailed to the club.',
  failed: "We couldn't email your request, so please send it on WhatsApp or from your own email below.",
};

function Field({ label, optional, className = '', children }) {
  return (
    <label className={`block ${className}`}>
      <span className={labelText}>
        {label}{optional && <span className="text-slate-400 font-normal"> (optional)</span>}
      </span>
      {children}
    </label>
  );
}

export default function BookingForm({ prefill }) {
  const [form, setForm] = useState(EMPTY);
  const [quiz, setQuiz] = useState(null); // when set, who/package are locked to the quiz result
  const [applied, setApplied] = useState(null);
  const [sent, setSent] = useState(null); // { whatsapp, mailto } of the last submission
  const [emailState, setEmailState] = useState(null);
  const headingRef = useRef(null);
  const sentRef = useRef(null);

  const update = (changes) => setForm((f) => {
    const next = { ...f, ...changes };
    return { ...next, selection: selectionFor(next.audience, next.selection) };
  });

  // A card or the quiz sent the visitor here: fill in their choice, keep what they already typed.
  if (prefill && prefill !== applied) {
    setApplied(prefill);
    setQuiz(prefill.quiz ?? null);
    setSent(null);
    update({ selection: prefill.selection, ...(prefill.audience ? { audience: prefill.audience } : {}) });
  }

  useEffect(() => {
    if (!prefill) return;
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ block: 'start' });
  }, [prefill]);

  useEffect(() => {
    if (sent) sentRef.current?.focus();
  }, [sent]);

  const onChange = (e) => {
    update({ [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const message = bookingMessage(form, quiz);
    const whatsapp = whatsappLink(message);
    // Must run directly in the submit event or browsers block it as a popup.
    window.open(whatsapp, '_blank', 'noopener,noreferrer');
    setSent({ whatsapp, mailto: bookingMailto(form, message) });
    if (!WEB3FORMS_KEY) return;
    setEmailState('sending');
    try {
      await emailBooking(form, message);
      setEmailState('sent');
    } catch {
      setEmailState('failed');
    }
  };

  const selected = findSelection(form.selection);
  const needsGuardian = form.audience !== 'adult';

  return (
    <form onSubmit={onSubmit} className="text-left [color-scheme:dark]">
      <h3 ref={headingRef} tabIndex={-1} className="scroll-mt-28 text-2xl sm:text-3xl font-bold text-white text-center outline-none">
        Book Your Spot
      </h3>
      <p className="text-slate-400 mt-2 mb-8 text-center">
        Send us your details and we&apos;ll confirm your session.
      </p>

      <div className="grid sm:grid-cols-2 gap-5">
        {quiz ? (
          <div className="sm:col-span-2 p-4 sm:p-5 rounded-xl bg-cyan-400/10 border border-cyan-400/30">
            <p className="flex items-center gap-2 text-sm font-semibold text-cyan-200">
              <Lock className="w-4 h-4 shrink-0" aria-hidden="true" /> Your quiz choices
            </p>
            <p className="mt-3 text-xl font-extrabold text-white">{selected.group} · {selected.label}</p>
            <p className="text-lg font-bold text-cyan-300">{selected.price}</p>
            <dl className="mt-3 space-y-1.5 text-sm">
              {[
                ['Booking for', AUDIENCES.find((a) => a.value === form.audience).label],
                ['Main goal', quiz.goal],
                ['How often', quiz.frequency],
                ['Suggested programme', quiz.programme],
              ].map(([term, value]) => (
                <div key={term}>
                  <dt className="inline text-slate-400">{term}: </dt>
                  <dd className="inline text-slate-100">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-slate-400">Excludes pool entry fees.</p>
            <a href="#quiz" className="mt-1 inline-flex items-center gap-1.5 min-h-11 text-sm text-cyan-300 underline underline-offset-4">
              <RotateCcw className="w-4 h-4" aria-hidden="true" /> Retake the quiz
            </a>
          </div>
        ) : (
          <fieldset className="sm:col-span-2">
            <legend className={labelText}>Who are we booking for?</legend>
            <div className="mt-1.5 grid sm:grid-cols-3 gap-3">
              {AUDIENCES.map((a) => (
                <label
                  key={a.value}
                  className="cursor-pointer min-h-12 flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900 border border-white/15 text-sm font-medium text-white has-checked:border-cyan-400 has-checked:bg-cyan-400/10 transition"
                >
                  <input type="radio" name="audience" value={a.value} checked={form.audience === a.value} onChange={onChange} className="w-4 h-4 accent-cyan-400" />
                  {a.label}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <Field label={form.audience === 'group' ? "Swimmers' Full Names & Ages" : "Swimmer's Full Name & Age"} className={needsGuardian ? '' : 'sm:col-span-2'}>
          <input name="swimmer" value={form.swimmer} onChange={onChange} required maxLength={200} placeholder="e.g. Jane Wanjiru, 9" className={field} />
        </Field>
        {needsGuardian && (
          <Field label="Parent / Guardian Name">
            <input name="guardian" value={form.guardian} onChange={onChange} required maxLength={100} autoComplete="name" className={field} />
          </Field>
        )}

        <Field label="WhatsApp / Phone Number">
          <input name="phone" type="tel" value={form.phone} onChange={onChange} required pattern="\+?[\d\s\-]{9,18}" title="A phone number, e.g. 0712 345 678" autoComplete="tel" placeholder="0712 345 678" className={field} />
        </Field>
        <Field label="Email Address" optional>
          <input name="email" type="email" value={form.email} onChange={onChange} maxLength={150} autoComplete="email" className={field} />
        </Field>

        {!quiz && (
          <div className="sm:col-span-2">
            <Field label="Programme / Package">
              <select name="selection" value={form.selection} onChange={onChange} required className={field}>
                <option value="">Select a programme or package</option>
                {SELECTION_GROUPS.map((g) => (
                  <optgroup key={g.label} label={g.label}>
                    {g.options.filter((o) => !(o.juniorOnly && form.audience === 'adult')).map((o) => (
                      <option key={o.key} value={o.key}>{o.label} - {o.price}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </Field>
            {selected && (
              <div className="mt-3 p-4 rounded-xl bg-cyan-400/10 border border-cyan-400/30">
                <p className="text-sm text-slate-300">{[selected.group, selected.label].filter(Boolean).join(' · ')}</p>
                <p className="text-xl font-extrabold text-white">{selected.price}</p>
                <p className="mt-1 text-xs text-slate-400">Excludes pool entry fees.</p>
              </div>
            )}
            <a href="#packages" className="inline-block mt-2 py-2 text-sm text-cyan-300 underline underline-offset-4">Compare all package prices</a>
          </div>
        )}

        <Field label="Current Swimming Level">
          <select name="level" value={form.level} onChange={onChange} required className={field}>
            <option value="">Select a level</option>
            {LEVELS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </Field>
        <Field label="Preferred Training Venue">
          <select name="venue" value={form.venue} onChange={onChange} required className={field}>
            <option value="">Select a venue</option>
            {VENUE_OPTIONS.map((v) => <option key={v}>{v}</option>)}
          </select>
        </Field>

        <Field label="Preferred Days, Times, or Special Notes" optional className="sm:col-span-2">
          <textarea name="notes" value={form.notes} onChange={onChange} rows={4} maxLength={800} className={field} />
        </Field>
      </div>

      <button
        type="submit"
        className="cursor-pointer mt-6 w-full min-h-12 px-6 py-3.5 flex items-center justify-center gap-2 font-semibold text-white rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg shadow-cyan-950/50 active:scale-[0.98] transition"
      >
        <Send className="w-5 h-5" aria-hidden="true" /> Send Booking Request
      </button>
      <p className="mt-3 text-xs text-slate-400 text-center">
        By sending this form you agree that Wave Gliders may use these details to arrange your sessions.
        If you are booking for a child, you confirm that you are their parent or guardian, or have their permission.
      </p>

      {sent && (
        <div ref={sentRef} tabIndex={-1} role="status" className="mt-6 p-5 rounded-xl bg-emerald-500/10 border border-emerald-400/40 text-center outline-none">
          <p className="font-bold text-white">Almost done: press Send in WhatsApp</p>
          <p className="mt-1 text-sm text-slate-300">Your booking details are already filled in.</p>
          {emailState && <p className="mt-1 text-sm text-slate-300">{EMAIL_STATUS[emailState]}</p>}
          <div className="mt-4 flex flex-col sm:flex-row justify-center gap-3">
            <a href={sent.whatsapp} target="_blank" rel="noopener noreferrer" className="min-h-11 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold">
              WhatsApp didn&apos;t open? Tap here
            </a>
            {emailState !== 'sent' && emailState !== 'sending' && (
              <a href={sent.mailto} className="min-h-11 px-5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white text-sm font-semibold">
                Send by email
              </a>
            )}
          </div>
        </div>
      )}
    </form>
  );
}
