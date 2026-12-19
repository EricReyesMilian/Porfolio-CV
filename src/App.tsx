import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  Gamepad2,
  Github,
  Globe,
  GraduationCap,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  Printer,
  Route,
  Send,
  Star,
  Terminal,
  Trophy,
  X,
} from "lucide-react";
import { Slideshow } from "./Slideshow";
import {
  buildTimelinePath,
  buildVerticalTimelinePath,
  type Point,
} from "./timelinePath";
import { techIcons } from "./data/techIcons";
import { profile } from "./data/content";
import type { Project } from "./data/content";
import { LanguageProvider, useI18n } from "./i18n";

const navLinks = [
  { label: "Sobre mí", id: "sobre-mi" },
  { label: "Proyectos", id: "proyectos" },
  { label: "Competitiva", id: "competitiva" },
  { label: "Trayectoria", id: "experiencia" },
];

const spyIds = ["inicio", ...navLinks.map((link) => link.id), "contacto"];

const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Oportunidad de desarrollo — Portfolio")}`;
const external = { target: "_blank", rel: "noreferrer" } as const;
const printableUrl = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/\/$/, "");

const floatingIcons = [
  { Icon: Lightbulb, color: "yellow", top: "17%", left: "3.5%", depth: 12 },
  { Icon: Route, color: "red", top: "48%", left: "2.5%", depth: 8 },
  { Icon: Terminal, color: "blue", top: "74%", left: "4%", depth: 14 },
  { Icon: Code2, color: "blue", top: "18%", left: "93%", depth: 16 },
  { Icon: Gamepad2, color: "yellow", top: "55%", left: "94%", depth: 10 },
];

/** Iconos flotantes del hero, con parallax suave solo con ratón y si hay movimiento permitido. */
function HeroOrnaments() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const canMove = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches;
    if (!element || !canMove) return;

    let frame = 0;
    const onMove = (event: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.setProperty(
          "--mouse-x",
          ((event.clientX / window.innerWidth - 0.5) * 2).toFixed(3),
        );
        element.style.setProperty(
          "--mouse-y",
          ((event.clientY / window.innerHeight - 0.5) * 2).toFixed(3),
        );
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="ornaments" ref={ref} aria-hidden="true">
      {floatingIcons.map(({ Icon, color, top, left, depth }, index) => (
        <span
          key={color + index}
          className={`floating-icon floating-icon--${color}`}
          style={{
            top,
            left,
            ["--depth" as string]: `${depth}px`,
            animationDelay: `${index * -1.3}s`,
          }}
        >
          <Icon size={26} strokeWidth={1.7} />
        </span>
      ))}
    </div>
  );
}

/* Un solo relevo para toda la página: mueve un grupo de formas cada vez. */
const accentSubscribers = new Set<() => void>();
let accentTimer: number | undefined;

function tickAccents() {
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const groups = [...accentSubscribers];
    if (groups.length) groups[Math.floor(Math.random() * groups.length)]();
  }
  accentTimer = window.setTimeout(tickAccents, 1800 + Math.random() * 1200);
}

function subscribeAccent(notify: () => void) {
  accentSubscribers.add(notify);
  if (accentTimer === undefined)
    accentTimer = window.setTimeout(tickAccents, 2400);
  return () => {
    accentSubscribers.delete(notify);
    if (accentSubscribers.size === 0 && accentTimer !== undefined) {
      window.clearTimeout(accentTimer);
      accentTimer = undefined;
    }
  };
}

