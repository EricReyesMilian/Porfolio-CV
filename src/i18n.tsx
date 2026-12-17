import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import * as es from "./data/content";
import * as en from "./data/content.en";
import type { Project } from "./data/content";

export type Lang = "es" | "en";

type Content = {
  profile: typeof es.profile;
  proofs: ReadonlyArray<{
    shape: string;
    value: string;
    label: string;
    detail: string;
    href: string;
  }>;
  projects: Project[];
  skillGroups: ReadonlyArray<{ title: string; items: string[] }>;
  timeline: ReadonlyArray<{
    period: string;
    title: string;
    org: string;
    description: string;
    type: string;
  }>;
  githubRepos: ReadonlyArray<{
    name: string;
    stars: number;
    language: string;
    url: string;
  }>;
  contactNotes: string[][];
};

type I18n = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  content: Content;
  t: (text: string) => string;
};

/** Textos de la interfaz que no viven en src/data/content.ts. */
const ui: Record<string, string> = {
  "Sobre mí": "About me",
  Proyectos: "Projects",
  Competitiva: "Competitive",
  Trayectoria: "Experience",
  Contacto: "Contact",
  "Abrir menú": "Open menu",
  "Cerrar menú": "Close menu",
  "Navegación principal": "Main navigation",
  "Ver proyectos": "View projects",
  "Retrato de": "Portrait of",
  "Logros principales": "Main achievements",
  "De la idea al código, pasando por la lógica.":
    "From idea to code, through logic.",
  "Busco una oportunidad donde pueda aportar código limpio, curiosidad y responsabilidad, y donde cada entrega sea una excusa para aprender algo nuevo.":
    "I am looking for an opportunity where I can contribute clean code, curiosity and responsibility, and where every delivery is an excuse to learn something new.",
  "Stack técnico": "Technical stack",
  "Ver demo de": "View demo of",
  "Ver demo": "View demo",
  "Ver código de": "View code of",
  Código: "Code",
  Apoyar: "Support",
  "Apoyar el proyecto": "Support the project",
  Tecnologías: "Technologies",
  "Vista de": "View of",
  "Capturas de": "Screenshots of",
  "Detalles del proyecto": "Project details",
  Todos: "All",
  Web: "Web",
  Juegos: "Games",
  Algoritmos: "Algorithms",
  "Filtrar proyectos": "Filter projects",
  "Trabajo que demuestra capacidad de entrega.":
    "Work that proves my ability to deliver.",
  "Cada proyecto es una decisión técnica tomada y un problema resuelto. Puedes explorar el código público o probar las demos en vivo.":
    "Every project is a technical decision made and a problem solved. You can explore the public code or try the live demos.",
  "Repositorios más valorados": "Most starred repositories",
  "Ver perfil en GitHub": "View GitHub profile",
  " estrella": " star",
  " estrellas": " stars",
  "Resuelvo problemas bajo presión.": "I solve problems under pressure.",
  "La competencia me ha dado disciplina, velocidad mental y una base profunda de estructuras de datos y algoritmos, habilidades que aplico directamente al desarrollo de software.":
    "Competing has given me discipline, mental speed and a deep foundation in data structures and algorithms, skills I apply directly to software development.",
  "Finalista Caribe": "Caribbean Finalist",
  "ICPC Latin America Caribbean Regional, una de las competencias universitarias de algoritmos más prestigiosas del mundo.":
    "ICPC Latin America Caribbean Regional, one of the most prestigious university algorithm competitions in the world.",
  "Rating en Codeforces": "Codeforces rating",
  "Rango Pupil. Máximo histórico: 1258.":
    "Pupil rank. All-time high: 1258.",
  "Ver @figurante": "View @figurante",
  "Base algorítmica:": "Algorithmic foundation:",
  "Grafos, árboles, hashing, ordenamiento y programación dinámica en C++ y Python.":
    "Graphs, trees, hashing, sorting and dynamic programming in C++ and Python.",
  "Ver mi biblioteca de algoritmos": "View my algorithms library",
  "Hitos que explican mi progreso.": "Milestones that explain my progress.",
  "Formación, competencias y proyectos que han construido mi criterio técnico.":
    "Education, skills and projects that have built my technical judgment.",
  "Imprimir o guardar en PDF": "Print or save as PDF",
  "Cambiar figura y frases": "Change shape and quotes",
  "¿Buscas un desarrollador con criterio y hambre de aprender?":
    "Looking for a developer with judgment and a hunger to learn?",
  "Estoy abierto a oportunidades de desarrollo backend, web y videojuegos, así como a colaboraciones en proyectos interesantes.":
    "I am open to backend, web and game development opportunities, as well as collaborations on interesting projects.",
  "Escribir por email": "Write by email",
  "Construido con React + TypeScript. Diseñado para mostrar trabajo, no solo palabras.":
    "Built with React + TypeScript. Designed to show work, not just words.",
  "Volver arriba": "Back to top",
  "Saltar al contenido": "Skip to content",
  carrusel: "carousel",
  "Reanudar carrusel": "Resume carousel",
  "Pausar carrusel": "Pause carousel",
  Ver: "View",
};

const I18nContext = createContext<I18n | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const stored = window.localStorage.getItem("portfolio-lang");
    return stored === "en" || stored === "es" ? stored : "es";
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("portfolio-lang", lang);
  }, [lang]);

  const value = useMemo<I18n>(
    () => ({
      lang,
      setLang,
      content: (lang === "en" ? en : es) as Content,
      t: (text: string) => (lang === "en" ? ui[text] ?? text : text),
    }),
    [lang],
  );

  return (
    <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n debe usarse dentro de LanguageProvider");
  return context;
}
