import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown, ArrowDownRight, ArrowUp, ArrowUpRight, Braces, Code2, Database,
  Github, Linkedin, MapPin, Menu, MessageCircle, MousePointer2, Network, Phone, X,
} from 'lucide-react'
import Scene from './Scene.jsx'

gsap.registerPlugin(ScrollTrigger)

const ease = [0.22, 1, 0.36, 1]
const rise = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease } } }
const groups = [
  { icon: Code2, label: 'Languages & frontend', skills: ['JavaScript', 'HTML5', 'CSS3', 'React.js', 'React Hooks', 'React Router', 'Context API', 'DOM Manipulation'] },
  { icon: Network, label: 'Backend & APIs', skills: ['Node.js', 'Express.js', 'REST APIs', 'API Integration'] },
  { icon: Database, label: 'Data & tools', skills: ['MongoDB', 'Local Storage', 'Git', 'GitHub', 'VS Code', 'Postman'] },
]
const projects = [
  {
    title: 'Perplexity — AI Chatbot', type: 'chat',
    technologies: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    description: 'Developed an AI chatbot application with a React-based frontend and an Express.js backend. Integrated backend APIs and MongoDB to support application data handling and chatbot functionality.',
  },
  {
    title: 'Smart Restaurant Management System', type: 'restaurant',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO'],
    description: 'Developed a QR-based restaurant ordering workflow connecting customers, administration, and kitchen operations. Implemented order management features including kitchen order forwarding, waiter-call functionality, preparation-time handling, and billing workflows.',
  },
  {
    title: 'Crime Report Dashboard', type: 'dashboard',
    technologies: ['HTML', 'CSS', 'JavaScript', 'DOM', 'Local Storage'],
    description: 'Created a dashboard to display and manage crime-report records, including report ID, person name, crime type, city, and status. Used JavaScript DOM manipulation and Local Storage to manage and persist records in the browser.',
  },
]

function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion()
  const variants = reduced ? { hidden: { opacity: 1 }, visible: { opacity: 1 } } : rise
  return <motion.div className={className} variants={variants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} transition={{ delay: reduced ? 0 : delay }}>{children}</motion.div>
}

function Header({ progress }) {
  const [open, setOpen] = useState(false)
  const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience'], ['Education', '#education'], ['Contact', '#contact']]
  return <>
    <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
    <header className="site-header flex items-center justify-between">
      <a className="brand flex items-center gap-2.5" href="#top" aria-label="Asmit Mishra, home"><span className="brand-mark">a<span>.</span></span><span className="brand-name">ASMIT MISHRA<span>DEVELOPER · BUILDER</span></span></a>
      <nav className={open ? 'desktop-nav nav-open' : 'desktop-nav'} aria-label="Main navigation">
        {links.map(([label, target], index) => <a key={target} href={target} onClick={() => setOpen(false)}>{label}<span>0{index + 1}</span></a>)}
      </nav>
      <a className="header-cta magnetic" data-magnetic href="mailto:asmit312mishra@gmail.com">LET’S TALK <ArrowUpRight size={15} /></a>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
    </header>
  </>
}

function Hero() {
  return <section className="hero" id="top">
    <div className="hero-gridline" />
    <div className="hero-content">
      <motion.div className="eyebrow" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.6 }}><span className="status-dot" /> MERN STACK DEVELOPER <span className="eyebrow-location"><MapPin size={12} /> LUCKNOW, UTTAR PRADESH</span></motion.div>
      <h1><motion.span className="hero-line" initial={{ opacity: 0, y: 46 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.33, duration: 0.78, ease }}>Full-stack</motion.span><motion.span className="hero-line hero-line-second" initial={{ opacity: 0, y: 46 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.49, duration: 0.78, ease }}>web <span className="hero-outline">developer.</span></motion.span></h1>
      <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.7 }}>
        <p>MERN stack developer<br className="desktop-break" /> B.Tech CSE · 2027 graduate.</p>
        <a className="round-link" href="#projects" aria-label="Explore projects"><ArrowDown size={18} /></a>
      </motion.div>
      <div className="hero-socials"><a href="https://github.com/asmitmishra234" target="_blank" rel="noreferrer"><Github size={15} /> GITHUB <ArrowUpRight size={11} /></a><a href="https://linkedin.com/in/asmit-mishra-70b794342" target="_blank" rel="noreferrer"><Linkedin size={15} /> LINKEDIN <ArrowUpRight size={11} /></a></div>
    </div>
    <motion.div className="hero-visual" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45, duration: 1.3, ease }}><Scene /><span className="visual-label visual-label-top"><span>B.TECH CSE · 2027</span> FULL-STACK DEVELOPMENT</span><span className="visual-label visual-label-bottom"><span>REACT</span> <i>✳</i> <span>NODE</span> <i>✳</i> <span>MONGODB</span></span><span className="orbit-note">MERN STACK<br />APPLICATIONS</span></motion.div>
    <div className="hero-index"><span>01</span><span className="hero-index-rule" /><span>06</span></div>
    <div className="hero-foot"><span>FULL-STACK WEB DEVELOPMENT</span><span>SCROLL TO EXPLORE <ArrowDownRight size={13} /></span><span>LUCKNOW, UTTAR PRADESH</span></div>
  </section>
}

