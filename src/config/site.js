// Single source of truth for the club's contact details and links.
// Update values here and every section of the site picks them up.

export const EMAIL = "wavegliderskenya@gmail.com";

export const PHONES = [
  { display: "+254 726 462 641", tel: "+254726462641" },
  { display: "+254 110 951 560", tel: "+254110951560" },
];

const WHATSAPP_NUMBER = "254726462641";

export function whatsappLink(message = "Hi Wave Gliders, I'd like to know more about your swim programmes.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Booking requests are emailed to the club through https://web3forms.com.
// Create a free access key for the club's email there and paste it here (the key is
// designed to be public). While it is empty, bookings go out by WhatsApp and the
// visitor is offered a pre-filled email to send themselves.
export const WEB3FORMS_KEY = "ee3a6c81-4bb5-4164-a380-fb017d86c694";

// Only list accounts that actually exist - placeholder links hurt trust and SEO.
export const SOCIALS = [
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/wavegliderskenya/" },
  { key: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@wavegliderskenya" },
];
