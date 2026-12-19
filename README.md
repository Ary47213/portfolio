# Ary Rahul Kuchekar — Portfolio

A single-page, cyberpunk-inspired game development portfolio built with React,
TypeScript, Vite, Tailwind CSS, Framer Motion, and React Icons.

## Setup commands

```powershell
npm create vite@latest . -- --template react-ts
npm install
npm install -D tailwindcss @tailwindcss/vite
npm install framer-motion react-icons
```

- `npm create vite@latest . -- --template react-ts` scaffolds the current folder
  with Vite, React, and TypeScript.
- `npm install` installs the scaffold's runtime and development dependencies.
- `npm install -D tailwindcss @tailwindcss/vite` installs Tailwind CSS and its
  Vite integration as development dependencies. Tailwind is imported in
  `src/index.css` and configured as a Vite plugin.
- `npm install framer-motion react-icons` adds the animation and icon libraries
  used by the reusable components.

## Run and validate

```powershell
npm run dev
npm run build
npm run lint
npm run preview
```

## Project structure

```text
public/
  ary-mark.svg                 Custom browser favicon
src/
  assets/                      Project media location and usage notes
  components/
    layout/                    Site header, footer, and loading screen
    sections/                  Hero, roadmap, skills, about, experience, education, and contact
    ui/                        Reusable headings, motion, cursor, and ambient background
  data/                        Centralized portfolio profile and content
  types/                       Shared TypeScript content interfaces
  App.tsx                      Single-page section composition
  index.css                    Tailwind import, theme tokens, global styles
  main.tsx                     React application entry point
index.html                     Page title, metadata, and favicon reference
vite.config.ts                 React and Tailwind Vite plugins
```

The page uses section anchors rather than a router because it is a single-page
portfolio. Add screenshots and gameplay media under `src/assets/` as projects
become available; the roadmap content is explicitly marked as learning/planned
work rather than completed projects.

The contact form currently validates in the browser only; it does not transmit
or store submissions. Before enabling delivery, connect a server-side endpoint
or a form service. Add server-side validation, rate limiting, and a honeypot or
CAPTCHA provider for spam protection; keep provider secrets out of client code.