function Marquee() {
  const items = ['JAVASCRIPT', 'REACT.JS', 'NODE.JS', 'EXPRESS.JS', 'MONGODB']
  return <div className="marquee" aria-label="JavaScript, React, Node, Express, MongoDB"><div className="marquee-track">{[...items, ...items].map((item, i) => <span key={`${item}-${i}`}>{item}<i>✳</i></span>)}</div></div>
}

function About() {
  return <section className="section about-section" id="about">
    <Reveal className="section-kicker"><span>01 / ABOUT</span><span className="kicker-line" /><span className="kicker-aside">A SHORT INTRODUCTION</span></Reveal>
    <div className="about-layout">
      <Reveal className="about-heading"><h2>Focused on<br />the <em>MERN</em><br /><span>stack.</span></h2><div className="hand-note"><ArrowDownRight size={21} /><span>full-stack<br />web development</span></div></Reveal>
      <Reveal className="about-copy" delay={0.1}><div className="copy-marker"><span>AM</span><span>01 — 06</span></div><p className="copy-lead">MERN Stack Developer<br /><span>B.Tech CSE · 2027 graduate</span></p><p>B.Tech Computer Science and Engineering student graduating in 2027, focused on full-stack web development with the MERN stack. Hands-on experience building web applications using JavaScript, React, Node.js, Express.js, and MongoDB, along with REST API development and integration, React Hooks, and responsive UI development.</p><p>Interested in building reliable, user-friendly applications and seeking an entry-level full-stack or software development opportunity.</p><p className="career-interest">Career interest: MERN Stack Development and Software Engineering.</p><a className="text-link" href="#contact">GET IN TOUCH <ArrowUpRight size={15} /></a></Reveal>
    </div>
  </section>
}

function Skills() {
  return <section className="section skills-section" id="skills">
    <Reveal className="section-kicker"><span>02 / TECHNICAL SKILLS</span><span className="kicker-line" /><span className="kicker-aside">TOOLS FROM THE RESUME</span></Reveal>
    <Reveal className="skills-intro"><h2>Built with<br /><span>the MERN stack.</span></h2><p>Technical skills listed<br className="desktop-break" /> in my resume.</p></Reveal>
    <div className="skill-groups">{groups.map((group, index) => <Reveal className="skill-group" key={group.label} delay={index * 0.08}><div className="skill-group-top"><div className="skill-icon"><group.icon size={19} strokeWidth={1.5} /></div><span>0{index + 1}</span></div><h3>{group.label}</h3><div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></Reveal>)}</div>
  </section>
}

