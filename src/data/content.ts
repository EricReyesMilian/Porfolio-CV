export const profile = {
  name: "Eric Reyes Milián",
  role: "Desarrollador fullstack y de videojuegos",
  education:
    "Estudiante de 3er año de Ciencias de la Computación, MATCOM-Universidad de La Habana",
  tagline:
    "Construyo sistemas sólidos de principio a fin: del algoritmo a la interfaz.",
  location: "La Habana, Cuba",
  availability: "Disponible para roles de desarrollo y prácticas",
  email: "ericreyesmilian05@gmail.com",
  telegram: "https://t.me/ericreyes19",
  github: "https://github.com/EricReyesMilian",
  codeforces: "https://codeforces.com/profile/figurante",
  avatar: "/images/eric-avatar.jpg",
  summary:
    "Estudiante de 3er año de Ciencias de la Computación en la Universidad de La Habana, especializado en desarrollo fullstack. Mi parte favorita de un proyecto es planificar los sistemas: aplicar buenas prácticas de arquitectura para que el proyecto escale de verdad. Me gusta aprender y me adapto con facilidad a nuevas tecnologías. Mi tiempo libre lo dedico a programar videojuegos, y me encanta la docencia: he sido profesor de matemáticas en enseñanza media y alumno ayudante de Arquitectura de Computadoras. Competir en ICPC me dio buen manejo del trabajo bajo presión, la resolución de problemas y el trabajo en equipo.",
};

// Prueba social del hero. Cada forma identifica un logro.
export const proofs = [
  {
    shape: "circle",
    value: "ICPC 2026",
    label: "Finalista Caribe",
    detail: "Latin America Caribbean Regional",
    href: "#competitiva",
  },
  {
    shape: "square",
    value: "1258",
    label: "Rating en Codeforces",
    detail: "Pupil, @figurante",
    href: profile.codeforces,
  },
  {
    shape: "triangle",
    value: "137 commits",
    label: "Colaborador en Astarship",
    detail: "Producto en equipo, desplegado",
    href: "#proyectos",
  },
] as const;

export type Shot = {
  src: string;
  label: string;
  alt?: string;
  /** Si es un video: imagen de portada y duración en segundos. */
  video?: { poster: string; seconds: number };
};

export type Project = {
  id: string;
  title: string;
  category: string;
  area: "web" | "juegos" | "algoritmos";
  summary: string;
  description: string;
  tech: string[];
  image?: string;
  imagePosition?: string;
  gallery?: Shot[];
  /** La galería avanza sola, como carrusel. */
  slideshow?: boolean;
  demo?: string;
  repo?: string;
  /** Enlace para apoyar un proyecto en desarrollo. */
  support?: string;
  featured?: boolean;
  /** Se muestra a lo ancho, por encima de las tarjetas. */
  lead?: boolean;
  bullets: string[];
  accent: "blue" | "red" | "yellow";
};

