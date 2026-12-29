import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { whatsappLink } from '../config/site';

export default function WhatsAppButton() {
  const [hidden, setHidden] = useState(false);

  // Step aside at the booking section so it never covers the form's fields or buttons.
  useEffect(() => {
    const join = document.getElementById('join');
    if (!join) return;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting));
    observer.observe(join);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={`fixed right-4 sm:right-6 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 w-14 h-14 rounded-full bg-emerald-600 text-white shadow-xl shadow-black/40 flex items-center justify-center hover:scale-110 active:scale-95 transition ${hidden ? 'invisible opacity-0' : ''}`}
    >
      <FaWhatsapp className="w-8 h-8" aria-hidden="true" />
    </a>
  );
}