function ProjectArtwork({ type }) {
  if (type === 'chat') return <div className="chat-art" aria-label="Abstract illustration of the AI chatbot interface">
    <div className="art-top"><span className="art-brand"><span className="art-brand-icon"><MessageCircle size={14} /></span> PERPLEXITY<span className="art-status"><i /> AI CHATBOT</span></span><span className="art-dots">•••</span></div>
    <div className="art-greeting"><span className="art-orbit">✳</span><p>React frontend<br /><strong>AI chatbot</strong></p></div>
    <div className="art-message art-message-bot"><span className="mini-avatar">AI</span><div>Express.js backend<br />Backend API integration</div><span className="art-time">API</span></div>
    <div className="art-message art-message-user"><div>MongoDB data handling</div><span className="art-time">DATA</span></div>
    <div className="art-typing"><span /><span /><span /></div><div className="art-input">React · Node.js <span>↗</span></div>
    <div className="art-side-note">PERPLEXITY<br />AI CHATBOT</div>
  </div>
  if (type === 'restaurant') return <div className="restaurant-art" aria-label="Abstract restaurant order management interface"><div className="restaurant-top"><span>ORDER MANAGEMENT</span><span className="restaurant-live"><i /> SOCKET.IO</span></div><div className="restaurant-route"><div><span>01</span><strong>CUSTOMER</strong><small>QR ORDER</small></div><i /><div><span>02</span><strong>ADMIN</strong><small>ORDER ROUTING</small></div><i /><div><span>03</span><strong>KITCHEN</strong><small>PREPARATION</small></div></div><div className="restaurant-ops"><div><span>ORDER FLOW</span><div className="ops-bars"><i /><i /><i /><i /><i /></div></div><div className="ops-tags"><span>WAITER CALL</span><span>BILLING</span></div></div><div className="restaurant-foot"><span>REACT · NODE.JS</span><span>EXPRESS · MONGODB</span></div></div>
  return <div className="dashboard-art" aria-label="Abstract crime report dashboard"><div className="dashboard-top"><span>CRIME REPORT DASHBOARD</span><span>LOCAL STORAGE</span></div><div className="dashboard-toolbar"><span>REPORT RECORDS</span><span className="dashboard-search">⌕ &nbsp; SEARCH RECORDS</span></div><div className="dashboard-table"><div className="dashboard-row dashboard-head"><span>REPORT ID</span><span>PERSON NAME</span><span>CRIME TYPE</span><span>CITY</span><span>STATUS</span></div>{[0,1,2,3].map((row) => <div className="dashboard-row" key={row}><span><i className="dashboard-id" /></span><span><i className="dashboard-name" /></span><span><i className="dashboard-type" /></span><span><i className="dashboard-city" /></span><span><i className={`dashboard-status status-${row}`} /></span></div>)}</div><div className="dashboard-foot"><span>JAVASCRIPT DOM</span><span>HTML · CSS · LOCAL STORAGE</span></div></div>
}

function ProjectCard({ project, index }) {
  const card = useRef(null)
  const tilt = (event) => {
    if (!card.current || event.pointerType !== 'mouse') return
    const rect = card.current.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    gsap.to(card.current, { rotateX: -y * 3.5, rotateY: x * 4.5, transformPerspective: 1100, duration: 0.38, ease: 'power2.out', overwrite: true })
  }
  const resetTilt = () => card.current && gsap.to(card.current, { rotateX: 0, rotateY: 0, duration: 0.55, ease: 'power3.out', overwrite: true })
  return <Reveal className="project-card-wrap" delay={index * 0.08}><article className={`project-card project-${project.type}`} ref={card} onPointerMove={tilt} onPointerLeave={resetTilt}><div className="project-art-wrap"><ProjectArtwork type={project.type} /><span className="project-number">PROJECT 00{index + 1} / RESUME</span><span className="project-art-caption">{project.technologies.slice(0, 3).join(' · ').toUpperCase()}</span></div><div className="project-details"><div className="project-meta"><span>PROJECT 00{index + 1}</span><span className="meta-dot">✳</span><span>{project.technologies.length} TECHNOLOGIES</span></div><div className="project-title-row"><div><h3>{project.title}</h3><p>{project.technologies.slice(0, 3).join(' · ')}</p></div><span className="project-arrow"><ArrowUpRight size={20} /></span></div><div className="project-rule" /><p className="project-description">{project.description}</p><div className="project-tech">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div></article></Reveal>
}

function Projects() {
  return <section className="section work-section" id="projects">
    <Reveal className="section-kicker"><span>03 / PROJECTS</span><span className="kicker-line" /><span className="kicker-aside">PROJECTS LISTED IN MY RESUME</span></Reveal>
    <Reveal className="work-intro"><h2>From idea<br />to <em>interface.</em></h2><span>03 PROJECTS<br />&nbsp;&nbsp;&nbsp;IN RESUME</span></Reveal>
    <div className="project-list">{projects.map((project, index) => <ProjectCard project={project} index={index} key={project.title} />)}</div>
  </section>
}

function Experience() {
  return <section className="section experience-section" id="experience"><Reveal className="section-kicker"><span>04 / PROFESSIONAL EXPERIENCE</span><span className="kicker-line" /><span className="kicker-aside">INTERNSHIP</span></Reveal><Reveal className="experience-card"><div className="experience-index">01</div><div className="experience-main"><div className="experience-meta"><span>INTERNSHIP</span><span>2 MONTHS</span></div><h2>Intern — Sypsys</h2><p>Completed a two-month internship at Sypsys.</p></div><span className="experience-mark"><Network size={23} /></span></Reveal></section>
}

