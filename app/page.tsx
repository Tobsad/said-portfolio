import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Mic2,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";

const skills = [
  {
    title: "Inteligencia artificial",
    icon: BrainCircuit,
    items: ["LLM", "RAG", "LangGraph", "Azure OpenAI", "Vertex AI", "Gemini Live"],
  },
  {
    title: "Backend & APIs",
    icon: Terminal,
    items: ["Python", "FastAPI", "Gradio", "API REST"],
  },
  {
    title: "Frontend",
    icon: Code2,
    items: ["JavaScript", "React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Datos & herramientas",
    icon: Database,
    items: ["Pinecone", "PostgreSQL", "Git", "GitHub"],
  },
];

const experience = [
  {
    period: "Oct. 2023 — Oct. 2025",
    role: "Desarrollador de Inteligencia Artificial y Desarrollo Web",
    company: "LeoDanAI",
    description:
      "Participación en el desarrollo de soluciones de IA generativa, aplicaciones web y sistemas de consulta inteligente de documentos.",
    bullets: [
      "Integración de modelos de Azure OpenAI y Google Cloud Vertex AI para generación de texto e imágenes.",
      "Implementación de flujos RAG con LangGraph y Pinecone.",
      "Procesamiento documental: carga, fragmentación, almacenamiento y recuperación semántica de información.",
      "Desarrollo de servicios backend y API con Python, FastAPI y Gradio.",
      "Construcción de interfaces y componentes web para aplicaciones con capacidades de IA.",
    ],
  },
  {
    period: "Oct. 2025 — Mar. 2026",
    role: "Desarrollo de IA y plataforma web — OpenVoyage",
    company: "LeoDanAI · Producto OpenVoyage",
    description:
      "Desarrollo de funcionalidades para una plataforma de asistencia turística con IA conversacional y experiencias de voz en tiempo real.",
    bullets: [
      "Implementación de conversaciones por voz en tiempo real con FastRTC y Gradio WebRTC.",
      "Integración de Gemini Live para procesamiento de audio y generación de respuestas conversacionales.",
      "Desarrollo de GeminiHandler para gestionar sesiones e interacción con el flujo de audio.",
      "Implementación de mecanismos de interrupción de voz y respuestas mediante audio.",
      "Desarrollo de generación de itinerarios turísticos estructurados e integración de búsqueda de lugares.",
    ],
    link: "https://openvoyage.ai/",
  },
];

const projects = [
  {
    number: "01",
    category: "IA GENERATIVA · RAG",
    title: "Consulta inteligente de documentos",
    description:
      "Flujo para cargar documentos, dividir su contenido en fragmentos, almacenarlos en una base vectorial y recuperar contexto relevante para responder preguntas en lenguaje natural.",
    stack: ["Python", "LangGraph", "Pinecone", "FastAPI", "Azure OpenAI"],
  },
  {
    number: "02",
    category: "VOICE AI · TRAVEL TECH",
    title: "OpenVoyage",
    description:
      "Participación en el desarrollo de una plataforma de asistencia turística con un agente conversacional de voz en tiempo real, generación de itinerarios y búsqueda de destinos.",
    stack: ["FastRTC", "Gradio WebRTC", "Gemini Live", "Python"],
    link: "https://openvoyage.ai/",
  },
  {
    number: "03",
    category: "GENERATIVE AI",
    title: "Generación de contenido con IA",
    description:
      "Integración de modelos generativos para crear contenido de texto e imágenes dentro de aplicaciones y flujos de trabajo.",
    stack: ["Azure OpenAI", "Vertex AI", "Python"],
  },
];

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="nav container">
        <a className="brand" href="#inicio" aria-label="Inicio">
          <span className="brand-mark">S.</span>
          <span>SAID<span className="brand-dot">.</span></span>
        </a>
        <div className="nav-links">
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#habilidades">Habilidades</a>
        </div>
        <a className="nav-contact" href="mailto:saideslander@gmail.com">
          Hablemos <ArrowUpRight size={15} />
        </a>
      </nav>

      <section className="hero container" id="inicio">
        <div className="hero-copy">
          <div className="availability"><span /> SOFTWARE & AI DEVELOPER</div>
          <p className="hero-intro">Hola, soy</p>
          <h1>Said Eslander<br /><span>Torpoco Calzado.</span></h1>
          <p className="hero-description">
            Estudiante de Computación Científica en San Marcos y desarrollador
            interesado en construir soluciones útiles con software e
            inteligencia artificial.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#proyectos">
              Ver proyectos <ArrowUpRight size={17} />
            </a>
            <a className="button button-secondary" href="mailto:saideslander@gmail.com">
              Contactarme <Mail size={16} />
            </a>
          </div>
          <div className="hero-meta">
            <span><MapPin size={15} /> Lima, Perú</span>
            <span><GraduationCap size={16} /> UNMSM</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Panel decorativo de tecnologías">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="core-card">
            <div className="core-icon"><BrainCircuit size={38} /></div>
            <span className="core-label">BUILDING WITH</span>
            <strong>AI + CODE</strong>
            <span className="core-caption">Ideas into useful products.</span>
          </div>
          <div className="float-card float-top"><Sparkles size={16} /><span>Generative AI</span></div>
          <div className="float-card float-bottom"><Workflow size={16} /><span>Backend systems</span></div>
          <div className="visual-index">01 / 04</div>
        </div>
        <a href="#sobre-mi" className="scroll-cue"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
      </section>

      <section className="about section" id="sobre-mi">
        <div className="container about-grid">
          <div className="about-aside">
            <span className="eyebrow">01 — SOBRE MÍ</span>
            <div className="about-stamp"><Code2 size={28} /><span>LEARN<br />BY BUILDING</span></div>
          </div>
          <div className="about-content">
            <SectionHeading
              eyebrow="PERFIL"
              title="Tecnología con curiosidad y propósito."
            />
            <p className="about-lead">
              Soy estudiante de Computación Científica en la Universidad
              Nacional Mayor de San Marcos (UNMSM), con experiencia en
              desarrollo web e integración de soluciones de inteligencia
              artificial.
            </p>
            <p>
              Durante mi experiencia en LeoDanAI participé en el desarrollo de
              aplicaciones con IA generativa, sistemas RAG y asistentes
              conversacionales. Me interesa especialmente el desarrollo
              backend, los modelos de lenguaje, la interacción por voz en
              tiempo real y la construcción de productos tecnológicos.
            </p>
            <p>
              Disfruto aprender de forma práctica, investigar nuevas
              herramientas y resolver problemas técnicos. Fuera de la
              tecnología, me gusta tocar guitarra y jugar videojuegos.
            </p>
            <div className="about-facts">
              <div><strong>UNMSM</strong><span>Formación universitaria</span></div>
              <div><strong>IA + WEB</strong><span>Áreas de interés</span></div>
              <div><strong>LIMA, PE</strong><span>Ubicación</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="experience section container" id="experiencia">
        <SectionHeading
          eyebrow="02 — TRAYECTORIA"
          title="Experiencia profesional"
          text="Experiencia en desarrollo de soluciones de software e inteligencia artificial en LeoDanAI."
        />
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={item.period}>
              <div className="timeline-date">{item.period}</div>
              <div className="timeline-marker"><span /></div>
              <div className="timeline-card">
                <div className="timeline-topline">
                  <span className="company">{item.company}</span>
                  <span className="work-type">EXPERIENCIA</span>
                </div>
                <h3>{item.role}</h3>
                <p>{item.description}</p>
                <ul>
                  {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
                {item.link && <a className="text-link" href={item.link} target="_blank" rel="noreferrer">Visitar OpenVoyage <ArrowUpRight size={15} /></a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="projects section" id="proyectos">
        <div className="container">
          <SectionHeading
            eyebrow="03 — TRABAJO SELECCIONADO"
            title="Lo que he construido"
            text="Algunas soluciones y áreas de desarrollo en las que he participado durante mi experiencia profesional."
          />
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-card-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>
                <div className="project-icon">
                  {project.number === "01" ? <Database size={25} /> : project.number === "02" ? <Mic2 size={25} /> : <Sparkles size={25} />}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.stack.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                {project.link && <a className="text-link" href={project.link} target="_blank" rel="noreferrer">Ver plataforma <ArrowUpRight size={15} /></a>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="skills section container" id="habilidades">
        <SectionHeading
          eyebrow="04 — STACK TÉCNICO"
          title="Herramientas que utilizo"
          text="Tecnologías con las que he trabajado en proyectos académicos y profesionales."
        />
        <div className="skills-grid">
          {skills.map((group) => {
            const Icon = group.icon;
            return (
              <article className="skill-card" key={group.title}>
                <div className="skill-heading"><Icon size={20} /><h3>{group.title}</h3></div>
                <div className="tag-list">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            );
          })}
        </div>
        <div className="language-row">
          <div><span className="language-label">IDIOMAS</span><strong>Español</strong><span>Nativo</span></div>
          <div><strong>Inglés</strong><span>Básico</span></div>
        </div>
      </section>

      <section className="education section">
        <div className="container education-inner">
          <div>
            <span className="eyebrow">05 — FORMACIÓN</span>
            <h2>Aprendizaje continuo.</h2>
            <p>La base académica que acompaña mi desarrollo profesional.</p>
          </div>
          <div className="education-card">
            <div className="education-icon"><GraduationCap size={25} /></div>
            <div>
              <span className="education-label">UNIVERSIDAD</span>
              <h3>Universidad Nacional Mayor de San Marcos</h3>
              <p>Computación Científica · Lima, Perú</p>
            </div>
            <span className="education-seal">UNMSM</span>
          </div>
        </div>
      </section>

      <section className="contact section container" id="contacto">
        <span className="eyebrow">06 — CONTACTO</span>
        <h2>¿Tienes una idea<br />que podamos <span>construir?</span></h2>
        <p>Estoy abierto a conversar sobre oportunidades, tecnología y nuevos desafíos.</p>
        <a className="button button-primary contact-button" href="mailto:saideslander@gmail.com">
          Escríbeme <ArrowUpRight size={17} />
        </a>
        <div className="contact-details">
          <a href="mailto:saideslander@gmail.com"><Mail size={16} /> saideslander@gmail.com</a>
          <a href="tel:+51989882981">+51 989 882 981</a>
          <span><MapPin size={16} /> Lima, Perú</span>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#inicio"><span className="brand-mark">S.</span><span>SAID<span className="brand-dot">.</span></span></a>
          <span>Diseñado y desarrollado por Said Eslander.</span>
          <span>© {new Date().getFullYear()} · Todos los derechos reservados</span>
        </div>
      </footer>
    </main>
  );
}