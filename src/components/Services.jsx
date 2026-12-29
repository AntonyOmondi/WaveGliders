import { useEffect, useRef, useState } from 'react';
import { Clock, Info, Calendar, X, MessageCircle } from 'lucide-react';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import { whatsappLink } from '../config/site';
import { PROGRAMMES } from '../config/programmes';
import { programmeKey } from '../config/booking';

export default function Services({ onBook }) {
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);

  // Accessible modal: focus the close button, trap Tab inside the dialog,
  // close on Escape, lock page scroll, and return focus to the trigger on close.
  useEffect(() => {
    if (!selected) return;
    const trigger = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelected(null);
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll('a[href], button:not([disabled])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      trigger?.focus?.({ preventScroll: true });
    };
  }, [selected]);

  return (
    <section id="services" className="scroll-mt-16 py-24 px-4 sm:px-8 lg:px-12 bg-gradient-to-b from-slate-950 via-cyan-950/40 to-slate-950">
      <SectionHeader
        eyebrow="Programmes & Pricing"
        title="Swim Programmes"
        subtitle="Whether you’re taking your first breath in the water or chasing podium finishes, we have a lane built for your goals."
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {PROGRAMMES.map((service, i) => (
          <Reveal key={service.id} delay={i * 0.1} className="h-full">
            <article className="group h-full flex flex-col bg-white/5 rounded-2xl border border-white/10 overflow-hidden hover:border-cyan-400/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/50 transition duration-300">
              <div className="relative h-52 overflow-hidden bg-slate-800">
                <img
                  src={service.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-orange-300 border border-orange-400/30">
                  {service.badge}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-white leading-snug">{service.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{service.description}</p>

                <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-1">
                    {service.price ? (
                      <>
                        <span className="text-xs font-medium text-slate-400">{service.currency}</span>
                        <span className="text-2xl font-extrabold text-white">{service.price}</span>
                      </>
                    ) : (
                      <span className="text-base font-bold text-white">Price on request</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/10">
                    <Clock className="w-3.5 h-3.5 text-cyan-300" />
                    <span>{service.duration}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => setSelected(service)}
                    aria-haspopup="dialog"
                    className="cursor-pointer py-2.5 px-4 text-xs font-semibold rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10 transition active:scale-95 flex items-center justify-center gap-1.5"
                  >
                    <Info className="w-3.5 h-3.5" />
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onBook({ selection: programmeKey(service.id) })}
                    className="cursor-pointer py-2.5 px-4 text-xs font-semibold rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-950/50 transition active:scale-95 flex items-center justify-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Book a Session
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="max-w-2xl mx-auto mt-10 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/10 border border-emerald-400/40 text-sm sm:text-base font-medium text-white text-center hover:bg-emerald-500/20 transition"
      >
        <MessageCircle className="w-5 h-5 text-emerald-300 shrink-0" />
        <span>Not sure which programme fits? <span className="font-bold text-emerald-300 underline underline-offset-4">Chat with us on WhatsApp</span></span>
      </a>

      <div className="max-w-2xl mx-auto mt-4 flex items-center justify-center gap-3 px-5 py-4 rounded-xl bg-orange-400/10 border border-orange-400/40 text-base sm:text-lg font-medium text-white text-center">
        <Info className="w-5 h-5 text-orange-300 shrink-0" />
        <span>
          <span className="font-bold text-orange-300">Note:</span> Monthly coaching fees do not include venue pool entry charges.
        </span>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="programme-dialog-title"
            className="relative bg-slate-900 border border-white/10 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close details"
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-xs font-semibold text-orange-300">{selected.badge}</span>
            <h3 id="programme-dialog-title" className="text-xl font-bold text-white mt-1 pr-6">{selected.title}</h3>

            <p className="text-sm text-slate-300 mt-4 leading-relaxed">{selected.overview}</p>

            <h4 className="mt-5 mb-2 text-sm font-bold text-cyan-300">{selected.listHeading}</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {selected.list.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-orange-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="bg-white/5 p-4 rounded-xl border border-white/10 my-5 space-y-3 text-sm">
              <div>
                <span className="text-slate-400">{selected.feeLabel || "Fee"}: </span>
                <span className="font-bold text-white">
                  {selected.price ? `${selected.currency} ${selected.price}` : "Price on request"}
                  {selected.price && selected.duration === "Per Month" ? " per month" : ""}
                </span>
                <span className="text-slate-300"> ({selected.feeNote})</span>
              </div>
              <div>
                <span className="text-slate-400">Gear Needed: </span>
                <span className="text-slate-200">{selected.gear}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onBook({ selection: programmeKey(selected.id) });
                setSelected(null);
              }}
              className="cursor-pointer block w-full text-center py-2.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
            >
              {selected.cta}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
