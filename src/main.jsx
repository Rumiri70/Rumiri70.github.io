import React from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Github, Linkedin, Mail,
  Code2, Layers3, Database, Cloud, Network, Palette, Terminal,
  Menu, X, ExternalLink, BriefcaseBusiness, GraduationCap, Sparkles
} from 'lucide-react'
import './styles.css'

const projects = [
  {
    number: '01',
    type: 'SAAS · PRODUCT DEVELOPMENT',
    title: 'Teleki',
    description: 'A growing software product venture focused on practical digital tools for businesses. Product thinking, platform development and the work of turning ideas into usable software.',
    tags: ['SaaS', 'Product development', 'Web applications'],
    url: 'https://www.teleki.it.com/',
    accent: 'lavender',
  },
  {
    number: '02',
    type: 'RETAIL TECHNOLOGY · POS',
    title: 'UNC POS',
    description: 'Cloud-based point-of-sale platform for managing sales, orders, customers, loyalty, inventory, expenses and business reporting across devices.',
    tags: ['React', 'Cloud software', 'Business systems'],
    url: 'https://unc.teleki.it.com/register',
    accent: 'mint',
  },
  {
    number: '03',
    type: 'LEARNING TECHNOLOGY · LMS',
    title: 'Open edX & Tutor',
    description: 'Learning platform deployment and customisation using Tutor and Docker, including theme work, platform configuration and learning experience improvements.',
    tags: ['Open edX', 'Docker', 'Linux', 'Theming'],
    url: '',
    accent: 'peach',
  },
  {
    number: '04',
    type: 'WEB DEVELOPMENT · NON-PROFIT',
    title: 'BioVision Africa Trust',
    description: 'Website revamp and digital presentation work, with attention to content structure, responsive layouts, branding and maintainable WordPress implementation.',
    tags: ['WordPress', 'PHP', 'Responsive design'],
    url: 'https://biovisionafricatrust.org/',
    accent: 'blue',
  },
]

