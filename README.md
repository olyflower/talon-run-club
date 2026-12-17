# Talon Run Club — Running Club Website

A multilingual landing page for a running club in Sveti Vlas, Bulgaria.
Built as a learning project to practice Next.js App Router, internationalization and responsive design.

**Live demo:** https://talon-run-club.vercel.app

![Screenshot](docs/screenshot.png)

## Features

- **Three languages** — Ukrainian, Bulgarian and English, with locale-based routing (`/uk`, `/bg`, `/en`)
- **Responsive layout** — mobile-first, tested from 360px to desktop
- **Dark "track" design** — condensed italic typography, single accent color, CSS variables for theming
- **Weekly training schedule** — rendered from translation files
- **Events list** — status (upcoming / completed) is calculated from the event date, with daily revalidation
- **SEO** — per-locale metadata, Open Graph image, `sitemap.xml`, `robots.txt`, `hreflang` alternates
- **Scroll animations** — sections fade in on scroll

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, static generation)
- [React 19](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [next-intl](https://next-intl.dev/) — internationalization
- [Motion](https://motion.dev/) — animations
- [react-icons](https://react-icons.github.io/react-icons/)
- Deployed on [Vercel](https://vercel.com/)

## Project structure

```
src/
├── app/[lang]/        # Locale-based layout and page
├── components/        # Page sections (Hero, About, Schedule, Events, Contacts, Footer)
│   └── Header/        # Logo, navigation, language switcher, mobile menu
├── config/            # Site URL and name, external links (placeholders)
├── i18n/              # next-intl routing and request config
├── messages/          # Translations: uk.json, bg.json, en.json
└── globals.css        # Theme variables and fonts
```

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Notes

This is a portfolio / learning project. The club is fictional; social links and the map show generic placeholders.
