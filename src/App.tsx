import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LocomotiveScroll from 'locomotive-scroll'
import {
  Atom, ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BracketsCurly,
  Brain, CaretDown, Code, Database, EnvelopeSimple, FacebookLogo, FileTs, Fire, GitBranch,
  GithubLogo, Lightning, LinkedinLogo, PaperPlaneTilt, Play, Sparkle, TerminalWindow, Wind,
  XLogo, YoutubeLogo,
  type Icon as PhosphorIcon,
} from '@phosphor-icons/react'
import { posts, profile, projects, servicesData, skillGroups, socialLinks, type Project } from './data'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const sceneUrl = 'https://my.spline.design/boxeshover-6ylP3sduxipPQkPhKauKJgwk/'
const skillIcons: Record<string, PhosphorIcon> = {
  JavaScript: Code,
  React: Atom,
  'Tailwind CSS': Wind,
  'Node.js': TerminalWindow,
  'Express.js': BracketsCurly,
  MongoDB: Database,
  Firebase: Fire,
  Git: GitBranch,
  GitHub: GithubLogo,
  TypeScript: FileTs,
  'Next.js': Lightning,
  Python: Code,
  'Advanced backend development': TerminalWindow,
  'LLMs · RAG · AI agents': Brain,
}
const socialIcons: Record<string, PhosphorIcon> = {
  github: GithubLogo,
  facebook: FacebookLogo,
  linkedin: LinkedinLogo,
  x: XLogo,
  youtube: YoutubeLogo,
}
const sectionLinks = [
  ['about', 'About'], ['services', 'Services'], ['skills', 'Stack'], ['education', 'Education'], ['projects', 'Projects'], ['journey', 'Journey'], ['notes', 'Notes'], ['resume', 'Resume'], ['contact', 'Contact'],
]

function Preloader({ onDone }: { onDone: () => void }) {
  const scope = useRef<HTMLDivElement>(null)
  const progress = useRef<HTMLSpanElement>(null)
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onDone()
      return
    }
    let finished = false
    const finish = () => { if (!finished) { finished = true; onDone() } }
    const fallbackTimer = window.setTimeout(finish, 4500)
    const count = { value: 0 }
    const timeline = gsap.timeline({ onComplete: () => { window.clearTimeout(fallbackTimer); finish() } })
    timeline.fromTo('.loader-mark', { opacity: 0, y: 14, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.45, ease: 'power3.out' })
    timeline.to('.loader-fill', { width: '100%', duration: 1.45, ease: 'power2.inOut' }, 0.15)
    timeline.to(count, { value: 100, duration: 1.45, ease: 'power2.inOut', onUpdate: () => { if (progress.current) progress.current.textContent = `${Math.round(count.value).toString().padStart(2, '0')}%` } }, 0.15)
    timeline.to('.preloader', { autoAlpha: 0, scale: 1.025, duration: 0.55, ease: 'power2.inOut' }, '+=0.12')
    return () => window.clearTimeout(fallbackTimer)
  }, { scope })
  return <div className="preloader" ref={scope} role="status" aria-live="polite" aria-label="Loading portfolio">
    <div className="loader-inner"><span className="loader-index">PORTFOLIO / 2026</span><div className="loader-mark">Sadatul<span>.</span></div><div className="loader-line"><i className="loader-fill" /></div><div className="loader-meta"><span>LOADING EXPERIENCE</span><span ref={progress}>00%</span></div></div>
  </div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const hrefFor = (id: string) => location.pathname === '/' ? `#${id}` : `/#${id}`
  useEffect(() => {
    const close = () => setOpen(false)
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') close() }
    window.addEventListener('hashchange', close)
    window.addEventListener('keydown', onKeyDown)
    return () => { window.removeEventListener('hashchange', close); window.removeEventListener('keydown', onKeyDown) }
  }, [])
  return <header className="site-header"><div className="nav-wrap">
    <Link to="/" className="wordmark" aria-label="Sadatul Hossain home"><span className="wordmark-name">SADATUL<small>FULL-STACK / AI</small></span></Link>
    <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
      {sectionLinks.map(([id, label], index) => <a key={id} href={hrefFor(id)} onClick={() => setOpen(false)}><small>0{index + 1}</small>{label}</a>)}
      <a className="nav-cta" href="mailto:shsipto99@gmail.com" onClick={() => setOpen(false)}>Hire me <ArrowUpRight weight="light" /></a>
    </nav>
    <button className={`menu-toggle${open ? ' is-open' : ''}`} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}><span className="hamburger-lines" aria-hidden="true"><i /><i /><i /></span></button>
  </div></header>
}

