# ArdakTech LLC — Website

A modern, fully responsive marketing website for **ArdakTech LLC**, showcasing AI-powered apps and SaaS products.

## Features

- **Hero section** with animated gradient orbs and AI chat mockup
- **About, Services, Products, AI Capabilities** sections
- **Process timeline**, testimonials, and FAQ accordion
- **Functional contact form** with validation and toast notifications
- **Animated stat counters** and scroll-reveal animations
- **Mobile-responsive** navigation with hamburger menu
- **Dark theme** with cyan/violet gradient accents

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Tech Stack

- [Vite](https://vite.dev/) — Build tool
- [TypeScript](https://www.typescriptlang.org/) — Type safety
- [Tailwind CSS v4](https://tailwindcss.com/) — Styling
- Google Fonts — Inter & Space Grotesk

## Project Structure

```
src/
├── data/content.ts       # All site content & copy
├── sections/             # HTML render functions per section
├── utils/interactions.ts # Scroll, form, FAQ, counters
├── main.ts               # App entry point
└── style.css             # Tailwind + custom styles
```

## License

© ArdakTech LLC. All rights reserved.