/** Círculo, cuadrado y triángulo ICPC repetidos en las tarjetas, como en la foto. */
function CardAccents({ variant = 0 }: { variant?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [layout, setLayout] = useState(variant % 3);
  const locked = useRef(false);

  const applyShuffle = useCallback(() => {
    setLayout((current) => {
      const options = [0, 1, 2].filter((value) => value !== current);
      return options[Math.floor(Math.random() * options.length)];
    });
  }, []);

  const autoRef = useRef(applyShuffle);
  autoRef.current = applyShuffle;

  // Un cambio por visita (o por temporizador): nunca repite la posición anterior.
  useEffect(() => {
    const card = ref.current?.parentElement;
    if (!card) return;
    const unlock = () => {
      locked.current = false;
    };
    card.addEventListener("pointerleave", unlock);
    const unsubscribe = subscribeAccent(() => autoRef.current());
    return () => {
      card.removeEventListener("pointerleave", unlock);
      unsubscribe();
    };
  }, []);

  const shuffle = () => {
    if (locked.current) return;
    locked.current = true;
    applyShuffle();
  };

  return (
    <span
      ref={ref}
      className={`card-accents card-accents--${layout}`}
      aria-hidden="true"
    >
      <span className="shape shape--circle" onPointerEnter={shuffle} />
      <span className="shape shape--square" onPointerEnter={shuffle} />
      <span className="shape shape--triangle" onPointerEnter={shuffle} />
    </span>
  );
}

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function Brand() {
  return (
    <>
      <span className="brand__shapes" aria-hidden="true">
        <span className="brand__shape brand__shape--square" />
        <span className="brand__shape brand__shape--triangle" />
        <span className="brand__shape brand__shape--circle" />
      </span>
      <span className="sr-only">Eric Reyes Milian</span>
      <span className="brand__name" aria-hidden="true">
        <span className="brand__word">
          <span className="brand__initial brand__initial--blue">E</span>ric
        </span>{" "}
        <span className="brand__word">
          <span className="brand__initial brand__initial--red">R</span>eyes
        </span>{" "}
        <span className="brand__word">
          <span className="brand__initial brand__initial--yellow">M</span>ilian
        </span>
      </span>
    </>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(spyIds);
  const { lang, setLang, t } = useI18n();
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) =>
      event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`navbar ${scrolled || open ? "navbar--solid" : ""}`}>
      <div className="container navbar__inner">
        <a href="#inicio" className="brand" onClick={close}>
          <Brand />
        </a>

        <button
          type="button"
          className="nav__toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={t(open ? "Cerrar menú" : "Abrir menú")}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav
          id="menu"
          className={`nav ${open ? "nav--open" : ""}`}
          aria-label={t("Navegación principal")}
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="nav__link"
              aria-current={active === link.id ? "location" : undefined}
              onClick={close}
            >
              {t(link.label)}
            </a>
          ))}
          <a
            className="btn btn--primary btn--sm nav__cta"
            href="#contacto"
            onClick={close}
          >
            {t("Contacto")}
          </a>
          <button
            type="button"
            className="lang-toggle"
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            aria-label={
              lang === "es" ? "Switch to English" : "Cambiar a español"
            }
          >
            <Globe size={16} aria-hidden="true" />
            {lang === "es" ? "EN" : "ES"}
          </button>
        </nav>
      </div>
    </header>
  );
}

const nameInitialColors = ["blue", "red", "yellow"];

