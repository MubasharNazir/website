# Ikra — Pharmacy & Marketing Website

A multi-page site for Ikra, built with Next.js (App Router), Tailwind CSS,
and Framer Motion.

## Pages

- `/` — Home
- `/about` — About Ikra (bio, credentials, approach)
- `/services` — Pharmacy Services
- `/marketing-services` — Marketing Services
- `/contact` — Contact details + working form

Navigation and footer are shared across every page via `app/layout.tsx`,
`components/Navbar.tsx`, and `components/Footer.tsx`.

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. This needs an internet connection on first
build so `next/font/google` can fetch the Fraunces and Manrope fonts.

To build for production:

```bash
npm run build
npm start
```

## Still to fill in

Every spot that needs a real detail from Ikra is marked in the UI with a
dashed, amber "✎" badge (see `components/Placeholder.tsx`), so they're easy
to spot while clicking through the site. That covers things like:

- Pharmacy license number & issuing state (footer, About, Services)
- PharmD school, graduation year, board certifications (About)
- Years in practice, marketing background (About)
- Pharmacy address, phone, email, hours (Footer, Services, Contact)
- Professional headshot (About)
- Accepted insurance providers (Services)
- Marketing package pricing (Marketing Services)
- Google Maps embed (Contact)

Search the codebase for `<Placeholder>` to find every instance at once.

## Contact form

The form on `/contact` posts to `app/api/contact/route.ts`, which currently
validates the submission and logs it to the server console. To actually
receive messages by email, wire up a provider there — the file has a
commented example using [Resend](https://resend.com).

## Tech

- Next.js 16 (App Router, Turbopack)
- Tailwind CSS v4 (tokens defined in `app/globals.css`)
- Framer Motion (hero entrance, scroll reveals, mobile menu, page transitions)
- lucide-react (icons)
