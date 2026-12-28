// Add one object per project. Empty array => designed empty state is shown.
// category: "Web" | "Frontend" | "Backend" | "Database" | anything else (grouped as "Other")
// import keiImg from "../../public/projects/kei.png";

export const projects = [
  // {
  //   id: "unique-id", title: "Project Name", tagline: "Optional short badge",
  //   accent: "#2563eb", accentSecondary: "#06b6d4", // optional (auto-assigned if omitted)
  //   description: "Short description", longDescription: "", category: "Web",
  //   technologies: ["React", "TypeScript", "Tailwind CSS"],
  //   image: "/projects/example.png", github: "https://github.com/...", demo: "https://...",
  //   featured: false, problem: "", solution: "", features: [], lessons: [], challenges: [],
  // },

  {
    id: "kei-computer-store",
    title: "KEI Computer Store",
    tagline: "Client E-Commerce Showcase",
    accent: "#2563eb",
    accentSecondary: "#06b6d4",
    description:
      "A computer store product showcase website built to help customers explore available products before visiting the physical store.",
    longDescription:
      "A client project designed for a computer store to showcase its products online. Customers can browse computer products, view product information, and check details such as price, brand, condition, and availability. The project also includes an admin interface for managing products.",
    category: "Web",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
    image: "/projects/kei.png",
    github: "https://github.com/anthrowareen/KEI-Computer-Store",
    demo: "https://kei-computer-store.vercel.app/",
    featured: true,
    problem:
      "The store needed a way to display its computer products online so customers could explore available items without having to visit the store first.",
    solution:
      "Developed a responsive product showcase website with product information and an admin management interface, allowing the store to maintain its product catalog online.",
    features: [
      "Product catalog and product details",
      "Product prices and condition (new or second-hand)",
      "Brand and stock information",
      "Admin product management",
      "Product image management",
      "Responsive layout for mobile and desktop",
    ],
    challenges: [
      "Structuring product filters and specs cleanly across varied hardware categories",
      "Handling product image uploads and catalog updates reliably in the admin view",
    ],
    lessons: [
      "Integrating Supabase storage and database queries with a typed React frontend",
      "Designing practical UI flows around real store inventory needs",
    ],
  },

  {
    id: "finora",
    title: "Finora",
    tagline: "Full-Stack Dual-Currency Finance",
    accent: "#059669",
    accentSecondary: "#f59e0b",
    description:
      "A full-stack personal finance web app for tracking income and expenses in both US dollars and Cambodian riel.",
    longDescription:
      "A personal finance application built for managing everyday income and expenses across US dollars (USD) and Cambodian riel (KHR). Each user account has isolated transaction history, per-currency balances, daily spending totals in Phnom Penh time, and persistent server-side sessions backed by PostgreSQL.",
    category: "Web",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Express",
      "Prisma",
      "PostgreSQL",
    ],
    image: "/projects/finora.png",
    github: "https://github.com/anthrowareen/Financial",
    demo: "https://finora-app-sage.vercel.app/",
    featured: true,
    problem:
      "Managing everyday personal finances in Cambodia often involves both US dollars and Cambodian riel, making it difficult to keep separate balances and daily spending organized in one place.",
    solution:
      "Built a full-stack web application using React, TypeScript, Express, Prisma, and PostgreSQL that tracks USD and KHR independently with exact decimal storage, transaction filtering, and secure session-based authentication.",
    features: [
      "Dual-currency tracking for US dollars (USD) and Cambodian riel (KHR)",
      "Dashboard showing per-currency balances, income, expenses, today's spending, and recent transactions",
      "Add, edit, and delete income and expense entries with categories, dates, and optional notes",
      "Transaction history filtering by type, currency, and date range",
      "User authentication with Argon2 password hashing and persistent 7-day server sessions",
      "Automated API and end-to-end tests using Vitest, Supertest, and Playwright",
    ],
    challenges: [
      "Keeping USD and KHR totals exact without floating-point rounding bugs",
      "Enforcing strict per-account session isolation and Phnom Penh daily cutoffs",
    ],
    lessons: [
      "Storing monetary values as PostgreSQL decimal(18,2) and validating inputs with Zod",
      "Building full API and browser regression coverage with Supertest and Playwright",
    ],
  },

  {
    id: "selfie-booth",
    title: "Selfie Booth",
    tagline: "Interactive Camera Studio",
    accent: "#f43f5e",
    accentSecondary: "#fb923c",
    description:
      "An interactive browser-based photo booth that lets users capture photos, apply filters, add stickers, and create photo strips.",
    longDescription:
      "A web-based photo booth application designed to provide an interactive photography experience directly in the browser. Users can access their camera, customize photos with filters and stickers, create photo-strip layouts, and keep their photos in a local gallery.",
    category: "Web",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js"],
    image: "/projects/selfiebooth.png",
    github: "https://github.com/anthrowareen/Selfie-Booth",
    demo: "https://selfie-booth-delta.vercel.app/",
    featured: false,
    problem:
      "Users need an accessible way to capture and customize photo-booth pictures without installing a separate application.",
    solution:
      "Built a browser-based photo booth with camera access, photo customization tools, photo-strip layouts, and a local gallery.",
    features: [
      "Browser camera access",
      "Photo filters",
      "Sticker customization",
      "Photo-strip layouts",
      "Local photo gallery",
    ],
    challenges: [
      "Managing browser camera permissions",
      "Handling photo customization",
    ],
    lessons: [
      "Working with browser media APIs",
      "Managing React component state",
    ],
  },

  {
    id: "personal-portfolio",
    title: "Personal Portfolio Website",
    tagline: "Developer Portfolio & Case Studies",
    accent: "#10b981",
    accentSecondary: "#38bdf8",
    description:
      "A responsive personal portfolio website showcasing my skills, projects, education, and journey as a Computer Science student.",
    longDescription:
      "Designed and developed a personal portfolio website to present my technical skills, completed projects, and academic background. The website provides a responsive experience across desktop and mobile devices, with theme switching and interactive sections.",
    category: "Frontend",
    status: "Actively Maintained",
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "Lucide React",
    ],
    image: "/projects/portfolio.png",
    github: "https://github.com/anthrowareen/NGORN-SIVGECH-PORTFOLIO",
    demo: "https://ngorn-sivgech-portfolio.vercel.app/",
    featured: false,
    problem:
      "I needed a professional online platform to showcase my technical skills, projects, and development progress when applying for internship opportunities.",
    solution:
      "Developed a responsive portfolio website with dedicated sections for personal information, skills, projects, education, and contact details.",
    features: [
      "Responsive design for desktop and mobile",
      "Dark and light themes",
      "Project showcase with detailed project information",
      "Skills and education sections",
      "Contact form",
      "Mobile-friendly navigation",
    ],
    challenges: [
      "Balancing rich glass visual effects with smooth 60fps scrolling on mobile phones",
      "Maintaining clear readability and contrast across both light and dark themes",
    ],
    lessons: [
      "Using GPU-composited transforms instead of per-frame CSS repaints and heavy blurs",
      "Structuring portfolio content cleanly through modular data files",
    ],
  },
];