export const projects: Project[] = [
  {
    id: "astarship",
    area: "web",
    title: "Astarship",
    category: "Full-stack, Producto en equipo",
    summary:
      "Plataforma para generar itinerarios turísticos equilibrados con validación por roles.",
    description:
      "Proyecto en equipo (HAVING Fe) para Bases de Datos II e Ingeniería de Software. Astarship permite a agencias describir actividades y atracciones, armar paquetes y generar itinerarios que respetan proporción por tipo, cobertura de categorías y esfuerzo físico. Trabajé como colaborador del repositorio (137 commits) en un producto real desplegado con frontend y API pública.",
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
      "Flujos por rol: administrador, guía, jefe de operaciones y turista.",
      "Generación de itinerarios con restricciones de esfuerzo, categorías y proporción.",
      "Frontend en React + TypeScript y API REST con FastAPI/PostgreSQL.",
      "Producto desplegado: app en Vercel y documentación Swagger de la API.",
    ],
    accent: "blue",
  },
  {
    id: "iphone-universe",
    area: "web",
    title: "iPhone Universe",
    category: "Aplicación web, E-commerce",
    summary:
      "Catálogo digital para una MIPYME cubana: productos, ofertas, pedidos y reseñas.",
    description:
      "Aplicación web de ventas desarrollada para una pequeña empresa en Cuba. Diseñé y construí una experiencia de catálogo completa orientada a conversión, con gestión de productos, ofertas, pedidos y reseñas de clientes. El proyecto es privado, por lo que se muestra la demo pública y capturas del producto terminado.",
    tech: ["React", "TypeScript", "Supabase", "Vite", "Diseño responsive"],
    image: "/images/iphone-universe-home.webp",
    gallery: [
      { src: "/images/iphone-universe-home.webp", label: "Escritorio" },
      { src: "/images/iphone-universe-mobile.webp", label: "Móvil" },
    ],
    demo: "https://iphones-universe.vercel.app",
    featured: true,
    bullets: [
      "Catálogo de productos con ofertas y fichas detalladas.",
      "Flujo de pedidos y reseñas integrado en la experiencia de compra.",
      "Interfaz responsive pensada para clientes móviles en Cuba.",
      "Despliegue continuo con Vercel.",
    ],
    accent: "red",
  },
  {
    id: "traveler",
    area: "juegos",
    title: "Traveler",
    category: "Videojuego personal, en desarrollo",
    summary: "Juego de exploración y aventura de piratas hecho en Unity.",
    description:
      "Proyecto personal independiente, actualmente en desarrollo. Un juego 3D con cámara cenital en el que se explora un mundo de islas y se navega en un barco pirata.",
    tech: ["C#", "Unity", "Shaders"],
    image: "/images/traveler-isla.webp",
    gallery: [
      {
        src: "/images/traveler-isla.webp",
        label: "Isla",
        alt: "Traveler: isla con una casa, un cofre, palmeras y un barco atracado",
      },
      {
        src: "/images/traveler-casa.webp",
        label: "Casa",
        alt: "Traveler: dos personajes junto a una casa rosada",
      },
      {
        src: "/images/traveler-cofre.webp",
        label: "Cofre",
        alt: "Traveler: dos personajes con llaves junto a un cofre con dos cerraduras",
      },
      {
        src: "/images/traveler-barco.webp",
        label: "Barco",
        alt: "Traveler: barco pirata navegando y dejando estela en el mar",
      },
      {
        src: "/images/traveler-atardecer.webp",
        label: "Atardecer",
        alt: "Traveler: isla cubierta de flores sobre un mar anaranjado",
      },
      {
        src: "/images/traveler-agua.webp",
        label: "Mar abierto",
        alt: "Traveler: mar abierto entre dos islas de arena",
      },
      {
        src: "/videos/traveler-oceano.mp4",
        label: "Océano en el editor de Unity",
        alt: "Video del editor de Unity: el océano se genera por bloques alrededor de la cámara al moverse",
        video: { poster: "/images/traveler-oceano.webp", seconds: 9.2 },
      },
    ],
    slideshow: true,
    support: "https://t.me/ericreyes19",
    featured: true,
    lead: true,
    bullets: [
      "Navegación a vela con física sobre Rigidbody.",
      "Agua con oleaje por malla y shader propio para la estela del barco.",
      "Personajes intercambiables, cada uno con su propio kit de acciones.",
      "Mapa de islas organizado en una grilla hexagonal.",
    ],
    accent: "blue",
  },
  {
    id: "attack-on-maze",
    area: "juegos",
    title: "Attack on Maze",
    category: "Videojuego, Unity",
    summary:
      "Juego de laberintos multijugador con IA, turnos, trampas y power-ups.",
    description:
      "Videojuego inspirado en Attack on Titan desarrollado en Unity/C#. Los jugadores compiten por salvar una aldea mientras los titanes evolucionan su comportamiento. El proyecto más valorado de mi perfil (10 estrellas) y una demostración de diseño de sistemas de juego, IA y lógica de turnos.",
    tech: ["C#", ".NET", "Unity", "Algoritmos de laberinto", "IA"],
    image: "/images/attack-on-maze-2.webp",
    gallery: [
      {
        src: "/images/attack-on-maze-1.webp",
        label: "Portada",
        alt: "Attack on Maze: pantalla de inicio del juego",
      },
      {
        src: "/images/attack-on-maze-2.webp",
        label: "Partida",
        alt: "Attack on Maze: partida con titanes y jugadores en el laberinto",
      },
      {
        src: "/images/attack-on-maze-3.webp",
        label: "Personajes",
        alt: "Attack on Maze: selección de personajes con habilidades especiales",
      },
      {
        src: "/images/attack-on-maze-4.webp",
        label: "Laberinto",
        alt: "Attack on Maze: vista general del laberinto y la aldea",
      },
      {
        src: "/images/attack-on-maze-5.webp",
        label: "Titanes",
        alt: "Attack on Maze: titanes avanzando hacia las murallas",
      },
    ],
    slideshow: true,
    repo: "https://github.com/EricReyesMilian/AttackOnMaze",
    featured: true,
    bullets: [
      "Generador procedural de laberintos donde todas las casillas son accesibles.",
      "IA de titanes que mejora sus decisiones a medida que avanza la partida.",
      "Sistema de turnos, personajes con habilidades, trampas y power-ups.",
      "Builds para Windows y Android incluidos en el repositorio.",
    ],
    accent: "red",
  },
  {
    id: "pixel-walle",
    area: "juegos",
    title: "Pixel Wall-e Interpreter",
    category: "Intérprete, Unity",
    summary:
      "Traductor de comandos de movimiento a pixel art para un robot Wall-e.",
    description:
      "Intérprete en Unity/C# que convierte secuencias de movimiento en dibujos de pixel art para que un robot Wall-e los reproduzca físicamente. Proyecto de segundo semestre de Programación en MATCOM: optimización de trayectorias, paleta de colores e importación/exportación de secuencias.",
    tech: ["C#", ".NET 9", "Unity 6", "Procesamiento de imágenes"],
    image: "/images/pixel-walle-interpreter.webp",
    repo: "https://github.com/EricReyesMilian/PixelWalleMatcom",
    featured: true,
    bullets: [
      "Cálculo de trayectorias optimizadas a partir de comandos de movimiento.",
      "Paleta de colores predefinida y manejo de imagen de entrada.",
      "Exportación e importación de secuencias de comandos.",
      "Simulación reproducible en la escena principal de Unity.",
    ],
    accent: "yellow",
  },
  {
    id: "cf-stats",
    area: "web",
    title: "CF Stats",
    category: "Herramienta web, Datos",
    summary: "Panel web de estadísticas de Codeforces desplegado en Vercel.",
    description:
      "Herramienta que consume datos de Codeforces para visualizar el progreso en programación competitiva. Construida con JavaScript y desplegada públicamente; una forma de combinar mi pasión por los algoritmos con desarrollo web.",
    tech: ["JavaScript", "API REST", "Vercel"],
    demo: "https://cf-stats-swart.vercel.app",
    repo: "https://github.com/EricReyesMilian/cf-stats",
    bullets: [
      "Consumo de la API pública de Codeforces.",
      "Visualización de rating y rendimiento en el navegador.",
      "Despliegue público continuo.",
    ],
    accent: "blue",
  },
  {
    id: "cp-library",
    area: "algoritmos",
    title: "CP Algorithms Library",
    category: "Biblioteca de algoritmos",
    summary: "Colección reutilizable de estructuras y algoritmos en C++.",
    description:
      "Biblioteca personal de implementaciones de algoritmos y estructuras de datos para programación competitiva: árboles, grafos, hashing, ordenamiento y programación dinámica. Código organizado para reutilización rápida durante competencias.",
    tech: ["C++", "STL", "Estructuras de datos", "Algoritmos"],
    repo: "https://github.com/EricReyesMilian/cp-algorithms-library",
    bullets: [
      "Implementaciones probadas de algoritmos clásicos.",
      "Estructuras de datos para resolver problemas de competencia.",
      "Base del entrenamiento que me llevó a la final Caribe ICPC 2026.",
    ],
    accent: "red",
  },
  {
    id: "modelo-sir",
    area: "algoritmos",
    title: "Modelo SIR",
    category: "Simulación, Python",
    summary:
      "Modelo epidemiológico SIR implementado y analizado en Jupyter Notebook.",
    description:
      "Simulación del modelo epidemiológico Susceptible–Infectado–Recuperado con Python, enfocada en entender la evolución de una epidemia y comunicar resultados mediante visualizaciones. Proyecto de 1 estrella en GitHub.",
    tech: ["Python", "Jupyter", "NumPy", "Matplotlib"],
    repo: "https://github.com/EricReyesMilian/Modelo-SIR",
    bullets: [
      "Implementación del sistema de ecuaciones diferenciales del modelo SIR.",
      "Visualización de la evolución de las tres poblaciones.",
      "Análisis de parámetros y escenarios.",
    ],
    accent: "yellow",
  },
];

