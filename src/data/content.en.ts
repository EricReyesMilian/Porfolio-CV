export type { Project, Shot } from "./content";

import type { Project } from "./content";

export const profile = {
  name: "Eric Reyes Milián",
  role: "Fullstack and game developer",
  education:
    "Third-year Computer Science student, MATCOM-University of Havana",
  tagline:
    "I build solid systems end to end: from the algorithm to the interface.",
  location: "Havana, Cuba",
  availability: "Available for development roles and internships",
  email: "ericreyesmilian05@gmail.com",
  telegram: "https://t.me/ericreyes19",
  github: "https://github.com/EricReyesMilian",
  codeforces: "https://codeforces.com/profile/figurante",
  avatar: "/images/eric-avatar.jpg",
  summary:
    "Third-year Computer Science student at the University of Havana, specializing in fullstack development. My favorite part of a project is planning the systems: applying good architecture practices so the project truly scales. I love learning and adapt easily to new technologies. I spend my free time programming video games, and I enjoy teaching: I have been a high-school math teacher and a teaching assistant for Computer Architecture. Competing in ICPC gave me strong skills for working under pressure, problem solving and teamwork.",
};

export const proofs = [
  {
    shape: "circle",
    value: "ICPC 2026",
    label: "Caribbean Finalist",
    detail: "Latin America Caribbean Regional",
    href: "#competitiva",
  },
  {
    shape: "square",
    value: "1258",
    label: "Codeforces rating",
    detail: "Pupil, @figurante",
    href: profile.codeforces,
  },
  {
    shape: "triangle",
    value: "137 commits",
    label: "Astarship contributor",
    detail: "Team product, deployed",
    href: "#proyectos",
  },
] as const;