function Education() {
  return <section className="section education-section" id="education"><Reveal className="section-kicker"><span>05 / EDUCATION</span><span className="kicker-line" /><span className="kicker-aside">COMPUTER SCIENCE</span></Reveal><div className="education-layout"><Reveal><h2>Learning in<br />progress<span>.</span></h2></Reveal><Reveal className="education-card" delay={0.08}><div className="education-card-top"><span><Braces size={17} /> B.TECH</span><span>2023 — 2027</span></div><div className="education-body"><div className="education-mark">B<span>.</span></div><div><h3>Bachelor of Technology</h3><p>Computer Science and Engineering</p><span className="education-place"><MapPin size={13} /> Seth Vishambhar Nath Institute of Engineering &amp; Technology, Lucknow, Uttar Pradesh</span></div></div><div className="education-bottom"><span>COMPUTER SCIENCE &amp; ENGINEERING</span><span className="pulse-line"><i /><i /><i /><i /><i /></span><span>2027</span></div></Reveal></div></section>
}

function Contact() {
  return <footer className="contact-section" id="contact"><div className="contact-noise" /><div className="contact-inner"><Reveal className="section-kicker"><span>06 / CONTACT</span><span className="kicker-line" /><span className="kicker-aside">FULL-STACK OPPORTUNITIES</span></Reveal><Reveal className="contact-heading"><span className="contact-overline">ASMIT MISHRA · LUCKNOW, UTTAR PRADESH</span><h2>Let’s build<br />something <em>reliable.</em></h2><a className="contact-button magnetic" data-magnetic href="mailto:asmit312mishra@gmail.com"><span>EMAIL ME</span><ArrowUpRight size={18} /></a></Reveal><div className="contact-bottom"><div className="contact-email"><span>EMAIL</span><a href="mailto:asmit312mishra@gmail.com">asmit312mishra@gmail.com <ArrowUpRight size={15} /></a><a className="phone-link" href="tel:7860112064"><Phone size={14} /> 7860112064 <ArrowUpRight size={13} /></a></div><div className="socials"><a href="https://github.com/asmitmishra234" target="_blank" rel="noreferrer"><Github size={16} /> GITHUB <ArrowUpRight size={12} /></a><a href="https://linkedin.com/in/asmit-mishra-70b794342" target="_blank" rel="noreferrer"><Linkedin size={16} /> LINKEDIN <ArrowUpRight size={12} /></a><a href={`${import.meta.env.BASE_URL}Asmit-Mishra-Resume.pdf`} download><ArrowDown size={16} /> RESUME PDF <ArrowDown size={12} /></a></div></div></div><div className="footer-bar"><a className="footer-brand" href="#top">ASMIT MISHRA<span>CSE · 2027</span></a><span>REACT · THREE.JS · TAILWIND CSS</span><a className="back-top" href="#top">BACK TO TOP <ArrowUp size={13} /></a></div></footer>
}

function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return undefined
    const move = (event) => gsap.to(ref.current, { x: event.clientX, y: event.clientY, duration: 0.28, ease: 'power3.out', overwrite: true })
    const down = () => ref.current?.classList.add('cursor-pressed')
    const up = () => ref.current?.classList.remove('cursor-pressed')
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up) }
  }, [])
  return <div className="custom-cursor" ref={ref} aria-hidden="true"><span /></div>
}

export default function Portfolio() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const update = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight
      setProgress(available > 0 ? window.scrollY / available : 0)
    }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    const listenerCleanups = []
    const ctx = gsap.context(() => {
      gsap.to('.hero-visual', { yPercent: 13, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 } })
      gsap.utils.toArray('.section-kicker .kicker-line').forEach((el) => gsap.fromTo(el, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.85, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%' } }))
      document.querySelectorAll('[data-magnetic]').forEach((el) => {
        const move = (event) => {
          const rect = el.getBoundingClientRect()
          gsap.to(el, { x: (event.clientX - rect.left - rect.width / 2) * 0.18, y: (event.clientY - rect.top - rect.height / 2) * 0.2, duration: 0.3, ease: 'power3.out' })
        }
        const reset = () => gsap.to(el, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.35)' })
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', reset)
        listenerCleanups.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', reset) })
      })
      ScrollTrigger.refresh()
    })
    return () => { listenerCleanups.forEach((cleanup) => cleanup()); ctx.revert() }
  }, [])
  return <><Header progress={progress} /><main><Hero /><Marquee /><About /><Skills /><Projects /><Experience /><Education /></main><Contact /><Cursor /><div className="cursor-hint" aria-hidden="true"><MousePointer2 size={12} /> MOVE TO EXPLORE</div></>
}
