# Huntsville Area Chamber of Commerce

A modern, responsive website for the **Huntsville Area Chamber of Commerce** — a volunteer
organization of individuals and businesses working together to grow the business community of
Madison County, in the heart of the Arkansas Ozarks.

Built as a fast, accessible, "Modern Ozark" redesign of the chamber's existing site, with a real
online membership application (the previous site had no way to join — you had to send an email).

## Tech Stack

- **[Next.js 14](https://nextjs.org/)** (App Router)
- **[React 18](https://react.dev/)**
- **[Tailwind CSS 3](https://tailwindcss.com/)** with a custom Ozark theme
- Zero external UI dependencies — pure Tailwind + a few inline SVG icons
- Static-exportable: every route prerenders as static HTML

## Pages

| Route          | Description                                                                 |
| -------------- | --------------------------------------------------------------------------- |
| `/`            | Home — animated hero, stats, mission, Discover teaser, featured members, CTA |
| `/about`       | About the Chamber — mission, what we do, why Huntsville                      |
| `/members`     | Searchable, filterable directory of all chamber member businesses           |
| `/membership`  | Why join, dues tiers, and a modal membership application form                |
| `/discover`    | Tourism — outdoor recreation, history, and things to do                     |
| `/events`      | Recurring community events around Huntsville and Madison County             |
| `/contact`     | Contact details and a message form                                          |

## Getting Started

Requires **Node.js 18.17+**.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available scripts

```bash
npm run dev      # start the dev server (hot reload)
npm run build    # production build
npm run start    # serve the production build
```

## Project Structure

```
.
├── app/
│   ├── layout.js          # root layout: navbar, footer, scroll-reveal
│   ├── globals.css        # Tailwind layers + theme tokens + utilities
│   ├── page.js            # home
│   ├── about/page.js
│   ├── members/page.js    # client component: search + category filter
│   ├── membership/page.js # client component: tiers + modal apply form
│   ├── discover/page.js
│   ├── events/page.js
│   └── contact/page.js    # client component: contact form
├── components/
│   ├── Navbar.jsx         # sticky glass nav + mobile menu
│   ├── Footer.jsx
│   └── ScrollReveal.jsx   # IntersectionObserver reveal, re-runs per route
├── data/
│   └── members.js         # chamber member directory + categories
├── tailwind.config.js     # Ozark color palette, fonts, animations
└── next.config.mjs
```

## Design

- **Palette:** deep forest greens, clay/terracotta, sandstone cream, amber, and river blue.
- **Type:** [Fraunces](https://fonts.google.com/specimen/Fraunces) (display) + [Inter](https://fonts.google.com/specimen/Inter) (body).
- **Motion:** subtle fade-up reveals on scroll, slow hero zoom, frosted-glass nav on scroll.

## Notes & TODO

These are intentionally left for launch wiring:

- **Forms** (Contact + Membership) currently show a success state on submit. Wire them to a real
  inbox or form endpoint (e.g. an API route, Formspree, or the chamber's email).
- **Images** currently reference the chamber's existing photos. Replace with owned/high-resolution
  assets for production.
- **Branding:** swap the placeholder mark for a proper Chamber logo + favicon.
- **Event dates** are recurring/seasonal placeholders — confirm exact dates each season.

## Deployment

The app is a standard Next.js project and deploys cleanly to **Vercel**, **Netlify**, or any
Node host. For Vercel, import the GitHub repo and accept the defaults (build: `next build`).

---

© Huntsville Area Chamber of Commerce. Made for the heart of the Ozarks.
