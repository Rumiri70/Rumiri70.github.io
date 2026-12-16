import React from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Database,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Menu,
  Palette,
  Phone,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react'
import {
  siComposer,
  siDocker,
  siDrupal,
  siGithub,
  siGoogleanalytics,
  siGooglesearchconsole,
  siHubspot,
  siJavascript,
  siMongodb,
  siMysql,
  siNestjs,
  siNginx,
  siNodedotjs,
  siPhp,
  siPm2,
  siPostgresql,
  siReact,
  siTypescript,
  siUbuntu,
  siWordpress,
} from 'simple-icons'
import './styles.css'

const BASE_URL = import.meta.env.BASE_URL

function BrandLogo({ icon, label }) {
  if (!icon) {
    return <span className="logo-pill">{label}</span>
  }
  return (
    <span className="logo-pill">
      <svg
        className="brand-svg"
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill={`#${icon.hex}`}
      >
        <path d={icon.path} />
      </svg>
      <span>{label}</span>
    </span>
  )
}

function BrandMarkIcon({ icon, size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill={`#${icon.hex}`}
      style={{ flexShrink: 0 }}
    >
      <path d={icon.path} />
    </svg>
  )
}

const featuredProjects = [
  {
    number: '01',
    type: 'ENTERPRISE INTEGRATION · HRIS',
    title: 'ICRW – Factorial HRIS & Integrations',
    description:
      'HRIS implementation and payroll synchronization across Factorial, Microsoft Dynamics 365 Business Central, and Get Payroll.',
    image: `${BASE_URL}images/project-integrations.jpg`,
    imageAlt: 'Minimalist diagram of connected HRIS, API bridge, and payroll data modules',
    badge: 'Enterprise',
    url: '',
    stack: [
      { label: 'Factorial HRIS' },
      { label: 'Dynamics 365 BC' },
      { label: 'Get Payroll' },
      { label: 'REST APIs' },
    ],
  },
  {
    number: '02',
    type: 'EDTECH · LMS DEVELOPMENT',
    title: 'Teacher David Global',
    description:
      'Contracted LMS platform for driving theory courses, road sign quizzes, mock exams, and learner progress tracking.',
    image: `${BASE_URL}images/project-platforms.jpg`,
    imageAlt: 'Minimalist learning platform dashboard and course progress modules',
    url: 'https://teacherdavidglobal.com/',
    stack: [
      { label: 'LMS' },
      { label: 'React', icon: siReact },
      { label: 'Node.js', icon: siNodedotjs },
      { label: 'Assessments' },
    ],
  },
]

const projects = [
  {
    number: '03',
    type: 'RETAIL TECHNOLOGY · POS',
    title: 'UNC POS',
    description:
      'Cloud POS product for sales, orders, loyalty, inventory, and reporting across devices.',
    badge: 'Product',
    url: '',
    stack: [
      { label: 'React', icon: siReact },
      { label: 'Node.js', icon: siNodedotjs },
      { label: 'REST APIs' },
    ],
  },
  {
    number: '04',
    type: 'EDTECH · PRODUCT DEVELOPMENT',
    title: 'Skoola',
    description:
      'School software product built across frontend interfaces and backend workflows.',
    badge: 'Product',
    url: '',
    stack: [
      { label: 'TypeScript', icon: siTypescript },
      { label: 'Node.js', icon: siNodedotjs },
      { label: 'PostgreSQL', icon: siPostgresql },
    ],
  },
  {
    number: '05',
    type: 'LEARNING TECHNOLOGY · LMS',
    title: 'Open edX & Tutor',
    description:
      'Ubuntu & Docker LMS deployment with custom Elearn theming and SCORM 1.2 course setup.',
    badge: 'Implementation',
    url: '',
    stack: [
      { label: 'Open edX' },
      { label: 'Docker', icon: siDocker },
      { label: 'Ubuntu', icon: siUbuntu },
      { label: 'SCORM 1.2' },
    ],
  },
  {
    number: '06',
    type: 'CMS PLATFORMS · SIBASI LTD',
    title: 'Web & CMS Projects (Sibasi Ltd)',
    description:
      'WordPress and Drupal sites built, customized, migrated, and maintained at Sibasi Ltd—including BioVision Africa Trust and Infonet.',
    url: 'https://biovisionafricatrust.org/',
    stack: [
      { label: 'BioVision Africa Trust', icon: siWordpress },
      { label: 'Infonet – Biovision', icon: siDrupal },
      { label: 'Sibasi Academy', icon: siWordpress },
      { label: 'Sibasi Blog', icon: siDrupal },
      { label: 'APHF', icon: siWordpress },
      { label: 'PowerBI Masterclass', icon: siWordpress },
      { label: 'Lemon Glass', icon: siWordpress },
      { label: 'Upendo Livelihoods', icon: siWordpress },
      { label: 'SG Associates', icon: siWordpress },
      { label: 'RGS ECAPO', icon: siWordpress },
      { label: 'My Yai Foods', icon: siWordpress },
    ],
  },
]

