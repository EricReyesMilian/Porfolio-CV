import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Gamepad2,
  Github,
  GraduationCap,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  Send,
  Server,
  Sparkles,
  Star,
  Terminal,
  Trophy,
  Wrench,
  X,
  Zap,
} from 'lucide-react'
import {
  githubRepos,
  highlights,
  profile,
  projects,
  skillGroups,
  timeline,
  type Project,
} from './data/content'

type SkillIcon = 'code' | 'server' | 'layout' | 'gamepad' | 'algorithm' | 'tools'

const skillIcons = {
  code: Code2,
  server: Server,
  layout: LayoutGrid,
  gamepad: Gamepad2,
  algorithm: Zap,
  tools: Wrench,
}

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Programación competitiva', href: '#competitiva' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Contacto', href: '#contacto' },
]

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length > 0) {
          setActive(visible[0].target.id)
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])

  return active
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(['inicio', 'sobre-mi', 'proyectos', 'competitiva', 'experiencia', 'contacto'])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#inicio" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark">ER</span>
          <span className="brand__name">Eric Reyes<span className="brand__dot">.</span></span>
        </a>

        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav__link ${active === link.href.slice(1) ? 'nav__link--active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a className="btn btn--primary nav__cta" href="#contacto" onClick={() => setOpen(false)}>
            Hablemos <ArrowUpRight size={16} />
          </a>
        </nav>

        <button
          className="nav__toggle"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__glow hero__glow--one" aria-hidden="true" />
      <div className="hero__glow hero__glow--two" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <div className="hero__status">
            <span className="status-dot" />
            {profile.availability}
          </div>

          <p className="hero__eyebrow">
            <Terminal size={15} /> Hola, soy {profile.name.split(' ')[0]}
          </p>

          <h1 className="hero__title">
            Desarrollo software
            <br />
            <span className="hero__title-accent">con lógica y propósito.</span>
          </h1>

          <p className="hero__tagline">{profile.tagline}</p>

          <p className="hero__summary">{profile.summary}</p>

          <div className="hero__actions">
            <a href="#proyectos" className="btn btn--primary btn--lg">
              Ver proyectos <ArrowRight size={18} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn--ghost btn--lg">
              <Github size={18} /> GitHub
            </a>
          </div>

          <div className="hero__meta">
            <span><MapPin size={15} /> {profile.location}</span>
            <span><GraduationCap size={15} /> CS · Universidad de La Habana</span>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__card hero__card--main">
            <div className="hero__card-top">
              <span className="hero__card-label">Perfil profesional</span>
              <span className="hero__card-badge"><Check size={13} /> Verificado</span>
            </div>
            <img src={profile.avatar} alt="Retrato de Eric Reyes Milian" className="hero__avatar" />
            <h2>{profile.name}</h2>
            <p className="hero__card-role">{profile.role}</p>
            <div className="hero__card-chips">
              <span>Backend</span>
              <span>React + TS</span>
              <span>Game Dev</span>
              <span>Algoritmos</span>
            </div>
            <div className="hero__card-stats">
              <div><strong>1258</strong><span>Codeforces</span></div>
              <div><strong>ICPC</strong><span>Finalista 2026</span></div>
              <div><strong>10+</strong><span>Proyectos</span></div>
            </div>
          </div>
          <div className="hero__floating hero__floating--top">
            <Trophy size={18} /> Finalista Caribe ICPC 2026
          </div>
          <div className="hero__floating hero__floating--bottom">
            <Code2 size={18} /> C++ · C# · TypeScript · Python
          </div>
        </div>
      </div>

      <a href="#sobre-mi" className="hero__scroll" aria-label="Desplazarse a la siguiente sección">
        <span>Descubre más</span> <ChevronDown size={16} />
      </a>
    </section>
  )
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="section-heading">
      <span className="section-heading__eyebrow"><span className="eyebrow-line" />{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function Highlights() {
  return (
    <section className="section section--highlights">
      <div className="container highlights__grid">
        {highlights.map((item) => (
          <div className="highlight" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
            <small>{item.detail}</small>
          </div>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section" id="sobre-mi">
      <div className="container about__grid">
        <div>
          <SectionHeading
            eyebrow="Sobre mí"
            title="De la idea al código, pasando por la lógica."
          />
          <div className="about__text">
            <p>
              Soy estudiante de Ciencias de la Computación en la Universidad de La Habana y desarrollador
              enfocado en resolver problemas reales con software bien diseñado. Mi interés principal es el
              <strong> desarrollo backend y el diseño de bases de datos</strong>, pero disfruto trabajar en
              todas las capas de un producto.
            </p>
            <p>
              La programación competitiva me entrenó para pensar con eficiencia: ser finalista caribeño de
              ICPC 2026 y mantener un rating de 1258 en Codeforces no es solo un logro, es la forma en que
              abordo cada problema técnico. En Unity he construido sistemas de juego completos, y en la web
              he llevado un producto de e-commerce al navegador con React, TypeScript y Supabase.
            </p>
            <p>
              Busco una oportunidad donde pueda aportar código limpio, curiosidad y responsabilidad, y donde
              cada entrega sea una excusa para aprender algo nuevo.
            </p>
          </div>
          <div className="about__chips">
            <span><Check size={14} /> Resolución de problemas</span>
            <span><Check size={14} /> Código limpio</span>
            <span><Check size={14} /> Aprendizaje rápido</span>
            <span><Check size={14} /> Trabajo en equipo</span>
          </div>
        </div>

        <div className="about__panel">
          <div className="about__panel-header">
            <Code2 size={18} /> stack principal
          </div>
          <div className="terminal-lines">
            <div><span className="line-num">01</span><span className="line-key">lenguajes</span><span className="line-val">[C++, C#, TS, Python, SQL]</span></div>
            <div><span className="line-num">02</span><span className="line-key">backend</span><span className="line-val">[Node.js, Express, PostgreSQL]</span></div>
            <div><span className="line-num">03</span><span className="line-key">frontend</span><span className="line-val">[React, HTML, CSS, Vite]</span></div>
            <div><span className="line-num">04</span><span className="line-key">juegos</span><span className="line-val">[Unity, .NET, simulación 3D]</span></div>
            <div><span className="line-num">05</span><span className="line-key">tools</span><span className="line-val">[Git, Docker, Postman, Vercel]</span></div>
            <div className="terminal-cursor"><span className="line-num">06</span><span className="line-key">status</span><span className="line-val line-val--success">ready_to_ship<span className="cursor-block" /></span></div>
          </div>
          <div className="about__panel-footer">
            <span><Github size={15} /> {profile.github.replace('https://', '')}</span>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Abrir GitHub"><ArrowUpRight size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [image, setImage] = useState(project.image ?? '')

  return (
    <article className={`project-card project-card--${project.accent}`} style={{ animationDelay: `${index * 60}ms` }}>
      <div className="project-card__media">
        {image ? (
          <img src={image} alt={`Vista de ${project.title}`} loading="lazy" />
        ) : (
          <div className="project-card__code">
            <Terminal size={28} />
            <span>{project.tech.slice(0, 3).join(' · ')}</span>
          </div>
        )}
        {project.featured && <span className="project-card__featured"><Star size={12} fill="currentColor" /> Destacado</span>}
        {project.gallery && (
          <div className="project-card__thumbs" aria-label="Cambiar captura">
            {project.gallery.map((src, i) => (
              <button
                key={src}
                className={image === src ? 'thumb thumb--active' : 'thumb'}
                onClick={() => setImage(src)}
                aria-label={`Ver captura ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
      <div className="project-card__body">
        <span className="project-card__category">{project.category}</span>
        <h3>{project.title}</h3>
        <p className="project-card__summary">{project.summary}</p>
        <p className="project-card__description">{project.description}</p>
        <ul>
          {project.bullets.slice(0, 3).map((bullet) => (
            <li key={bullet}><Check size={14} /> {bullet}</li>
          ))}
        </ul>
        <div className="project-card__tech">
          {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
        </div>
        <div className="project-card__links">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="link-btn link-btn--primary">
              <ExternalLink size={15} /> Ver demo
            </a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="link-btn">
              <Github size={15} /> Código
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function Projects() {
  const [filter, setFilter] = useState<'todos' | 'web' | 'juegos' | 'algoritmos'>('todos')

  const filtered = projects.filter((project) => {
    if (filter === 'todos') return true
    if (filter === 'web') return project.id === 'iphone-universe' || project.id === 'cf-stats'
    if (filter === 'juegos') return project.id === 'attack-on-maze' || project.id === 'pixel-walle'
    return project.id === 'cp-library' || project.id === 'modelo-sir'
  })

  return (
    <section className="section section--projects" id="proyectos">
      <div className="container">
        <div className="projects__header">
          <SectionHeading
            eyebrow="Proyectos"
            title="Trabajo que demuestra capacidad de entrega."
            description="Cada proyecto es una decisión técnica tomada y un problema resuelto. Puedes explorar el código público o probar las demos en vivo."
          />
          <div className="filters" role="group" aria-label="Filtrar proyectos">
            {(['todos', 'web', 'juegos', 'algoritmos'] as const).map((item) => (
              <button
                key={item}
                className={`filter ${filter === item ? 'filter--active' : ''}`}
                onClick={() => setFilter(item)}
              >
                {item === 'todos' ? 'Todos' : item === 'web' ? 'Web' : item === 'juegos' ? 'Juegos' : 'Algoritmos'}
              </button>
            ))}
          </div>
        </div>

        <div className="projects__grid">
          {filtered.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
        </div>

        <div className="github-panel">
          <div className="github-panel__heading">
            <div>
              <span className="section-heading__eyebrow"><span className="eyebrow-line" />Actividad en GitHub</span>
              <h3>Repositorios más valorados</h3>
            </div>
            <a href={profile.github} target="_blank" rel="noreferrer" className="link-btn link-btn--primary">
              Ver perfil completo <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="repo-grid">
            {githubRepos.map((repo) => (
              <a href={repo.url} target="_blank" rel="noreferrer" className="repo-card" key={repo.name}>
                <div className="repo-card__top"><Github size={16} /> <ArrowUpRight size={14} /></div>
                <strong>{repo.name}</strong>
                <div className="repo-card__meta">
                  <span><span className="repo-lang" />{repo.language}</span>
                  <span><Star size={13} /> {repo.stars}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Competitive() {
  return (
    <section className="section section--competitive" id="competitiva">
      <div className="container competitive__grid">
        <div className="competitive__intro">
          <SectionHeading
            eyebrow="Programación competitiva"
            title="Resuelvo problemas bajo presión."
            description="La competencia me ha dado disciplina, velocidad mental y una base profunda de estructuras de datos y algoritmos — habilidades que aplico directamente al desarrollo de software."
          />
          <div className="awards">
            <div className="award award--gold">
              <div className="award__icon"><Trophy size={24} /></div>
              <div>
                <strong>Finalista Caribe · ICPC 2026</strong>
                <p>ICPC Latin America Caribbean Regional — una de las competencias universitarias de algoritmos más prestigiosas del mundo.</p>
              </div>
            </div>
            <div className="award">
              <div className="award__icon"><Award size={24} /></div>
              <div>
                <strong>Codeforces · Rating 1258</strong>
                <p>Rango Pupil, máximo histórico 1258. Handle <a href={profile.codeforces} target="_blank" rel="noreferrer">@figurante <ArrowUpRight size={12} /></a>.</p>
              </div>
            </div>
            <div className="award">
              <div className="award__icon"><Cpu size={24} /></div>
              <div>
                <strong>Base algorítmica sólida</strong>
                <p>Grafos, árboles, hashing, ordenamiento y programación dinámica en C++ y Python.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="competitive__card">
          <div className="competitive__card-header">
            <span>CODEFORCES</span>
            <span className="live-badge"><span className="status-dot" /> EN VIVO</span>
          </div>
          <div className="rating-gauge">
            <div className="rating-gauge__circle">
              <svg viewBox="0 0 200 200" aria-hidden="true">
                <defs>
                  <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#818cf8" />
                  </linearGradient>
                </defs>
                <circle cx="100" cy="100" r="84" className="gauge-track" />
                <circle cx="100" cy="100" r="84" className="gauge-progress" />
              </svg>
              <div className="rating-gauge__value">
                <strong>1258</strong>
                <span>Pupil</span>
              </div>
            </div>
          </div>
          <div className="competitive__stats">
            <div><strong>1258</strong><span>Rating actual</span></div>
            <div><strong>1258</strong><span>Máximo</span></div>
            <div><strong>Cuba</strong><span>País</span></div>
          </div>
          <div className="competitive__bars">
            <div className="bar-row"><span>Algorithm</span><div className="bar"><i style={{ width: '72%' }} /></div><span>1258</span></div>
            <div className="bar-row"><span>Data structures</span><div className="bar"><i style={{ width: '64%' }} /></div><span>DOMINIO</span></div>
            <div className="bar-row"><span>Problem solving</span><div className="bar"><i style={{ width: '84%' }} /></div><span>FUERTE</span></div>
          </div>
          <a href={profile.codeforces} target="_blank" rel="noreferrer" className="btn btn--primary btn--block">
            Ver perfil en Codeforces <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section section--skills">
      <div className="container">
        <SectionHeading
          eyebrow="Stack técnico"
          title="Herramientas que uso para construir."
          description="Un conjunto equilibrado entre sistemas, web, datos y videojuegos, con foco en la calidad del código y la resolución de problemas."
        />
        <div className="skills__grid">
          {skillGroups.map((group) => {
            const Icon = skillIcons[group.icon as SkillIcon]
            return (
              <div className="skill-card" key={group.title}>
                <div className="skill-card__icon"><Icon size={20} /></div>
                <h3>{group.title}</h3>
                <div className="skill-card__tags">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  const icons = {
    achievement: Trophy,
    work: BriefcaseBusiness,
    education: GraduationCap,
    project: Gamepad2,
  }

  return (
    <section className="section" id="experiencia">
      <div className="container experience__grid">
        <div>
          <SectionHeading
            eyebrow="Trayectoria"
            title="Hitos que explican mi progreso."
            description="Formación, competencias y proyectos que han construido mi criterio técnico."
          />
          <div className="download-card">
            <div className="download-card__icon"><Download size={20} /></div>
            <div>
              <strong>¿Prefieres verlo en un PDF?</strong>
              <p>Puedes importar estos datos a tu plantilla de CV favorita.</p>
            </div>
            <button onClick={() => window.print()} className="btn btn--ghost">Imprimir</button>
          </div>
        </div>

        <div className="timeline">
          {timeline.map((item) => {
            const Icon = icons[item.type as keyof typeof icons]
            return (
              <div className={`timeline__item timeline__item--${item.type}`} key={item.title}>
                <div className="timeline__marker"><Icon size={16} /></div>
                <div className="timeline__content">
                  <span className="timeline__period">{item.period}</span>
                  <h3>{item.title}</h3>
                  <span className="timeline__org">{item.org}</span>
                  <p>{item.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section section--contact" id="contacto">
      <div className="container contact__inner">
        <div className="contact__glow" aria-hidden="true" />
        <SectionHeading
          eyebrow="Contacto"
          title="¿Buscas un desarrollador con criterio y hambre de aprender?"
          description="Estoy abierto a oportunidades de desarrollo backend, web y videojuegos, así como a colaboraciones en proyectos interesantes."
        />
        <div className="contact__actions">
          <a href={`mailto:${profile.email}?subject=${encodeURIComponent('Oportunidad de desarrollo — Portfolio')}`} className="btn btn--primary btn--lg">
            <Mail size={18} /> Escribir por email
          </a>
          <a href={profile.telegram} target="_blank" rel="noreferrer" className="btn btn--ghost btn--lg">
            <Send size={18} /> Telegram @ericreyes19
          </a>
        </div>
        <div className="contact__details">
          <a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a>
          <span><MapPin size={16} /> {profile.location}</span>
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
          <a href={profile.codeforces} target="_blank" rel="noreferrer"><Trophy size={16} /> Codeforces</a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="brand">
          <span className="brand__mark">ER</span>
          <span className="brand__name">Eric Reyes<span className="brand__dot">.</span></span>
        </div>
        <p>Construido con React + TypeScript. Diseñado para mostrar trabajo, no solo palabras.</p>
        <div className="footer__links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={profile.codeforces} target="_blank" rel="noreferrer" aria-label="Codeforces"><Trophy size={18} /></a>
          <a href={profile.telegram} target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
        </div>
      </div>
    </footer>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      className={`back-to-top ${visible ? 'back-to-top--visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Volver arriba"
    >
      <ArrowDown size={18} style={{ transform: 'rotate(180deg)' }} />
    </button>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Projects />
        <Competitive />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <a href="#proyectos" className="mobile-cta" aria-label="Ver proyectos"><Sparkles size={18} /></a>
    </>
  )
}

export default App