function Hero() {
  const { content, t } = useI18n();
  const { profile, proofs } = content;
  const nameParts = profile.name.split(" ");

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <HeroOrnaments />
      <div className="container">
        <div className="hero__inner">
          <div className="hero__content">
            <p className="status">
              <span className="status__dot" aria-hidden="true" />
              {profile.availability}
            </p>
            <h1
              id="hero-title"
              className="hero__name"
              aria-label={profile.name}
            >
              {nameParts.map((word, index) => (
                <span key={word}>
                  <span
                    className={`hero__initial hero__initial--${nameInitialColors[index % nameInitialColors.length]}`}
                  >
                    {word[0]}
                  </span>
                  {word.slice(1)}
                  {index < nameParts.length - 1 ? " " : ""}
                </span>
              ))}
            </h1>
            <p className="hero__role">{profile.role}</p>
            <p className="hero__tagline">{profile.tagline}</p>
            <p className="hero__education">{profile.education}.</p>

            <div className="actions">
              <a href="#proyectos" className="btn btn--primary">
                {t("Ver proyectos")}
              </a>
              <a href={profile.github} {...external} className="btn btn--ghost">
                <Github size={18} aria-hidden="true" /> GitHub
              </a>
              <a href={mailto} className="btn btn--ghost">
                <Mail size={18} aria-hidden="true" /> Email
              </a>
            </div>

            <p className="hero__print-contact">
              {profile.email} | {profile.telegram} | {profile.github} |{" "}
              {profile.codeforces}
            </p>
          </div>

          <figure className="portrait">
            <span className="portrait__frame">
              <CardAccents variant={0} />
              <img
                src={profile.avatar}
                alt={`${t("Retrato de")} ${profile.name}`}
                width={340}
                height={340}
              />
            </span>
            <figcaption>
              <MapPin size={15} aria-hidden="true" /> {profile.location}
            </figcaption>
          </figure>
        </div>

        <ul className="proofs" aria-label={t("Logros principales")}>
          {proofs.map((proof) => (
            <li key={proof.label}>
              <a
                className="proof"
                href={proof.href}
                {...(proof.href.startsWith("http") ? external : {})}
              >
                <span
                  className={`mark mark--${proof.shape}`}
                  aria-hidden="true"
                />
                <span className="proof__value">{proof.value}</span>
                <span className="proof__label">{proof.label}</span>
                <span className="proof__detail">{proof.detail}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Línea gruesa y discontinua entre el hero y "Sobre mí". */
function CutDivider() {
  return (
    <div className="cut-divider" aria-hidden="true">
      <span className="cut-divider__line" />
    </div>
  );
}

function SectionHeading({
  id,
  title,
  description,
}: {
  id: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

const backdropTones = ["blue", "red", "yellow"] as const;

/** Número pseudoaleatorio estable (0–1): el fondo es idéntico en cada carga. */
function seeded(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

/** Cuadrícula de 7 × 3 con desplazamiento aleatorio para que no se vea ordenada. */
const BACKDROP_COLUMNS = 7;
const BACKDROP_ROWS = Math.ceil(techIcons.length / BACKDROP_COLUMNS);

const backdropItems = techIcons.map((icon, index) => {
  const column = index % BACKDROP_COLUMNS;
  const row = Math.floor(index / BACKDROP_COLUMNS);
  const r = (offset: number) => seeded(index * 7 + offset);
  return {
    ...icon,
    tone: backdropTones[index % backdropTones.length],
    left: ((column + 0.5 + (r(1) - 0.5) * 0.7) / BACKDROP_COLUMNS) * 100,
    top: ((row + 0.5 + (r(2) - 0.5) * 0.7) / BACKDROP_ROWS) * 100,
    size: 38 + r(3) * 34,
    tilt: (r(4) - 0.5) * 28,
    duration: 11 + r(5) * 8,
    delay: -r(6) * 14,
    drift: (r(7) - 0.5) * 28,
  };
});

/** Logos de las tecnologías que uso, flotando muy tenues detrás de "Sobre mí". */
function TechBackdrop() {
  return (
    <div className="tech-backdrop" aria-hidden="true">
      {backdropItems.map((item) => (
        <span
          key={item.name}
          className={`tech-backdrop__icon tech-backdrop__icon--${item.tone}`}
          style={{
            top: `${item.top.toFixed(1)}%`,
            left: `${item.left.toFixed(1)}%`,
            ["--size" as string]: `${item.size.toFixed(0)}px`,
            ["--tilt" as string]: `${item.tilt.toFixed(1)}deg`,
            ["--duration" as string]: `${item.duration.toFixed(1)}s`,
            ["--delay" as string]: `${item.delay.toFixed(1)}s`,
            ["--drift" as string]: `${item.drift.toFixed(0)}px`,
          }}
        >
          <svg viewBox="0 0 24 24" focusable="false">
            <path d={item.path} />
          </svg>
        </span>
      ))}
    </div>
  );
}

function About() {
  const { content, t } = useI18n();
  const { profile, skillGroups } = content;

  return (
    <section
      className="section section--ideas"
      id="sobre-mi"
      aria-labelledby="about-title"
    >
      <TechBackdrop />
      <div className="container about">
        <div>
          <SectionHeading id="about-title" title={t("Sobre mí")} />
          <div className="about__text">
            <p>{profile.summary}</p>

            <p>
              {t(
                "Busco una oportunidad donde pueda aportar código limpio, curiosidad y responsabilidad, y donde cada entrega sea una excusa para aprender algo nuevo.",
              )}
            </p>
          </div>
        </div>

        <div className="stack">
          <CardAccents variant={2} />
          <h3>{t("Stack técnico")}</h3>
          <dl>
            {skillGroups.map((group) => (
              <div key={group.title}>
                <dt>{group.title}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function ProjectActions({ project }: { project: Project }) {
  const { t } = useI18n();
  if (!project.demo && !project.repo && !project.support) return null;

  return (
    <div className="project__actions">
      {project.demo && (
        <a
          href={project.demo}
          {...external}
          className="btn btn--primary btn--sm"
          aria-label={`${t("Ver demo de")} ${project.title}`}
        >
          <ExternalLink size={15} aria-hidden="true" /> {t("Ver demo")}
        </a>
      )}
      {project.repo && (
        <a
          href={project.repo}
          {...external}
          className="btn btn--ghost btn--sm"
          aria-label={`${t("Ver código de")} ${project.title}`}
        >
          <Github size={15} aria-hidden="true" /> {t("Código")}
        </a>
      )}
      {project.support && (
        <a
          href={project.support}
          {...external}
          className="btn btn--support btn--sm"
          aria-label={`${t("Apoyar el proyecto")}: ${project.title}`}
        >
          <Send size={15} aria-hidden="true" /> {t("Apoyar")} {project.title}
        </a>
      )}
    </div>
  );
}

function TechList({ tech }: { tech: string[] }) {
  const { t } = useI18n();
  return (
    <ul className="tags" aria-label={t("Tecnologías")}>
      {tech.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProjectMedia({ project }: { project: Project }) {
  const { t } = useI18n();
  const [image, setImage] = useState(project.image);
  const current = project.gallery?.find((shot) => shot.src === image);
  const isMobileShot =
    current?.label === "Móvil" || current?.label === "Mobile";

  if (project.slideshow && project.gallery) {
    return (
      <div className="project__media">
        <Slideshow shots={project.gallery} title={project.title} />
      </div>
    );
  }

  return (
    <div className="project__media">
      <img
        src={image}
        alt={current?.alt ?? `${t("Vista de")} ${project.title}`}
        className={
          isMobileShot ? "project__img project__img--contain" : "project__img"
        }
        style={
          project.imagePosition && !isMobileShot
            ? { objectPosition: project.imagePosition }
            : undefined
        }
        loading="lazy"
      />
      {project.gallery && (
        <div
          className="project__gallery"
          role="group"
          aria-label={`${t("Capturas de")} ${project.title}`}
        >
          {project.gallery.map((shot) => (
            <button
              key={shot.src}
              type="button"
              aria-pressed={image === shot.src}
              onClick={() => setImage(shot.src)}
            >
              {shot.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectPrintImage({ project }: { project: Project }) {
  return (
    <div className="project__print-media">
      <img
        src={project.image}
        alt=""
        aria-hidden="true"
        className="project__print-img"
      />
    </div>
  );
}

function ProjectPrintLinks({ project }: { project: Project }) {
  const { t } = useI18n();
  if (!project.demo && !project.repo) return null;

  return (
    <div className="project__print-links">
      {project.demo && (
        <span>
          {t("Demo")}: <a href={project.demo}>{printableUrl(project.demo)}</a>
        </span>
      )}
      {project.repo && (
        <span>
          {t("Repositorio")}:{" "}
          <a href={project.repo}>{printableUrl(project.repo)}</a>
        </span>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  lead = false,
  reverse = false,
  variant = 0,
}: {
  project: Project;
  lead?: boolean;
  reverse?: boolean;
  variant?: number;
}) {
  const { t } = useI18n();
  return (
    <article
      className={`project project--${project.accent} ${project.area === "juegos" ? "project--game" : ""} ${lead ? "project--lead" : ""} ${reverse ? "project--reverse" : ""}`}
    >
      <CardAccents variant={variant} />
      <ProjectMedia project={project} />
      <ProjectPrintImage project={project} />
      <div className="project__body">
        <p className="project__category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project__summary">{project.summary}</p>
        {lead && (
          <ul className="project__bullets">
            {project.bullets.slice(0, 3).map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        )}
        <TechList tech={project.tech} />
        <details>
          <summary>{t("Detalles del proyecto")}</summary>
          <p>{project.description}</p>
          <ul className="project__bullets">
            {project.bullets.slice(lead ? 3 : 0).map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </details>
        <ProjectActions project={project} />
        <ProjectPrintLinks project={project} />
      </div>
    </article>
  );
}

const filters = [
  { value: "todos", label: "Todos" },
  { value: "web", label: "Web" },
  { value: "juegos", label: "Juegos" },
  { value: "algoritmos", label: "Algoritmos" },
] as const;

function Projects() {
  const { content, t } = useI18n();
  const { projects, githubRepos, profile } = content;
  const [filter, setFilter] =
    useState<(typeof filters)[number]["value"]>("todos");

  const visible = projects.filter(
    (project) => filter === "todos" || project.area === filter,
  );
  const leads = visible.filter((project) => project.lead);
  const cards = visible.filter((project) => project.featured && !project.lead);
  const rows = visible.filter((project) => !project.featured);

  return (
    <section
      className="section section--tinted"
      id="proyectos"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <div className="projects__header">
          <SectionHeading
            id="projects-title"
            title={t("Trabajo que demuestra capacidad de entrega.")}
            description={t(
              "Cada proyecto es una decisión técnica tomada y un problema resuelto. Puedes explorar el código público o probar las demos en vivo.",
            )}
          />
          <div
            className="filters"
            role="group"
            aria-label={t("Filtrar proyectos")}
          >
            {filters.map((item) => (
              <button
                key={item.value}
                type="button"
                aria-pressed={filter === item.value}
                onClick={() => setFilter(item.value)}
              >
                {t(item.label)}
              </button>
            ))}
          </div>
        </div>

        {leads.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            lead
            reverse={index % 2 === 1}
            variant={index % 3}
          />
        ))}

        {cards.length > 0 && (
          <div className="projects__grid">
            {cards.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant={(index + 1) % 3}
              />
            ))}
          </div>
        )}

        {rows.length > 0 && (
          <ul className="project-rows">
            {rows.map((project) => (
              <li key={project.id}>
                <ProjectPrintImage project={project} />
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </div>
                <TechList tech={project.tech} />
                <ProjectActions project={project} />
                <ProjectPrintLinks project={project} />
              </li>
            ))}
          </ul>
        )}

        <div className="repos">
          <div className="repos__heading">
            <h3>{t("Repositorios más valorados")}</h3>
            <a href={profile.github} {...external} className="text-link">
              {t("Ver perfil en GitHub")}{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <ul>
            {githubRepos.map((repo) => (
              <li key={repo.name}>
                <a href={repo.url} {...external}>
                  <strong>{repo.name}</strong>
                  <span>{repo.language}</span>
                  <span className="repos__stars">
                    <Star size={13} aria-hidden="true" /> {repo.stars}
                    <span className="sr-only">
                      {t(repo.stars === 1 ? " estrella" : " estrellas")}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Competitive() {
  const { content, t } = useI18n();
  const { projects, profile } = content;
  const library = projects.find((project) => project.id === "cp-library");

  return (
    <section
      className="section"
      id="competitiva"
      aria-labelledby="competitive-title"
    >
      <div className="container">
        <SectionHeading
          id="competitive-title"
          title={t("Resuelvo problemas bajo presión.")}
          description={t(
            "La competencia me ha dado disciplina, velocidad mental y una base profunda de estructuras de datos y algoritmos, habilidades que aplico directamente al desarrollo de software.",
          )}
        />

        <div className="contest">
          <article className="contest__icpc">
            <CardAccents variant={0} />
            <span className="mark mark--circle" aria-hidden="true" />
            <h3>
              {t("Finalista Caribe")}
              <span>ICPC 2026</span>
            </h3>
            <p>
              {t(
                "ICPC Latin America Caribbean Regional, una de las competencias universitarias de algoritmos más prestigiosas del mundo.",
              )}
            </p>
          </article>

          <article className="contest__cf">
            <CardAccents variant={1} />
            <span className="mark mark--square" aria-hidden="true" />
            <h3>{t("Rating en Codeforces")}</h3>
            <p className="contest__rating">1258</p>
            <p>{t("Rango Pupil. Máximo histórico: 1258.")}</p>
            <a
              href={profile.codeforces}
              {...external}
              className="btn btn--ghost"
            >
              {t("Ver @figurante")}{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </article>
        </div>

        <p className="contest__base">
          <strong>{t("Base algorítmica:")}</strong>{" "}
          {t(
            "Grafos, árboles, hashing, ordenamiento y programación dinámica en C++ y Python.",
          )}{" "}
          {library?.repo && (
            <a href={library.repo} {...external} className="text-link">
              {t("Ver mi biblioteca de algoritmos")}{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </p>
      </div>
    </section>
  );
}

const timelineIcons = {
  achievement: Trophy,
  work: BriefcaseBusiness,
  education: GraduationCap,
  project: Gamepad2,
};

/** Separación entre la línea y el borde de las tarjetas, en píxeles. */
const TIMELINE_EDGE_INSET = 7;

/**
 * Mide dónde quedó cada marcador y dibuja la línea que los une en orden.
 * Se recalcula al cambiar el tamaño del contenedor o al cargar las fuentes,
 * así la línea siempre coincide con los hitos reales.
 */
function useTimelinePath() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGSVGElement>(null);
  const [shape, setShape] = useState<{
    d: string;
    width: number;
    height: number;
  } | null>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      // En pantallas pequeñas la línea se oculta por CSS y no hace falta medir.
      if (
        pathRef.current &&
        getComputedStyle(pathRef.current).display === "none"
      ) {
        setShape(null);
        return;
      }

      const box = container.getBoundingClientRect();
      const track = container
        .querySelector<HTMLElement>(".timeline__track")
        ?.getBoundingClientRect();
      if (!track) return;

      // En móvil los hitos se apilan en una columna y la línea es vertical.
      if (window.matchMedia("(max-width: 760px)").matches) {
        const markers = Array.from(
          container.querySelectorAll<HTMLElement>(".timeline__marker"),
        ).map((marker) => {
          const rect = marker.getBoundingClientRect();
          return {
            x: rect.left - box.left + rect.width / 2,
            y: rect.top - box.top + rect.height / 2,
          };
        });
        setShape({
          d: buildVerticalTimelinePath(markers),
          width: box.width,
          height: box.height,
        });
        return;
      }

      const rows: Point[][] = Array.from(
        container.querySelectorAll<HTMLElement>(".timeline__row"),
      ).map((row) =>
        Array.from(row.querySelectorAll<HTMLElement>(".timeline__marker"))
          // Dentro de una fila invertida el orden visual es el contrario al del DOM.
          .map((marker) => {
            const rect = marker.getBoundingClientRect();
            return {
              x: rect.left - box.left + rect.width / 2,
              y: rect.top - box.top + rect.height / 2,
            };
          })
          .sort((a, b) => a.x - b.x),
      );

      // Las filas impares se recorren de derecha a izquierda.
      const ordered = rows.map((row, index) =>
        index % 2 === 1 ? [...row].reverse() : row,
      );

      const d = buildTimelinePath(
        ordered,
        track.left - box.left + TIMELINE_EDGE_INSET,
        track.right - box.left - TIMELINE_EDGE_INSET,
      );
      setShape({ d, width: box.width, height: box.height });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    const media = window.matchMedia("(max-width: 760px)");
    media.addEventListener("change", measure);
    document.fonts?.ready.then(measure);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", measure);
    };
  }, []);

  return { containerRef, pathRef, shape };
}

function Experience() {
  const { content, t } = useI18n();
  const { timeline } = content;
  const { containerRef, pathRef, shape } = useTimelinePath();
  const timelineRows = Array.from(
    { length: Math.ceil(timeline.length / 2) },
    (_, index) => timeline.slice(index * 2, index * 2 + 2),
  );

  return (
    <section
      className="section section--tinted"
      id="experiencia"
      aria-labelledby="experience-title"
    >
      <div className="container experience">
        <div>
          <SectionHeading
            id="experience-title"
            title={t("Hitos que explican mi progreso.")}
            description={t(
              "Formación, competencias y proyectos que han construido mi criterio técnico.",
            )}
          />
          <button
            type="button"
            onClick={() => window.print()}
            className="btn btn--ghost print-button"
          >
            <Printer size={18} aria-hidden="true" />{" "}
            {t("Imprimir o guardar en PDF")}
          </button>
        </div>

        <div className="timeline" ref={containerRef}>
          <svg
            ref={pathRef}
            className="timeline__path"
            width={shape?.width}
            height={shape?.height}
            viewBox={shape ? `0 0 ${shape.width} ${shape.height}` : undefined}
            aria-hidden="true"
          >
            {shape && <path d={shape.d} />}
          </svg>
          <ol className="timeline__track">
            {timelineRows.map((row, rowIndex) => {
              const reversed = rowIndex % 2 === 1;
              return (
                <li className="timeline__row-wrapper" key={rowIndex}>
                  <ol
                    className={`timeline__row${reversed ? " timeline__row--reversed" : ""}`}
                  >
                    {row.map((item) => {
                      const Icon =
                        timelineIcons[item.type as keyof typeof timelineIcons];
                      return (
                        <li
                          className={`timeline__item timeline__item--${item.type}`}
                          key={item.title}
                        >
                          <span className="timeline__marker" aria-hidden="true">
                            <Icon size={15} />
                          </span>
                          <div className="timeline__body">
                            <p className="timeline__period">{item.period}</p>
                            <h3>{item.title}</h3>
                            <p className="timeline__org">{item.org}</p>
                            <p>{item.description}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function ContactOrbit() {
  const { content, t } = useI18n();
  const { contactNotes } = content;
  const [step, setStep] = useState(0);
  const [figure, setFigure] = useState(0);
  const figureRef = useRef(figure);
  const [phase, setPhase] = useState<"idle" | "in" | "out">("idle");
  const [fast, setFast] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(
    () => () => timers.current.forEach((id) => window.clearTimeout(id)),
    [],
  );

  const handleClick = () => {
    if (phase !== "idle") return;
    setFast(true);
    setPhase("in");
    timers.current.push(
      window.setTimeout(() => {
        setStep((current) => {
          const options = contactNotes
            .map((_, index) => index)
            .filter((index) => index !== current);
          return options[Math.floor(Math.random() * options.length)];
        });
        setFigure(() => {
          const next = (figureRef.current + 1) % 3;
          figureRef.current = next;
          return next;
        });
        setPhase("out");
      }, 420),
    );
    timers.current.push(
      window.setTimeout(() => {
        setPhase("idle");
        setFast(false);
      }, 1100),
    );
  };

  const shapes = ["circle", "square", "triangle"];

  return (
    <div className="orbit">
      <span className="orbit__spin">
        <span className="orbit__pulse">
          <button
            type="button"
            className={`orbit__shape ${fast ? "orbit__shape--fast" : ""}`}
            onClick={handleClick}
            aria-label={t("Cambiar figura y frases")}
          >
            {shapes.map((shape, index) => (
              <span
                key={shape}
                className={`orbit__figure orbit__figure--${shape} ${figure === index ? "orbit__figure--active" : ""}`}
              />
            ))}
          </button>
        </span>
      </span>
      <div
        className={`orbit__notes orbit__notes--${phase} orbit__notes--${shapes[figure]}`}
        aria-live="polite"
      >
        {contactNotes[step].map((note, index) => (
          <p key={index} className={`orbit__note orbit__note--${index}`}>
            <span className="orbit__note-text">{note}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

function Contact() {
  const { content, t } = useI18n();
  const { profile } = content;

  return (
    <section
      className="section contact"
      id="contacto"
      aria-labelledby="contact-title"
    >
      <div className="container contact__inner">
        <ContactOrbit />
        <div className="contact__copy">
          <SectionHeading
            id="contact-title"
            title={t(
              "¿Buscas un desarrollador con criterio y hambre de aprender?",
            )}
            description={t(
              "Estoy abierto a oportunidades de desarrollo backend, web y videojuegos, así como a colaboraciones en proyectos interesantes.",
            )}
          />
          <div className="actions">
            <a href={mailto} className="btn btn--primary">
              <Mail size={18} aria-hidden="true" /> {t("Escribir por email")}
            </a>
            <a href={profile.telegram} {...external} className="btn btn--ghost">
              <Send size={18} aria-hidden="true" /> Telegram @ericreyes19
            </a>
          </div>
          <p className="contact__email">{profile.email}</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="brand">
          <Brand />
        </div>
        <p>{t("Construido con React + TypeScript.")}</p>
        <div className="footer__links">
          <a href={profile.github} {...external} aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href={profile.codeforces} {...external} aria-label="Codeforces">
            <Trophy size={18} />
          </a>
          <a href={profile.telegram} {...external} aria-label="Telegram">
            <Send size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`back-to-top ${visible ? "back-to-top--visible" : ""}`}
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label={t("Volver arriba")}
    >
      <ArrowUp size={18} />
    </button>
  );
}

function App() {
  const { t } = useI18n();
  // Evita que el navegador restaure el scroll al recargar: siempre empezar arriba.
  useEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const toTop = () => {
      if (window.location.hash) return;
      const root = document.documentElement;
      const behavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      requestAnimationFrame(() => {
        root.style.scrollBehavior = behavior;
      });
    };

    toTop();
    window.addEventListener("pageshow", toTop);
    return () => {
      window.removeEventListener("pageshow", toTop);
      window.history.scrollRestoration = previous;
    };
  }, []);

  return (
    <>
      <a href="#contenido" className="skip-link">
        {t("Saltar al contenido")}
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <CutDivider />
        <About />
        <CutDivider />
        <Projects />
        <CutDivider />
        <Competitive />
        <CutDivider />
        <Experience />
        <CutDivider />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default function LocalizedApp() {
  return (
    <LanguageProvider>
      <App />
    </LanguageProvider>
  );
}