export const projects: Project[] = [
  {
    id: "astarship",
    area: "web",
    title: "Astarship",
    category: "Full-stack, Team product",
    summary:
      "Platform for generating balanced travel itineraries with role-based validation.",
    description:
      "Team project (HAVING Fe) for Database Systems II and Software Engineering. Astarship lets agencies describe activities and attractions, build packages and generate itineraries that respect type proportions, category coverage and physical effort. I worked as a repository contributor (137 commits) on a real deployed product with a frontend and public API.",
    tech: [
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Python",
      "Tailwind",
    ],
    image: "/images/astarship-home.webp",
    imagePosition: "left center",
    demo: "https://astarship.vercel.app",
    repo: "https://github.com/alfonsotejeda/astarship",
    featured: true,
    lead: true,
    bullets: [
      "Role-based flows: administrator, guide, operations manager and tourist.",
      "Itinerary generation with effort, category and proportion constraints.",
      "React + TypeScript frontend and REST API with FastAPI/PostgreSQL.",
      "Deployed product: app on Vercel and Swagger API documentation.",
    ],
    accent: "blue",
  },
  {
    id: "iphone-universe",
    area: "web",
    title: "iPhone Universe",
    category: "Web app, E-commerce",
    summary:
      "Digital catalog for a Cuban small business: products, offers, orders and reviews.",
    description:
      "Sales web app developed for a small business in Cuba. I designed and built a complete catalog experience focused on conversion, with product management, offers, orders and customer reviews. The project is private, so I show the public demo and screenshots of the finished product.",
    tech: ["React", "TypeScript", "Supabase", "Vite", "Responsive design"],
    image: "/images/iphone-universe-home.webp",
    gallery: [
      { src: "/images/iphone-universe-home.webp", label: "Desktop" },
      { src: "/images/iphone-universe-mobile.webp", label: "Mobile" },
    ],
    demo: "https://iphones-universe.vercel.app",
    featured: true,
    bullets: [
      "Product catalog with offers and detailed product pages.",
      "Order flow and reviews integrated into the shopping experience.",
      "Responsive interface designed for mobile customers in Cuba.",
      "Continuous deployment with Vercel.",
    ],
    accent: "red",
  },
  {
    id: "traveler",
    area: "juegos",
    title: "Traveler",
    category: "Personal game, In development",
    summary: "Pirate exploration and adventure game made with Unity.",
    description:
      "Independent personal project, currently in development. A 3D game with a top-down camera where you explore an archipelago and sail a pirate ship.",
    tech: ["C#", "Unity", "Shaders"],
    image: "/images/traveler-isla.webp",
    gallery: [
      {
        src: "/images/traveler-isla.webp",
        label: "Island",
        alt: "Traveler: island with a house, a chest, palm trees and a docked ship",
      },
      {
        src: "/images/traveler-casa.webp",
        label: "House",
        alt: "Traveler: two characters next to a pink house",
      },
      {
        src: "/images/traveler-cofre.webp",
        label: "Chest",
        alt: "Traveler: two characters with keys next to a chest with two locks",
      },
      {
        src: "/images/traveler-barco.webp",
        label: "Ship",
        alt: "Traveler: pirate ship sailing and leaving a wake",
      },
      {
        src: "/images/traveler-atardecer.webp",
        label: "Sunset",
        alt: "Traveler: flower-covered island over an orange sea",
      },
      {
        src: "/images/traveler-agua.webp",
        label: "Open sea",
        alt: "Traveler: open sea between two sand islands",
      },
      {
        src: "/videos/traveler-oceano.mp4",
        label: "Ocean in the Unity editor",
        alt: "Unity editor video: the ocean is generated in blocks around the camera as it moves",
        video: { poster: "/images/traveler-oceano.webp", seconds: 9.2 },
      },
    ],
    slideshow: true,
    support: "https://t.me/ericreyes19",
    featured: true,
    lead: true,
    bullets: [
      "Sailing navigation with Rigidbody physics.",
      "Wave mesh water and a custom shader for the ship wake.",
      "Swappable characters, each with its own action kit.",
      "Island map organized on a hexagonal grid.",
    ],
    accent: "blue",
  },
  {
    id: "attack-on-maze",
    area: "juegos",
    title: "Attack on Maze",
    category: "Video game, Unity",
    summary:
      "Multiplayer maze game with AI, turns, traps and power-ups.",
    description:
      "Video game inspired by Attack on Titan developed in Unity/C#. Players compete to save a village while Titans evolve their behavior. The most starred project on my profile (10 stars) and a demonstration of game system design, AI and turn logic.",
    tech: ["C#", ".NET", "Unity", "Maze algorithms", "AI"],
    image: "/images/attack-on-maze-2.webp",
    gallery: [
      {
        src: "/images/attack-on-maze-1.webp",
        label: "Cover",
        alt: "Attack on Maze: game start screen",
      },
      {
        src: "/images/attack-on-maze-2.webp",
        label: "Match",
        alt: "Attack on Maze: match with Titans and players in the maze",
      },
      {
        src: "/images/attack-on-maze-3.webp",
        label: "Characters",
        alt: "Attack on Maze: character selection with special abilities",
      },
      {
        src: "/images/attack-on-maze-4.webp",
        label: "Maze",
        alt: "Attack on Maze: overview of the maze and the village",
      },
      {
        src: "/images/attack-on-maze-5.webp",
        label: "Titans",
        alt: "Attack on Maze: Titans advancing toward the walls",
      },
    ],
    slideshow: true,
    repo: "https://github.com/EricReyesMilian/AttackOnMaze",
    featured: true,
    bullets: [
      "Procedural maze generator where every tile is reachable.",
      "Titan AI that improves its decisions as the match progresses.",
      "Turn system, characters with abilities, traps and power-ups.",
      "Windows and Android builds included in the repository.",
    ],
    accent: "red",
  },
  {
    id: "pixel-walle",
    area: "juegos",
    title: "Pixel Wall-e Interpreter",
    category: "Interpreter, Unity",
    summary:
      "Translator from movement commands to pixel art for a Wall-e robot.",
    description:
      "Unity/C# interpreter that converts movement sequences into pixel art drawings so a Wall-e robot can physically reproduce them. Second-semester Programming project at MATCOM: trajectory optimization, color palette and sequence import/export.",
    tech: ["C#", ".NET 9", "Unity 6", "Image processing"],
    image: "/images/pixel-walle-interpreter.webp",
    repo: "https://github.com/EricReyesMilian/PixelWalleMatcom",
    featured: true,
    bullets: [
      "Optimized trajectory calculation from movement commands.",
      "Predefined color palette and input image handling.",
      "Export and import of command sequences.",
      "Reproducible simulation in the main Unity scene.",
    ],
    accent: "yellow",
  },
  {
    id: "cf-stats",
    area: "web",
    title: "CF Stats",
    category: "Web tool, Data",
    summary: "Codeforces statistics dashboard deployed on Vercel.",
    description:
      "Tool that consumes Codeforces data to visualize progress in competitive programming. Built with JavaScript and publicly deployed; a way to combine my passion for algorithms with web development.",
    tech: ["JavaScript", "REST API", "Vercel"],
    demo: "https://cf-stats-swart.vercel.app",
    repo: "https://github.com/EricReyesMilian/cf-stats",
    bullets: [
      "Consumption of the public Codeforces API.",
      "Rating and performance visualization in the browser.",
      "Continuous public deployment.",
    ],
    accent: "blue",
  },
  {
    id: "cp-library",
    area: "algoritmos",
    title: "CP Algorithms Library",
    category: "Algorithms library",
    summary: "Reusable collection of data structures and algorithms in C++.",
    description:
      "Personal library of algorithm and data structure implementations for competitive programming: trees, graphs, hashing, sorting and dynamic programming. Code organized for quick reuse during contests.",
    tech: ["C++", "STL", "Data structures", "Algorithms"],
    repo: "https://github.com/EricReyesMilian/cp-algorithms-library",
    bullets: [
      "Tested implementations of classic algorithms.",
      "Data structures for competitive programming problems.",
      "Basis of the training that led me to the ICPC 2026 Caribbean finals.",
    ],
    accent: "red",
  },
  {
    id: "modelo-sir",
    area: "algoritmos",
    title: "SIR Model",
    category: "Simulation, Python",
    summary:
      "SIR epidemiological model implemented and analyzed in a Jupyter Notebook.",
    description:
      "Simulation of the Susceptible–Infectious–Recovered epidemiological model with Python, focused on understanding epidemic evolution and communicating results through visualizations. A 1-star GitHub project.",
    tech: ["Python", "Jupyter", "NumPy", "Matplotlib"],
    repo: "https://github.com/EricReyesMilian/Modelo-SIR",
    bullets: [
      "Implementation of the SIR differential equation system.",
      "Visualization of the evolution of the three populations.",
      "Parameter and scenario analysis.",
    ],
    accent: "yellow",
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "C++", "C#", "Python", "SQL", "Prolog"],
  },
  {
    title: "Backend & data",
    items: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Supabase",
      "Database design",
      "REST API",
    ],
  },
  {
    title: "Frontend",
    items: ["React", "HTML", "CSS", "Vite", "Responsive design"],
  },
  {
    title: "Games & systems",
    items: [
      "Unity",
      ".NET",
      "3D simulation",
      "Gameplay logic",
      "MINIX / operating systems",
    ],
  },
  {
    title: "Algorithms",
    items: [
      "Data structures",
      "Graphs",
      "A* Search",
      "Dynamic programming",
      "Hashing",
      "Sorting",
    ],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Docker", "Postman", "Vercel"],
  },
];

