# Wave Gliders Swim Club

Website for Wave Gliders Swim Club, a swimming academy in Nairobi, Kenya. It covers programmes and pricing, training venues, the club's story and founder, and contact details.

## Tech stack

React 19, Vite, Tailwind CSS 4, Framer Motion, lucide-react and react-icons.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run lint     # lint the code
```

## Project structure

```
src/
  App.jsx              page layout (sections in order)
  components/          NavBar, HomePage, Quiz, Programmes, Services,
                       Packages, TrainingVenues, AboutUs, BookingForm,
                       Ceo, Footer, WhatsAppButton,
                       plus shared SectionHeader and Reveal
  config/              contact details, programmes, packages, venues,
                       and the quiz/booking logic
  assets/              images
```

## Updating contact details

Email, phone numbers, WhatsApp and social links live in `src/config/site.js`. Change them there and every section updates.
The same email/phone also appear in `index.html` (structured data and the no-JavaScript fallback). Keep those in sync.

## Prices and bookings

Prices live in `src/config/programmes.js` and `src/config/packages.js`; the cards, quiz and booking form all read from them. The quiz questions and recommendations are in `src/config/booking.js`.

Booking requests open a pre-filled WhatsApp message and are also emailed to the club through https://web3forms.com. The access key is `WEB3FORMS_KEY` in `src/config/site.js`; bookings go to the inbox it was registered with.

## Deployment

The site is set up for [Cloudflare Pages](https://pages.cloudflare.com). Connect the GitHub repo with these settings, and every push to the production branch deploys automatically:

| Setting           | Value                      |
| ----------------- | -------------------------- |
| Production branch | `main`                     |
| Build command     | `npm run build`            |
| Output directory  | `dist`                     |
| Node version      | 20.19+ (set by `.nvmrc`)   |

Add both `www.wavegliderskenya.com` and `wavegliderskenya.com` as custom domains, then redirect the second to `www`, which is the address used in the SEO tags.

Security and caching headers live in `public/_headers`. If you add a third-party script, image, font or API (including Cloudflare Web Analytics), add its domain to the Content-Security-Policy there or browsers will block it. Hosts other than Cloudflare Pages and Netlify ignore this file, so set the same headers on the server instead.

After going live:

1. Confirm the domain in `index.html`, `public/robots.txt` and `public/sitemap.xml` matches the real one (currently `www.wavegliderskenya.com`).
2. Submit the sitemap in Google Search Console.
3. Check headers at https://securityheaders.com and performance at https://pagespeed.web.dev.