const openSourceProjects = [
  {
    type: 'WORDPRESS PLUGIN',
    title: 'TEC Event Exporter & Importer',
    description:
      'Portable JSON export/import plugin for The Events Calendar with embedded images, URL replacement, and table sync.',
    url: 'https://github.com/Rumiri70/tec-event-exporter-importer',
    stack: [
      { label: 'WordPress', icon: siWordpress },
      { label: 'PHP', icon: siPhp },
      { label: 'GitHub', icon: siGithub },
    ],
  },
  {
    type: 'WORDPRESS PLUGIN',
    title: 'Resource Manager',
    description:
      'PDF document-management plugin with category/date filters, shortcode grids, and automatic first-page previews.',
    url: 'https://github.com/Rumiri70/Resource-Manager',
    stack: [
      { label: 'WordPress', icon: siWordpress },
      { label: 'PHP', icon: siPhp },
      { label: 'GitHub', icon: siGithub },
    ],
  },
]

const skills = [
  {
    icon: Terminal,
    title: 'Backend & APIs',
    items: [
      { label: 'Node.js', icon: siNodedotjs },
      { label: 'NestJS', icon: siNestjs },
      { label: 'PHP', icon: siPhp },
      { label: 'REST APIs' },
      { label: 'Auth & Data Sync' },
    ],
  },
  {
    icon: Code2,
    title: 'Frontend & Web Platforms',
    items: [
      { label: 'React', icon: siReact },
      { label: 'TypeScript', icon: siTypescript },
      { label: 'JavaScript', icon: siJavascript },
      { label: 'WordPress', icon: siWordpress },
      { label: 'Drupal', icon: siDrupal },
    ],
  },
  {
    icon: Database,
    title: 'Databases',
    items: [
      { label: 'PostgreSQL', icon: siPostgresql },
      { label: 'MySQL', icon: siMysql },
      { label: 'MongoDB', icon: siMongodb },
      { label: 'Mongoose' },
      { label: 'Neon' },
    ],
  },
  {
    icon: Cloud,
    title: 'Infrastructure & DevOps',
    items: [
      { label: 'Ubuntu', icon: siUbuntu },
      { label: 'Docker', icon: siDocker },
      { label: 'Nginx', icon: siNginx },
      { label: 'PM2', icon: siPm2 },
      { label: 'DNS & SSL/TLS' },
    ],
  },
  {
    icon: Layers3,
    title: 'Enterprise & LMS',
    items: [
      { label: 'Factorial HRIS' },
      { label: 'Dynamics 365 BC' },
      { label: 'Get Payroll' },
      { label: 'Open edX / Tutor' },
      { label: 'Entra ID · SSO / OIDC' },
    ],
  },
  {
    icon: Palette,
    title: 'Delivery & Analytics',
    items: [
      { label: 'GitHub', icon: siGithub },
      { label: 'Composer', icon: siComposer },
      { label: 'Google Analytics', icon: siGoogleanalytics },
      { label: 'Search Console', icon: siGooglesearchconsole },
      { label: 'SCORM 1.2' },
    ],
  },
]

const journey = [
  {
    date: 'SEP 2024 — PRESENT',
    title: 'Software Developer · Sibasi Ltd',
    description:
      'Web applications, WordPress and Drupal platforms, backend APIs, Linux/Docker VPS deployments, and enterprise integrations.',
    icon: BriefcaseBusiness,
  },
  {
    date: 'DEC 2022 — NOV 2025',
    title: 'Software Developer (Contract) · Teacher David Global',
    description:
      'Built the driving education LMS—sharpening skills in full-stack architecture, assessments, and progress tracking.',
    icon: BriefcaseBusiness,
  },
  {
    date: 'PART-TIME',
    title: 'Frontend & Backend Developer · UNC POS & Skoola',
    description:
      'Shipped frontend interfaces, backend APIs, and data models across both commercial products.',
    icon: Code2,
  },
  {
    date: 'EDUCATION',
    title: 'Diploma in Computer Science · Zetech University',
    description:
      'Core foundation in programming, software engineering, networking, and systems.',
    icon: GraduationCap,
  },
]