// Ordenada cronológicamente: del hito más antiguo al más reciente.
// La línea de la sección Trayectoria recorre las tarjetas en este mismo orden.
export const timeline = [
  {
    period: "Sep 2024 — Jun 2025",
    title: "First year",
    org: "University of Havana · MATCOM",
    description: "Logic, Algebra, Mathematical Analysis and Programming.",
    type: "education",
  },
  {
    period: "2024 — 2025",
    title: "Programming and video game projects",
    org: "Attack on Maze · Pixel Wall-e · SIR Model",
    description:
      "Game development in Unity/C#, a pixel art interpreter and an epidemiological simulation in Python. More than 15 stars accumulated across public projects.",
    type: "project",
  },
  {
    period: "Sep 2025 — Jan 2026",
    title: "Second year",
    org: "University of Havana · MATCOM",
    description:
      "Data Structures and Algorithms, Discrete Math, Computer Architecture, Differential Equations, Database Systems I, Operating Systems, Probability, Ordinary Differential Equations and Numerical Mathematics.",
    type: "education",
  },
  {
    period: "2025 — Present",
    title: "Competitive programming",
    org: "Codeforces · Figurante",
    description:
      "Rating 1258 (pupil) with an all-time high of 1258. Constant training in algorithms and data structures in C++ and Python.",
    type: "achievement",
  },
  {
    period: "2025 — Present",
    title: "Web product development",
    org: "iPhone Universe · Private project",
    description:
      "Building a sales web app for a Cuban small business with React, TypeScript and Supabase: catalog, offers, orders and reviews.",
    type: "work",
  },
  {
    period: "2025 — 2026",
    title: "Astarship contributor",
    org: "HAVING Fe · Database Systems II and Software Engineering",
    description:
      "Full-stack development of Astarship (137 commits): a platform for generating balanced travel itineraries with roles, validations and production deployment.",
    type: "work",
  },
  {
    period: "2026",
    title: "Caribbean Finalist — ICPC 2026",
    org: "ICPC Latin America Caribbean Regional",
    description:
      "Qualified as a finalist in the Caribbean region of the International Collegiate Programming Contest, one of the world's most demanding algorithm competitions.",
    type: "achievement",
  },
  {
    period: "Sep 2026 — Present",
    title: "Third year · Semester I",
    org: "University of Havana · MATCOM",
    description:
      "Computer Networks, Declarative Programming, Statistics, Software Engineering, Optimization Models and Database Systems II.",
    type: "education",
  },
];

