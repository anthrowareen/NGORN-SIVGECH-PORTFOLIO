# Ngorn Sivgech — Personal Portfolio

Personal developer portfolio showcasing my full-stack web projects, technical skills, academic background, and learning roadmap as a Year 3 Computer Science student at the Royal University of Phnom Penh.

**Live Site:** [ngorn-sivgech-portfolio.vercel.app](https://ngorn-sivgech-portfolio.vercel.app/)

![Personal Portfolio Preview](public/projects/portfolio.png)

## Features

- **Data-Driven Sections:** Clean separation between content (`src/data/`) and UI components (`src/components/`) covering Hero, About, Skills, Projects, Education, Learning Roadmap, GitHub, and Contact.
- **Interactive Project Showcase:** Category & technology filtering, featured project cards with custom accent themes, and accessible native `<dialog>` case-study modals (problem, solution, features, tech stack, and links).
- **Theme Switching:** Persistent light and dark modes with system preference detection and flash-free initialization.
- **Ambient Background & Motion:** Animated architectural grid, aurora lighting, cursor-reactive highlights (`SiteBackground`), scroll-spy navigation, and scroll-reveal animations — all respecting `prefers-reduced-motion`.
- **Responsive & Accessible:** Mobile drawer navigation, keyboard Escape handling, ARIA attributes, semantic landmarks, and downloadable CV.

## Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite 8](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Typography:** Inter & JetBrains Mono
- **Deployment:** [Vercel](https://vercel.com/)

## Featured Projects

| Project | Description | Stack | Links |
| --- | --- | --- | --- |
| **KEI Computer Store** | Client product showcase website with catalog details and admin management | React, TypeScript, Vite, Tailwind CSS, Supabase | [Live](https://kei-computer-store.vercel.app/) · [Repo](https://github.com/anthrowareen/KEI-Computer-Store) |
| **Finora** | Full-stack personal finance app for tracking income & expenses in USD and Cambodian Riel (KHR) | React, TypeScript, Tailwind CSS, Express, Prisma, PostgreSQL | [Live](https://finora-app-sage.vercel.app/) · [Repo](https://github.com/anthrowareen/Financial) |
| **Selfie Booth** | Browser-based photo booth with camera capture, filters, stickers, photo strips, and local gallery | React, TypeScript, Vite, Tailwind CSS, Node.js | [Live](https://selfie-booth-delta.vercel.app/) · [Repo](https://github.com/anthrowareen/Selfie-Booth) |
| **Personal Portfolio** | Responsive developer portfolio with dark/light themes and project case studies | React, JavaScript, Vite, Tailwind CSS, Lucide React | [Live](https://ngorn-sivgech-portfolio.vercel.app/) · [Repo](https://github.com/anthrowareen/NGORN-SIVGECH-PORTFOLIO) |

## Project Structure

```text
├── public/
│   ├── projects/          # Project screenshots (kei.png, finora.png, selfiebooth.png, portfolio.png)
│   ├── profile.JPG        # Profile portrait
│   └── NGORN SIVGECH-CV.pdf
├── src/
│   ├── components/
│   │   ├── about/         # About section
│   │   ├── contact/       # Contact info & email form
│   │   ├── education/     # Academic timeline
│   │   ├── github/        # GitHub CTA section
│   │   ├── hero/          # Hero section & developer terminal card
│   │   ├── layout/        # Navbar, Footer, Section wrapper, SiteBackground, BackToTop
│   │   ├── learning/      # Learning roadmap
│   │   ├── projects/      # Project grid, filter bar, cards, and detail dialog
│   │   └── skills/        # Categorized technical skills
│   ├── data/              # Site config, profile, projects, skills, education, learning
│   ├── hooks/             # useTheme, useScrollSpy, useReveal
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 20+ and npm

### Run Locally

```bash
# Clone the repository
git clone https://github.com/anthrowareen/NGORN-SIVGECH-PORTFOLIO.git
cd NGORN-SIVGECH-PORTFOLIO

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Contact

- **GitHub:** [@anthrowareen](https://github.com/anthrowareen)
- **Email:** [sivgechngorn@gmail.com](mailto:sivgechngorn@gmail.com)
- **Telegram:** [@NGORN_SIVGECH](https://t.me/NGORN_SIVGECH)
- **Location:** Phnom Penh, Cambodia
