import { FaInstagram, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";
import wvgsclogo from "../assets/wvgsclogo.png";
import { EMAIL, PHONES, SOCIALS, whatsappLink } from "../config/site";

const linkClass = "inline-flex items-center justify-center gap-3 text-slate-300 hover:text-cyan-300 transition-colors";

const SOCIAL_ICONS = { instagram: FaInstagram, tiktok: FaTiktok };

const VENUE_LINKS = [
  { name: "All Saints Primary School - Madaraka", href: "https://maps.app.goo.gl/PdiqrP4zagZxNSKy8" },
  { name: "Public Service Club - Upper Hill", href: "https://maps.app.goo.gl/efqqcBBDkPDj2mwf9" },
  { name: "Stedmark Gardens - Karen", href: "https://maps.app.goo.gl/WCaKtkjTeEeF8KHB9" },
  { name: "Private Pools - House Calls" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/10 text-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 flex flex-col items-center text-center">
            <img src={wvgsclogo} alt="Wave Gliders Swim Club" width="308" height="300" loading="lazy" className="h-14 w-auto" />
            <p className="text-sm text-slate-400 font-light max-w-xs mx-auto">
              Swimming lessons and competitive coaching for all ages in Nairobi, Kenya.
            </p>
          </div>

          <div className="space-y-4 flex flex-col items-center text-center">
            <h2 className="text-lg font-semibold">Contact Us</h2>
            <a href={`mailto:${EMAIL}`} className={linkClass}>
              <FaEnvelope className="shrink-0 text-cyan-400" aria-hidden="true" />
              <span className="break-all">{EMAIL}</span>
            </a>
            {PHONES.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className={linkClass}>
                <FaPhoneAlt className="shrink-0 text-cyan-400" aria-hidden="true" /> {p.display}
              </a>
            ))}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <FaWhatsapp className="shrink-0 text-cyan-400" aria-hidden="true" /> WhatsApp us
            </a>
            <p className={linkClass}>
              <FaMapMarkerAlt className="shrink-0 text-cyan-400" aria-hidden="true" /> Nairobi, Kenya
            </p>
          </div>

          <div className="space-y-4 flex flex-col items-center text-center">
            <h2 className="text-lg font-semibold">Follow Us</h2>
            {SOCIALS.map(({ key, label, href }) => {
              const Icon = SOCIAL_ICONS[key];
              return (
                <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <Icon className="shrink-0 text-cyan-400" aria-hidden="true" /> {label}
                </a>
              );
            })}
          </div>

          <div className="space-y-4 flex flex-col items-center text-center">
            <h2 className="text-lg font-semibold">Training Venues</h2>
            {VENUE_LINKS.map(({ name, href }) =>
              href ? (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="block text-slate-300 hover:text-cyan-300 transition-colors">
                  {name}
                </a>
              ) : (
                <p key={name} className="text-slate-300">{name}</p>
              )
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Wave Gliders Swim Club. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