export const githubRepos = [
  {
    name: "astarship",
    stars: 5,
    language: "Python",
    url: "https://github.com/alfonsotejeda/astarship",
  },
  {
    name: "AttackOnMaze",
    stars: 10,
    language: "C#",
    url: "https://github.com/EricReyesMilian/AttackOnMaze",
  },
  {
    name: "PixelWalleMatcom",
    stars: 4,
    language: "C#",
    url: "https://github.com/EricReyesMilian/PixelWalleMatcom",
  },
  {
    name: "Proyecto-SMIPS-2025-2026",
    stars: 2,
    language: "Python",
    url: "https://github.com/EricReyesMilian/Proyecto-SMIPS-2025-2026",
  },
  {
    name: "cp-algorithms-library",
    stars: 1,
    language: "C++",
    url: "https://github.com/EricReyesMilian/cp-algorithms-library",
  },
  {
    name: "Modelo-SIR",
    stars: 1,
    language: "Jupyter",
    url: "https://github.com/EricReyesMilian/Modelo-SIR",
  },
];

/** Quotes orbiting the contact figure. They change on click. */
export const contactNotes = [
  [
    "I like building robust systems with good planning and documentation.",
    "I enjoy design challenges that push me to find the optimal solution.",
    "I like working in an organized way with agile methodologies.",
  ],
  [
    "I like taking a problem apart until it becomes simple.",
    "I enjoy building fast, clean interfaces.",
    "I love bringing worlds and mechanics to life in Unity.",
  ],
  [
    "Competitive programming taught me to think under pressure.",
    "I prefer clear code over clever code.",
    "Every delivery is an excuse to learn something new.",
  ],
  [
    "Teamwork turns an idea into a real product.",
    "I am as comfortable with a graph as with a database.",
    "I want to contribute from day one to a team that values detail.",
  ],
];