function SectionTitle({ index, title, hint }: { index: string; title: string; hint?: string }) {
  return <div className="section-title" data-reveal><span className="section-index">{index} /</span><h2>{title}</h2>{hint && <span className="section-hint">{hint}</span>}</div>
}

function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  return <div className={`project-visual visual-${project.slug}${large ? ' visual-large' : ''}`} aria-hidden="true">
    {project.image && <img className="project-image" src={project.image} alt="" loading="lazy" />}
    <div className="project-visual-grid" /><span className="visual-code">PROJECT — {project.number}</span>{!project.image && <span className="visual-mark">{project.mark}<i>.</i></span>}
    <span className="visual-orbit orbit-a" /><span className="visual-orbit orbit-b" /><span className="visual-coordinates">SH / 0{project.number}</span>
  </div>
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <article className={`project-card project-card-${index + 1}`} data-project-card>
    <Link to={`/projects/${project.slug}`} className="project-art-link" aria-label={`View details for ${project.name}`}><ProjectVisual project={project} /><span className="project-view">VIEW CASE <ArrowUpRight weight="light" /></span></Link>
    <div className="project-card-copy"><div><span className="micro-label">{project.eyebrow}</span><h3>{project.name}</h3><p>{project.summary}</p></div><Link className="circle-link" to={`/projects/${project.slug}`} aria-label={`View ${project.name} details`}><ArrowUpRight weight="light" /></Link></div>
    <div className="project-foot"><span>{project.stack.slice(0, 3).join(' · ')}</span><span className="status-dot">{project.status}</span></div>
  </article>
}

