# Didar Ibn Firoz — Personal Portfolio

An interactive, responsive personal portfolio website for **Didar Ibn Firoz** (UI/UX Designer, Graphic Designer, Digital Creator, and ICE Undergraduate at BUP), built with React, TypeScript, Vite, and Tailwind CSS v4.

## Features

- **Dark & Light Theme Toggle** — Midnight Blue & Electric Blue dark mode (default) and Off-White & Cobalt light mode, updating `theme-color` dynamically.
- **Animated Splash Screen & Scroll Progress** — Smooth intro splash screen (respecting `prefers-reduced-motion`) and top scroll progress indicator.
- **Section Navigation & Mobile Sidebar** — Sticky navigation with active section tracking, smooth scrolling, and an accessible mobile drawer.
- **Dedicated Certificates View** — Browse and inspect earned certifications without losing scroll position on the main portfolio.
- **Portfolio Sections**:
  - **Hero & Designation Ticker** — Animated role rotation and live ticker bar.
  - **About & Education** — Academic background and personal overview.
  - **Languages** — Interactive language proficiency showcase with geographic coordinates.
  - **Skills** — Categorized UI/UX, design, media, and technical skills.
  - **Experience & Projects** — Work history, leadership roles, and featured UI/UX & design projects.
  - **Contact & Social Strip** — Direct contact options, CV/Resume access, and floating WhatsApp button.

## Tech Stack

- **Framework:** React 19 + TypeScript 5.9
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `lucide-react`
- **Package Manager:** `pnpm`
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 22+
- `pnpm`

### Local Development

```bash
# Install dependencies
pnpm install

# Start the development server
pnpm run dev
```

### Build & Preview

```bash
# Typecheck
pnpm exec tsc --noEmit

# Build for production
pnpm run build

# Preview production build locally
pnpm run preview
```

## Deploying to Vercel

This repository includes a `vercel.json` configured for Vite + SPA routing.

1. Push the contents of the project to GitHub (if kept inside a `code/` subfolder, set **Root Directory** to `code` in Vercel Project Settings).
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel will automatically run `pnpm run build` and serve `dist/`.

## Project Structure

```text
├── public/              # Static icons and logos
├── src/
│   ├── components/      # Section components (Hero, About, Skills, Projects, Certificates, etc.)
│   ├── imports/         # Certificate assets, project images, and CV PDFs
│   ├── App.tsx          # Root application & view/navigation state
│   ├── data.tsx         # Portfolio content, roles, skills, experience, projects
│   ├── hooks.ts         # Scroll reveal & section navigation hooks
│   ├── index.css        # Tailwind v4 import & light/dark theme tokens
│   └── main.tsx         # React entrypoint
├── index.html           # HTML shell
├── package.json         # Scripts & dependencies
├── tsconfig.json        # TypeScript configuration
├── vercel.json          # Vercel build & SPA rewrite config
└── vite.config.ts       # Vite configuration
```