const skills = [
  { icon: Code2, title: 'Frontend development', text: 'React, JavaScript, TypeScript, HTML, CSS and responsive interfaces.' },
  { icon: Terminal, title: 'Backend development', text: 'Node.js, NestJS, REST APIs, application logic and integrations.' },
  { icon: Database, title: 'Databases', text: 'MongoDB, PostgreSQL, data modelling and database-driven applications.' },
  { icon: Cloud, title: 'Deployment & cloud', text: 'Docker, Linux, GitHub, Vite, Nginx, PM2 and deployment workflows.' },
  { icon: Network, title: 'Networking & systems', text: 'Networking concepts, configuration, troubleshooting and system setup.' },
  { icon: Palette, title: 'Design & experience', text: 'UI design, visual structure, usability and user-centred interfaces.' },
]

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#top" onClick={closeMenu}><span className="brand-mark">JR</span><span>john<span className="brand-dot">.</span></span></a>
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#expertise" onClick={closeMenu}>Expertise</a>
            <a href="#work" onClick={closeMenu}>Selected work</a>
            <a href="#journey" onClick={closeMenu}>Journey</a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> AVAILABLE FOR SELECT PROJECTS</div>
            <h1>Building digital<br/><span className="serif-accent">things that matter.</span></h1>
            <p className="hero-intro">I'm John Rumiriwanjiku, a software developer who enjoys turning complex ideas into useful, well-crafted digital experiences.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowUpRight size={17}/></a>
              <a className="text-link" href="#about">A little about me <ArrowDownRight size={17}/></a>
            </div>
            <div className="hero-meta">
              <span>BASED IN KENYA</span><span className="meta-line"/><span>SOFTWARE DEVELOPMENT · SYSTEMS · DESIGN</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="photo-frame">
              <div className="photo-placeholder">
                <div className="photo-initials">JR</div>
                <span>YOUR PHOTO GOES HERE</span>
              </div>
              <div className="photo-note"><Sparkles size={15}/> Curious by nature. Builder by practice.</div>
            </div>
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="floating-card"><span className="float-icon"><Code2 size={18}/></span><span><b>From idea</b><small>to implementation</small></span></div>
            <div className="hero-index">01 / 04</div>
          </div>
        </section>

        <section className="ticker" aria-label="Areas of work"><div className="ticker-track"><span>SOFTWARE DEVELOPMENT</span><i>✳</i><span>PRODUCT THINKING</span><i>✳</i><span>SYSTEM INTEGRATION</span><i>✳</i><span>USER EXPERIENCE</span><i>✳</i><span>SOFTWARE DEVELOPMENT</span><i>✳</i><span>PRODUCT THINKING</span></div></section>

        <section className="section container about-section" id="about">
          <div className="section-kicker">01 — ABOUT</div>
          <div className="about-grid">
            <h2>Technology is the tool.<br/><span className="serif-accent">Solving problems is the point.</span></h2>
            <div className="about-copy">
              <p className="lead">I’m a Computer Science graduate and software developer at Sibasi Ltd, working across software development, implementation and digital solutions.</p>
              <p>I enjoy the full journey: understanding a problem, shaping the experience, building the application, connecting systems and getting solutions ready for real-world use. My interests span full-stack development, SaaS products, learning technology, business systems and infrastructure.</p>
              <a className="inline-link" href="https://www.linkedin.com/in/john-rumiri-89b28624b/" target="_blank" rel="noreferrer">More about my professional journey <ArrowUpRight size={16}/></a>
            </div>
          </div>
        </section>

        <section className="section expertise-section" id="expertise">
          <div className="container">
            <div className="section-kicker">02 — WHAT I BRING</div>
            <div className="section-heading-row"><h2>My <span className="serif-accent">toolkit.</span></h2><p>A mix of engineering, systems thinking and creative problem-solving.</p></div>
            <div className="skills-grid">{skills.map((skill, i) => { const Icon = skill.icon; return <article className="skill-card" key={skill.title}><div className="skill-top"><span>0{i+1}</span><Icon size={22}/></div><h3>{skill.title}</h3><p>{skill.text}</p></article> })}</div>
            <div className="principles"><span>HOW I WORK</span><p>Understand the problem <b>→</b> Design the solution <b>→</b> Build with purpose <b>→</b> Improve continuously</p></div>
          </div>
        </section>

        <section className="section container work-section" id="work">
          <div className="section-kicker">03 — SELECTED WORK</div>
          <div className="section-heading-row"><h2>Ideas into <span className="serif-accent">reality.</span></h2><p>A selection of products, platforms and digital experiences I've contributed to.</p></div>
          <div className="projects-list">{projects.map(project => <article className={`project-card ${project.accent}`} key={project.number}>
            <div className="project-number">{project.number}</div>
            <div className="project-content"><div className="project-type">{project.type}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
            <div className="project-link">{project.url ? <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}><ArrowUpRight/></a> : <span className="private-label">IMPLEMENTATION WORK</span>}</div>
          </article>)}</div>
          <p className="work-note">Some work is delivered within client and team environments. Project descriptions focus on my areas of contribution and do not imply sole ownership.</p>
        </section>

        <section className="journey-section" id="journey">
          <div className="container journey-inner">
            <div className="section-kicker">04 — THE JOURNEY</div>
            <h2>Always learning.<br/><span className="serif-accent">Always building.</span></h2>
            <div className="timeline">
              <div className="timeline-item"><div className="timeline-date">2024 — PRESENT</div><div><h3>Software Developer · Sibasi Ltd</h3><p>Contributing to software development, implementations, integrations and digital solutions across client and product work.</p></div><BriefcaseBusiness size={20}/></div>
              <div className="timeline-item"><div className="timeline-date">EDUCATION</div><div><h3>Diploma in Computer Science · Zetech University</h3><p>Academic foundation in computing, programming, software development, networking and systems.</p></div><GraduationCap size={21}/></div>
              <div className="timeline-item"><div className="timeline-date">CERTIFICATION</div><div><h3>HubSpot SEO Certified</h3><p>Building an understanding of search optimisation and discoverability for digital experiences.</p></div><Layers3 size={20}/></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <div className="section-kicker">05 — GET IN TOUCH</div>
            <p className="contact-overline">HAVE A PROJECT, IDEA OR OPPORTUNITY?</p>
            <h2>Let's make<br/><span className="serif-accent">something useful.</span></h2>
            <a className="contact-email" href="mailto:hello@johnrumiri.com">Let's start a conversation <ArrowUpRight/></a>
            <div className="social-links">
              <a href="https://github.com/Rumiri70" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a>
              <a href="https://www.linkedin.com/in/john-rumiri-89b28624b/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a>
              <a href="mailto:hello@johnrumiri.com"><Mail size={17}/> Email <ArrowUpRight size={13}/></a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer container"><a className="brand" href="#top"><span className="brand-mark">JR</span><span>john<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} John Rumiriwanjiku. Built with intention.</span><a href="#top" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