export const skillGroups = [
  {
    title: "Lenguajes",
    items: ["TypeScript", "JavaScript", "C++", "C#", "Python", "SQL", "Prolog"],
  },
  {
    title: "Backend & datos",
    items: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Supabase",
      "Diseño de bases de datos",
      "API REST",
    ],
  },
  {
    title: "Frontend",
    items: ["React", "HTML", "CSS", "Vite", "Diseño responsive"],
  },
  {
    title: "Videojuegos & sistemas",
    items: [
      "Unity",
      ".NET",
      "Simulación 3D",
      "Lógica de gameplay",
      "MINIX / sistemas operativos",
    ],
  },
  {
    title: "Algoritmos",
    items: [
      "Estructuras de datos",
      "Grafos",
      "A* Search",
      "Programación dinámica",
      "Hashing",
      "Ordenamiento",
    ],
  },
  {
    title: "Herramientas",
    items: ["Git", "GitHub", "Docker", "Postman", "Vercel"],
  },
];

// Ordenada cronológicamente: del hito más antiguo al más reciente.
// La línea de la sección Trayectoria recorre las tarjetas en este mismo orden.
export const timeline = [
  {
    period: "Sep 2024 — Jun 2025",
    title: "1er año",
    org: "Universidad de La Habana · MATCOM",
    description: "Lógica, Álgebra, Análisis Matemático y Programación.",
    type: "education",
  },
  {
    period: "2024 — 2025",
    title: "Proyectos de programación y videojuegos",
    org: "Attack on Maze · Pixel Wall-e · Modelo SIR",
    description:
      "Desarrollo de juegos en Unity/C#, intérprete de pixel art y simulación epidemiológica en Python. Más de 15 estrellas acumuladas en proyectos públicos.",
    type: "project",
  },
  {
    period: "Sep 2025 — Ene 2026",
    title: "2do año",
    org: "Universidad de La Habana · MATCOM",
    description:
      "Estructuras de Datos y Algoritmos, Matemática Discreta, Arquitectura de Computadoras, Ecuaciones Diferenciales, Bases de Datos I, Sistemas Operativos, Probabilidades, Ordinarias y Matemática Numérica.",
    type: "education",
  },
  {
    period: "2025 — Actualidad",
    title: "Programación competitiva",
    org: "Codeforces · Figurante",
    description:
      "Rating 1258 (pupil) con máximo histórico de 1258. Entrenamiento constante en algoritmos y estructuras de datos en C++ y Python.",
    type: "achievement",
  },
  {
    period: "2025 — Actualidad",
    title: "Desarrollo de producto web",
    org: "iPhone Universe · Proyecto privado",
    description:
      "Construcción de una aplicación web de ventas para una MIPYME cubana con React, TypeScript y Supabase: catálogo, ofertas, pedidos y reseñas.",
    type: "work",
  },
  {
    period: "2025 — 2026",
    title: "Colaborador en Astarship",
    org: "HAVING Fe · Bases de Datos II e Ingeniería de Software",
    description:
      "Desarrollo full-stack de Astarship (137 commits): plataforma para generar itinerarios turísticos equilibrados con roles, validaciones y despliegue en producción.",
    type: "work",
  },
  {
    period: "2026",
    title: "Finalista Caribe — ICPC 2026",
    org: "ICPC Latin America Caribbean Regional",
    description:
      "Clasificado entre los finalistas de la región Caribe del Concurso Internacional de Programación Universitaria, una de las competencias de algoritmos más exigentes del mundo.",
    type: "achievement",
  },
  {
    period: "Sep 2026 — Actualidad",
    title: "3er año · Semestre I",
    org: "Universidad de La Habana · MATCOM",
    description:
      "Redes de Computadoras, Programación Declarativa, Estadística, Ingeniería de Software, Modelos de Optimización y Bases de Datos II.",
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

/** Frases que orbitan la figura de contacto. Se cambian al hacer clic. */
export const contactNotes = [
  [
    "Me gusta desarrollar sistemas robustos con buena planificación y documentación.",
    "Disfruto afrontar retos de diseño que me lleven a buscar la solución óptima.",
    "Me gusta trabajar de manera organizada con metodologias agiles.",
  ],
  [
    "Me gusta desarmar un problema hasta que queda simple.",
    "Disfruto construir interfaces rápidas y limpias.",
    "Me entusiasma dar vida a mundos y mecánicas en Unity.",
  ],
  [
    "La programación competitiva me enseñó a pensar bajo presión.",
    "Prefiero código claro antes que código ingenioso.",
    "Cada entrega es una excusa para aprender algo nuevo.",
  ],
  [
    "Trabajar en equipo convierte una idea en un producto real.",
    "Me muevo igual de bien en un grafo que en una base de datos.",
    "Quiero aportar desde el primer día a un equipo que valore el detalle.",
  ],
];