const certifications = [
  {
    issuer: 'HubSpot Academy',
    icon: siHubspot,
    title: 'SEO Certification',
    description:
      'Technical SEO fundamentals, site structure, and search discoverability.',
    status: 'Certified',
  },
  {
    issuer: 'HubSpot Academy',
    icon: siHubspot,
    title: 'Digital Marketing Certification',
    description:
      'Inbound strategy, campaign analytics, and digital growth for web platforms.',
    status: 'Certified',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#top" onClick={closeMenu}>
            <span className="brand-mark">JR</span>
            <span>
              john<span className="brand-dot">.</span>
            </span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={closeMenu}>
              About
            </a>
            <a href="#expertise" onClick={closeMenu}>
              Toolkit
            </a>
            <a href="#work" onClick={closeMenu}>
              Work
            </a>
            <a href="#journey" onClick={closeMenu}>
              Journey
            </a>
            <a href="#certifications" onClick={closeMenu}>
              Certifications
            </a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              Let's talk <ArrowUpRight size={15} />
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section
          className="hero-band"
          style={{ '--hero-bg': `url(${BASE_URL}images/hero-bg.jpg)` }}
        >
          <div className="hero container">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="status-dot" /> Software Engineer · Kenya
              </div>
              <h1>
                Building digital
                <br />
                <span className="serif-accent">things that matter.</span>
              </h1>
              <p className="hero-intro">
                Backend & API engineering, enterprise system integrations, and
                production web platforms built to run reliably.
              </p>
              <div className="hero-actions">
                <a className="button button-accent" href="#work">
                  Explore work <ArrowUpRight size={16} />
                </a>
                <a className="text-link" href="#about">
                  Overview <ArrowDownRight size={16} />
                </a>
              </div>
              <div className="hero-meta">
                <span>Backend & APIs</span>
                <span className="meta-line" />
                <span>System Integration</span>
                <span className="meta-line" />
                <span>Linux & Docker</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-glass-card">
                <div className="hero-glass-head">
                  <span>CORE STACK</span>
                  <span>KE</span>
                </div>
                <div className="hero-glass-logos">
                  {[
                    siNodedotjs,
                    siNestjs,
                    siPhp,
                    siReact,
                    siTypescript,
                    siDocker,
                    siPostgresql,
                    siWordpress,
                  ].map((icon) => (
                    <div
                      className="hero-glass-icon"
                      key={icon.slug}
                      title={icon.title}
                    >
                      <BrandMarkIcon icon={icon} size={18} />
                    </div>
                  ))}
                </div>
                <div className="hero-card-footer">
                  <span className="hero-card-tag">
                    <Sparkles size={14} /> Systems · APIs · Web
                  </span>
                  <span>Nairobi</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section container about-section" id="about">
          <div className="section-kicker">01 — About</div>
          <div className="about-grid">
            <h2>
              Technology is the tool.
              <br />
              <span className="serif-accent">Solving problems is the point.</span>
            </h2>
            <div className="about-copy">
              <p className="lead">
                I build dependable backend systems, APIs, enterprise
                integrations, and web platforms from design to deployment.
              </p>
              <p>
                Every product I’ve worked on—from HRIS and payroll integrations
                to LMS deployments, POS tools, and CMS platforms—has sharpened
                my skills across architecture, databases, and infrastructure.
              </p>
              <div className="about-footer">
                <span className="about-languages">
                  English & Kiswahili (Fluent)
                </span>
                <a
                  className="inline-link"
                  href="https://www.linkedin.com/in/john-rumiri-89b28624b/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn profile <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section container expertise-section" id="expertise">
          <div className="section-kicker">02 — Toolkit</div>
          <div className="section-heading-row">
            <h2>
              Core <span className="serif-accent">stack.</span>
            </h2>
            <p>Technologies and platforms I ship with in production.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, i) => {
              const Icon = skill.icon
              return (
                <article className="skill-card" key={skill.title}>
                  <div className="skill-top">
                    <span>0{i + 1}</span>
                    <Icon size={18} />
                  </div>
                  <h3>{skill.title}</h3>
                  <div className="logo-pills">
                    {skill.items.map((item) => (
                      <BrandLogo
                        key={item.label}
                        icon={item.icon}
                        label={item.label}
                      />
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="section container work-section" id="work">
          <div className="section-kicker">03 — Selected work</div>
          <div className="section-heading-row">
            <h2>
              Ideas into <span className="serif-accent">reality.</span>
            </h2>
            <p>
              Products, integrations, and platforms executed across enterprise
              and product teams.
            </p>
          </div>

          <div className="featured-grid">
            {featuredProjects.map((project) => (
              <article className="featured-card" key={project.number}>
                <div className="featured-media">
                  <img src={project.image} alt={project.imageAlt} />
                </div>
                <div className="featured-body">
                  <div className="featured-header">
                    <div>
                      <div className="project-type">
                        {project.number} · {project.type}
                      </div>
                      <h3>{project.title}</h3>
                    </div>
                    {project.url ? (
                      <a
                        className="circle-link"
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title}`}
                      >
                        <ArrowUpRight size={17} />
                      </a>
                    ) : (
                      <span className="private-label">{project.badge}</span>
                    )}
                  </div>
                  <p>{project.description}</p>
                  <div className="logo-pills">
                    {project.stack.map((item) => (
                      <BrandLogo
                        key={item.label}
                        icon={item.icon}
                        label={item.label}
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-tile" key={project.number}>
                <div className="featured-header">
                  <div>
                    <div className="project-type">
                      {project.number} · {project.type}
                    </div>
                    <h3>{project.title}</h3>
                  </div>
                  {project.url ? (
                    <a
                      className="circle-link"
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title}`}
                    >
                      <ArrowUpRight size={17} />
                    </a>
                  ) : (
                    <span className="private-label">{project.badge}</span>
                  )}
                </div>
                <p>{project.description}</p>
                <div className="logo-pills">
                  {project.stack.map((item) => (
                    <BrandLogo
                      key={item.label}
                      icon={item.icon}
                      label={item.label}
                    />
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="work-subblock">
            <div className="work-subhead">Open-Source WordPress Plugins</div>
            <div className="opensource-grid">
              {openSourceProjects.map((plugin) => (
                <a
                  className="opensource-card"
                  key={plugin.title}
                  href={plugin.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div>
                    <div className="opensource-top">
                      <div>
                        <div className="project-type">{plugin.type}</div>
                        <div className="opensource-title-row">
                          <BrandMarkIcon icon={siWordpress} size={18} />
                          <h3>{plugin.title}</h3>
                        </div>
                      </div>
                      <ArrowUpRight size={18} />
                    </div>
                    <p>{plugin.description}</p>
                  </div>
                  <div className="logo-pills">
                    {plugin.stack.map((item) => (
                      <BrandLogo
                        key={item.label}
                        icon={item.icon}
                        label={item.label}
                      />
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>

          <p className="work-note">
            Project descriptions reflect my areas of technical contribution
            across client and product teams.
          </p>
        </section>

        <section className="journey-section" id="journey">
          <div className="container journey-inner">
            <div className="section-kicker">04 — The journey</div>
            <h2>
              Always learning.
              <br />
              <span className="serif-accent">Always building.</span>
            </h2>
            <div className="timeline">
              {journey.map((item) => {
                const Icon = item.icon
                return (
                  <div className="timeline-item" key={`${item.date}-${item.title}`}>
                    <div className="timeline-date">{item.date}</div>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                    <Icon size={20} />
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section container certifications-section" id="certifications">
          <div className="section-kicker">05 — Certifications</div>
          <div className="section-heading-row">
            <h2>
              Verified <span className="serif-accent">credentials.</span>
            </h2>
            <p>Certified training in SEO and digital growth.</p>
          </div>
          <div className="cert-grid">
            {certifications.map((cert) => (
              <article className="cert-card" key={cert.title}>
                <div className="cert-top">
                  <span className="cert-issuer">
                    <BrandMarkIcon icon={cert.icon} size={16} />
                    <span>{cert.issuer}</span>
                  </span>
                  <span className="private-label">{cert.status}</span>
                </div>
                <h3>{cert.title}</h3>
                <p>{cert.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <div className="section-kicker">06 — Get in touch</div>
            <p className="contact-overline">
              Have a project, idea, or opportunity?
            </p>
            <h2>
              Let's make
              <br />
              <span className="serif-accent">something useful.</span>
            </h2>
            <a className="contact-email" href="mailto:johnrumiri70@gmail.com">
              johnrumiri70@gmail.com <ArrowUpRight size={18} />
            </a>
            <div className="social-links">
              <a href="tel:+254729173013">
                <Phone size={16} /> +254 729 173 013 <ArrowUpRight size={13} />
              </a>
              <a
                href="https://github.com/Rumiri70"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={16} /> GitHub <ArrowUpRight size={13} />
              </a>
              <a
                href="https://www.linkedin.com/in/john-rumiri-89b28624b/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer container">
        <a className="brand" href="#top">
          <span className="brand-mark">JR</span>
          <span>
            john<span className="brand-dot">.</span>
          </span>
        </a>
        <span>© {new Date().getFullYear()} John Rumiri. Built with intention.</span>
        <a href="#top" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