function HeroScene({ entered }: { entered: boolean }) {
  const [isSmallDevice, setIsSmallDevice] = useState(() => window.matchMedia('(max-width: 767px)').matches)
  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const update = () => setIsSmallDevice(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return <div className="hero-scene"><div className="scene-fallback" aria-hidden="true"><div className="scene-ring scene-ring-one" /><div className="scene-ring scene-ring-two" /><div className="scene-core">SH<span>.</span></div></div>{entered && !isSmallDevice && <iframe className="spline-canvas" src={sceneUrl} title="Interactive 3D scene" frameBorder="0" width="100%" height="100%" loading="lazy" allow="autoplay; fullscreen; xr-spatial-tracking" />}</div>
}

function HomePage({ entered }: { entered: boolean }) {
  const page = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!entered || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const locomotive = new LocomotiveScroll({ scrollCallback: () => ScrollTrigger.update() })
    return () => locomotive.destroy()
  }, [entered])
  useGSAP(() => {
    if (!entered) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const hero = gsap.timeline({ defaults: { ease: 'power3.out' } })
    hero.fromTo('.hero-kicker', { opacity: 0, y: 18, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.55 })
      .fromTo('.hero-title-line', { opacity: 0, y: 54, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, stagger: 0.12 }, '-=0.25')
      .fromTo('.hero-description, .hero-actions, .hero-social', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, '-=0.35')
      .fromTo('.hero-scene', { opacity: 0, x: 70, scale: 0.96 }, { opacity: 1, x: 0, scale: 1, duration: 1.15, ease: 'power2.out' }, 0.15)
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
      gsap.fromTo(element, { autoAlpha: 0, y: 28, filter: 'blur(7px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.75, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 87%', once: true } })
    })
    const projectRail = page.current?.querySelector('.projects-rail')
    const projectCards = page.current?.querySelectorAll<HTMLElement>('[data-project-card]')
    if (projectRail && projectCards?.length) {
      gsap.fromTo(Array.from(projectCards),
        { y: 64, autoAlpha: 0, scale: 0.95, filter: 'blur(4px)' },
        { y: 0, autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 0.8, stagger: 0.15, ease: 'power2.out', scrollTrigger: { id: 'featured-project-cards', trigger: projectRail, start: 'top 80%', toggleActions: 'play none none reverse' } },
      )
    }
    gsap.utils.toArray<HTMLElement>('[data-service-card]').forEach((element) => {
      gsap.fromTo(element, { y: 100, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'circ.out', scrollTrigger: { trigger: element, start: 'top 80%', once: true } })
    })
    gsap.to('.glow-orb', { y: -23, duration: 3.2, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 0.5 })
    gsap.to('.hero-scroll-progress', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: page.current, start: 'top top', end: 'bottom top', scrub: 0.35 } })
  }, { scope: page, dependencies: [entered], revertOnUpdate: true })

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '')
    const email = String(formData.get('email') ?? '')
    const message = String(formData.get('message') ?? '')
    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return <><Header /><main id="top" ref={page} className={`site-main${entered ? ' is-entered' : ''}`}>
    <section className="hero wrap">
      <div className="hero-matrix" aria-hidden="true" />
      <div className="hero-light hero-light-main" aria-hidden="true" />
      <div className="hero-light hero-light-side glow-orb" data-scroll data-scroll-speed="-0.4" aria-hidden="true" />
      <div className="hero-copy"><div className="hero-kicker"><span className="pulse-dot" /> HELLO, I’M SADATUL HOSSAIN <span className="kicker-rule" /> BASED IN DHAKA</div>
        <h1><span className="hero-title-line">Full-Stack</span><span className="hero-title-line hero-title-gradient">Developer<span className="hero-period">.</span></span></h1>
        <p className="hero-role">AI ENGINEERING ENTHUSIAST <Sparkle weight="light" size={16} /></p>
        <p className="hero-description">I build user-focused web applications and I’m growing toward modern backend engineering and AI-powered products.</p>
        <div className="hero-actions"><a href="#projects" className="button button-primary">Explore my work <ArrowDown weight="light" /></a><a href="#resume" className="button button-quiet">Resume <ArrowUpRight weight="light" /></a></div>
        <div className="hero-social"><span className="micro-label">CONNECT</span>{socialLinks.map(link => { const SocialIcon = socialIcons[link.icon]; return <a key={link.name} href={link.url} target="_blank" rel="noreferrer" aria-label={`${link.name} profile`} title={link.name}><SocialIcon weight="bold" /></a> })}<a href={`mailto:${profile.email}`} aria-label="Send email" title="Email"><EnvelopeSimple weight="bold" /></a><span className="social-note">OPEN TO LEARNING & COLLABORATION</span></div>
      </div>
      <HeroScene entered={entered} />
      <div className="hero-bottom"><a href="#about"><span>SCROLL TO EXPLORE</span><CaretDown weight="light" /></a><span>PORTFOLIO / 001</span><span>23°48' N — 90°24' E</span></div>
      <div className="hero-scroll-progress" />
    </section>

    <section className="intro-strip"><div className="wrap intro-strip-inner"><span>THOUGHTFUL BY DESIGN</span><b>✳</b><span>CURIOUS BY DEFAULT</span><b>✳</b><span>ALWAYS IN PROGRESS</span><b>✳</b><span>THOUGHTFUL BY DESIGN</span></div></section>

    <section className="section wrap about-section" id="about"><SectionTitle index="01" title="A developer in progress." hint="A LITTLE ABOUT ME" /><div className="about-grid"><div className="profile-wrap" data-reveal><div className="profile-halo" /><div className="profile-frame"><img src="/images/profile.png" alt="Illustrated profile avatar supplied by Sadatul Hossain" /></div><span className="profile-frame-label">PROFILE / AVATAR</span><span className="profile-coordinate">FIG. 01</span></div><div className="about-copy" data-reveal><span className="micro-label">DESIGNING · BUILDING · LEARNING</span><h3>Curious by nature.<br /><em>Builder by practice.</em></h3><p>I’m a Computer Science student at BRAC University and a Full-Stack Developer with a foundation in MERN Stack development. I enjoy turning ideas into practical web applications, solving implementation problems, and improving how software is structured.</p><p>My current learning direction includes TypeScript, Next.js, advanced backend development, and AI Engineering topics such as LLMs, RAG, and AI agents. I’m especially interested in how these tools can support useful, human-centered applications.</p><div className="about-facts"><div><span className="micro-label">BASED IN</span><strong>Dhaka, Bangladesh</strong></div><div><span className="micro-label">CURRENTLY</span><strong>Learning & building</strong></div></div></div></div></section>

    <section className="section services-section" id="services"><div className="wrap"><SectionTitle index="02" title="Ways I can contribute." hint="SERVICES / CURRENT FOCUS" /><p className="services-intro" data-reveal>Areas I work in through my current full-stack foundation and project experience.</p><div className="services-stack">{servicesData.map((service, index) => <article className="service-card" data-service-card key={service.title} style={{ top: `calc(94px + ${index * 24}px)`, zIndex: index + 1, marginBottom: `${(servicesData.length - index - 1) * 3.5}rem` }}><div className="service-card-head"><span>SERVICE / 0{index + 1}</span><span className="service-spark"><Sparkle weight="light" /></span></div><div className="service-card-content"><div><h3>{service.title}</h3><p>{service.description}</p></div><ol>{service.items.map((item, itemIndex) => <li key={item.title}><span>0{itemIndex + 1}</span>{item.title}</li>)}</ol></div><span className="service-watermark">0{index + 1}</span></article>)}</div></div></section>

    <section className="section skills-section" id="skills"><div className="wrap"><SectionTitle index="03" title="Tools in my orbit." hint="A GROWING TOOLKIT" /><div className="skills-grid">{skillGroups.map((group, index) => <article className="skill-card" key={group.title} data-reveal><div className="skill-card-head"><span className="skill-num">0{index + 1}</span><span className="skill-status">{group.note}</span></div><h3>{group.title}</h3><div className="skill-icons">{group.skills.map(skill => { const SkillIcon = skillIcons[skill] ?? Code; return <div className="skill-icon-item" key={skill}><SkillIcon size={27} weight="light" aria-hidden="true" /><span>{skill}</span></div> })}</div><div className="skill-graphic" aria-hidden="true"><span>{String.fromCharCode(65 + index)}</span><i /></div></article>)}</div></div></section>

    <section className="section education-section wrap" id="education"><SectionTitle index="04" title="Where I’m learning." hint="EDUCATION / EXPERIENCE" /><div className="education-grid"><article className="education-card" data-reveal><span className="micro-label">EDUCATION / 01</span><h3>Computer Science</h3><p>BRAC University</p><span className="edu-note">Exact degree title and dates to be confirmed</span><span className="edu-mark">BRAC<span>.</span></span></article><article className="experience-card" data-reveal><span className="micro-label">EXPERIENCE / NOW</span><h3>Currently building experience.</h3><p>My project work is where I practice full-stack development, learn how product pieces fit together, and grow my engineering habits.</p><span className="experience-line"><i /> LEARNING THROUGH PROJECTS</span></article></div></section>

    <section className="section projects-section" id="projects"><div className="wrap"><SectionTitle index="05" title="Selected work." hint="A FEW THINGS I’VE MADE" /><div className="projects-heading"><p>Practical projects, each one another chance to learn how the pieces fit.</p><span>DRAG TO EXPLORE <ArrowRight weight="light" /></span></div><div className="projects-rail" aria-label="Project cards">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div><div className="project-bottom"><span>DETAILS STAY CLOSE TO WHAT’S VERIFIED.</span><span>01 — 0{projects.length}</span></div></div></section>

    <section className="section journey-section wrap" id="journey"><SectionTitle index="06" title="The work behind the work." hint="BUILD NOTES / ENGINEERING JOURNEY" /><div className="journey-grid"><div className="journey-intro" data-reveal><p>Each project gives me another angle on how software gets made. This is the thread I’m following.</p><a href="#notes" className="text-link">Read the notes <ArrowUpRight weight="light" /></a><span className="journey-watermark">/ 06</span></div><div className="journey-steps">{[
        ['01', 'THE FOUNDATION', 'Make useful web things', 'Building from a MERN Stack foundation with practical, user-focused applications.'],
        ['02', 'THE PRACTICE', 'Get stronger across the stack', 'Exploring TypeScript, Next.js, and advanced backend development.'],
        ['↗', 'THE CURRENT QUESTION', 'Where can AI be useful?', 'Learning Python, LLMs, RAG, and agents while looking for grounded application ideas.'],
      ].map(([number, tag, title, body]) => <article key={tag} data-reveal><span className="journey-symbol">{number}</span><div><span className="micro-label">{tag}</span><h3>{title}</h3><p>{body}</p></div></article>)}</div></div></section>

    <section className="section notes-section" id="notes"><div className="wrap"><SectionTitle index="07" title="Notes from the journey." hint="FIRST-PERSON DRAFTS · FOR REVIEW" /><div className="blog-grid">{posts.map(post => <article className="blog-card" key={post.number} data-reveal><div className="blog-card-top"><span>{post.tag}</span><span>NOTE / {post.number}</span></div><h3>{post.title}</h3><p>{post.body}</p><div className="blog-takeaway"><span>TAKEAWAY</span>{post.takeaway}</div><span className="draft-badge">OWNER REVIEW DRAFT</span></article>)}</div></div></section>

    <section className="section resume-section wrap" id="resume"><SectionTitle index="08" title="A little more about me." hint="RESUME / VIDEO" /><div className="resume-grid"><article className="resume-card" data-reveal><div className="resume-card-mark"><span>CV</span><ArrowUpRight weight="light" /></div><span className="micro-label">RESUME / PDF</span><h3>PDF coming soon.</h3><p>The download link will be added when the real resume is ready.</p><a href={`mailto:${profile.email}?subject=Resume%20request`} className="text-link">Request by email <ArrowUpRight weight="light" /></a></article><article className="video-card" data-reveal><div className="video-art"><div className="video-grid" /><span className="video-circle"><Play weight="light" /></span><span className="video-target">TARGET LENGTH <b>UNDER 02:00</b></span><span className="video-index">VIDEO / 01</span></div><div className="video-copy"><div><span className="micro-label">VIDEO RESUME</span><h3>Coming soon.</h3><p>My journey, project work, and what I’m learning next.</p></div><a href={`mailto:${profile.email}?subject=Video%20resume%20request`} aria-label="Ask about the video resume"><ArrowUpRight weight="light" /></a></div></article></div></section>

    <section className="section contact-section" id="contact"><div className="wrap"><SectionTitle index="09" title="Have something in mind?" hint="LET’S TALK" /><div className="contact-grid"><div className="contact-copy" data-reveal><span className="micro-label">OPEN A CONVERSATION</span><h3>Let’s make<br /><em>something useful.</em></h3><p>Have a project idea, a question, or just want to connect? I’d like to hear from you.</p><a href={`mailto:${profile.email}`} className="contact-email">{profile.email}<ArrowUpRight weight="light" /></a><div className="contact-social">{socialLinks.map(link => { const SocialIcon = socialIcons[link.icon]; return <a key={link.name} href={link.url} target="_blank" rel="noreferrer" aria-label={`${link.name} profile`} title={link.name}><SocialIcon weight="bold" /></a> })}<a href={`mailto:${profile.email}`} aria-label="Send email" title="Email"><EnvelopeSimple weight="bold" /></a></div><div className="phone-note"><span className="micro-label">PHONE</span><span>{profile.phoneDisplay}</span></div></div><form className="contact-form" onSubmit={sendMessage} data-reveal><label htmlFor="contact-name">YOUR NAME</label><input id="contact-name" name="name" autoComplete="name" placeholder="Name" required /><label htmlFor="contact-email">EMAIL ADDRESS</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /><label htmlFor="contact-message">MESSAGE</label><textarea id="contact-message" name="message" rows={4} placeholder="Tell me a little about it…" required /><button className="button button-primary" type="submit">Send a message <PaperPlaneTilt weight="light" /></button><span className="form-note">OPENS YOUR EMAIL APP TO SEND</span></form></div></div></section>
  </main><Footer /></>
}

function ProjectDetail({ project }: { project: Project }) {
  return <><Header /><main id="top" className="detail-page wrap"><Link to="/#projects" className="back-link"><ArrowLeft weight="light" /> BACK TO PROJECTS</Link><div className="detail-hero"><div><span className="micro-label">PROJECT / {project.number} — {project.eyebrow}</span><h1>{project.name}<span>.</span></h1><p>{project.summary}</p><div className="detail-actions"><a href={project.liveUrl} target="_blank" rel="noreferrer" className="button button-primary">Visit live project <ArrowUpRight weight="light" /></a>{project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer" className="button button-quiet"><GithubLogo weight="light" /> Client repository</a>}</div></div><ProjectVisual project={project} large /></div><div className="detail-content"><article><span className="micro-label">01 / OVERVIEW</span><h2>What it is</h2><p>{project.description}</p></article><article><span className="micro-label">02 / THE BUILD</span><h2>Technology stack</h2><div className="skill-tags detail-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div></article><article><span className="micro-label">03 / PROCESS</span><h2>Challenges & learning</h2><ul>{project.challenges.map(item => <li key={item}>{item}</li>)}</ul></article><article><span className="micro-label">04 / NEXT</span><h2>Future improvements</h2><ul>{project.future.map(item => <li key={item}>{item}</li>)}</ul></article></div><div className="detail-next"><span>MORE PROJECTS</span>{projects.filter(item => item.slug !== project.slug).map(item => <Link key={item.slug} to={`/projects/${item.slug}`}>{item.name} <ArrowUpRight weight="light" /></Link>)}</div></main><Footer /></>
}

function Footer() { return <footer className="site-footer"><div className="wrap footer-inner"><Link to="/" className="wordmark" aria-label="Sadatul Hossain home"><span className="wordmark-name">SADATUL<small>MADE WITH CURIOSITY</small></span></Link><nav aria-label="Footer navigation">{sectionLinks.slice(0, 4).map(([id, label]) => <a key={id} href={`/#${id}`}>{label}</a>)}</nav><div className="footer-social">{socialLinks.map(link => { const SocialIcon = socialIcons[link.icon]; return <a key={link.name} href={link.url} target="_blank" rel="noreferrer" aria-label={`${link.name} profile`} title={link.name}><SocialIcon weight="bold" /></a> })}<a href={`mailto:${profile.email}`} aria-label="Send email" title="Email"><EnvelopeSimple weight="bold" /></a></div><span>© {new Date().getFullYear()} · DHAKA</span><a className="back-top" href="#top">BACK TO TOP ↑</a></div></footer> }

function NotFound() { return <><Header /><main className="not-found wrap"><span className="micro-label">404 / PAGE NOT FOUND</span><h1>Nothing here<br /><em>just yet.</em></h1><Link to="/" className="button button-primary">Back to home <ArrowRight weight="light" /></Link></main><Footer /></> }

export default function App() {
  const [ready, setReady] = useState(false)
  const finishLoading = () => {
    document.documentElement.classList.add('portfolio-ready')
    setReady(true)
  }
  return <><Routes><Route path="/" element={<HomePage entered={ready} />} />{projects.map(project => <Route key={project.slug} path={`/projects/${project.slug}`} element={<ProjectDetail project={project} />} />)}<Route path="*" element={<NotFound />} /></Routes>{!ready && <Preloader onDone={finishLoading} />}</>
}
