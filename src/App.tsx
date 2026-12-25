import { useState } from 'react'
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Asterisk, Github, Menu, X } from 'lucide-react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { posts, profile, projects, skillGroups, type Project } from './data'

const sectionLinks = [
  ['about', 'About'], ['skills', 'Skills'], ['education', 'Education'],
  ['projects', 'Projects'], ['notes', 'Writing'], ['contact', 'Contact'],
]

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  return <header className="site-header"><div className="nav-wrap">
    <Link to="/" className="wordmark" aria-label="Sadatul Hossain home"><span className="wordmark-icon">S.</span><span>SADATUL HOSSAIN<small>DEVELOPER PORTFOLIO</small></span></Link>
    <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
      {sectionLinks.map(([id, label]) => <a key={id} href={location.pathname === '/' ? `#${id}` : `/#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href="mailto:shsipto99@gmail.com">Let’s talk <ArrowUpRight size={14} /></a>
    </nav>
  </div></header>
}

function SectionTitle({ index, title, hint }: { index: string; title: string; hint?: string }) {
  return <div className="section-title"><span className="section-index">{index} /</span><h2>{title}</h2>{hint && <span className="section-hint">{hint}</span>}</div>
}

function ProjectVisual({ project, large = false }: { project: Project; large?: boolean }) {
  return <div className={`project-visual visual-${project.slug}${large ? ' visual-large' : ''}`} aria-label={`Abstract project artwork for ${project.name}`} role="img">
    <span className="visual-top">{project.eyebrow}</span><span className="visual-mark">{project.mark}<i>®</i></span>
    <span className="visual-index">PROJECT / {project.number}</span><span className="visual-lines" aria-hidden="true"><i /><i /><i /></span>
  </div>
}

function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card"><Link to={`/projects/${project.slug}`} className="project-art-link" aria-label={`View ${project.name} project details`}><ProjectVisual project={project} /></Link>
    <div className="project-card-copy"><div><span className="micro-label">{project.eyebrow}</span><h3>{project.name}</h3><p>{project.summary}</p></div><Link className="circle-link" to={`/projects/${project.slug}`} aria-label={`View details for ${project.name}`}><ArrowUpRight size={18} /></Link></div>
    <div className="project-foot"><span>{project.stack.slice(0, 3).join(' · ')}</span><span className="status-dot">{project.status}</span></div>
  </article>
}

function HomePage() {
  return <><Header /><main>
    <section className="hero wrap" id="top"><div className="hero-copy"><div className="availability"><span /> OPEN TO LEARNING & COLLABORATION</div>
      <p className="hero-kicker">{profile.role} <span>✳</span> {profile.focus}</p>
      <h1>Making the<br /><em>web useful.</em></h1>
      <p className="hero-intro">I’m {profile.name}. {profile.intro}</p>
      <div className="hero-actions"><a href="#projects" className="button button-primary">Explore projects <ArrowUpRight size={16} /></a><a className="button button-outline" href="#resume">Resume <ArrowDownRight size={16} /></a></div>
      <div className="hero-social"><span className="micro-label">FIND ME HERE</span><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} /></a><span className="social-note">Dhaka, Bangladesh</span></div>
    </div><div className="hero-portrait"><div className="portrait-grid" aria-hidden="true" /><div className="portrait-frame"><div className="portrait-art"><div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" /><div className="portrait-monogram">SH<span>.</span></div><span className="portrait-caption">PORTRAIT<br />COMING SOON</span></div></div><div className="portrait-stamp"><Asterisk size={17} /> BUILDING<br />IN PUBLIC</div><span className="portrait-side-label">FULL-STACK / BANGLADESH</span></div>
    <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15} /></a><span className="hero-coordinate">CURIOSITY, IN PROGRESS</span>
    </section>
    <div className="ticker" aria-label="Areas of focus"><div className="ticker-track"><span>BUILD WITH INTENTION</span><b>✳</b><span>LEARN BY SHIPPING</span><b>✳</b><span>KEEP GETTING BETTER</span><b>✳</b><span>BUILD WITH INTENTION</span><b>✳</b><span>LEARN BY SHIPPING</span><b>✳</b><span>KEEP GETTING BETTER</span><b>✳</b></div></div>

    <section className="section wrap about-section" id="about"><SectionTitle index="01" title="A little about me" hint="THE PERSON BEHIND THE BUILDS" /><div className="about-grid"><div className="about-lead"><span className="giant-quote">“</span><h3>Curious by nature.<br /><em>Builder by practice.</em></h3></div><div className="about-body"><p>I’m a Computer Science student at BRAC University and a Full-Stack Developer with a foundation in MERN Stack development. I enjoy turning ideas into practical web applications, solving implementation problems, and improving how software is structured.</p><p>My current learning direction includes TypeScript, Next.js, advanced backend development, and AI Engineering topics such as LLMs, RAG, and AI agents. I’m especially interested in how these tools can support useful, human-centered applications.</p><div className="about-facts"><div><span className="micro-label">BASED IN</span><strong>Dhaka, Bangladesh</strong></div><div><span className="micro-label">CURRENTLY</span><strong>Learning & building</strong></div></div></div></div></section>

    <section className="section skills-section" id="skills"><div className="wrap"><SectionTitle index="02" title="Tools I work with" hint="A GROWING TOOLKIT" /><div className="skills-grid">{skillGroups.map((group, i) => <article className="skill-card" key={group.title}><div className="skill-card-head"><span className="skill-num">0{i + 1}</span><span className="skill-status">{group.note}</span></div><h3>{group.title}</h3><div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div><div className="skill-graphic" aria-hidden="true"><span>{String.fromCharCode(65 + i)}</span><i /></div></article>)}</div></div></section>

    <section className="section wrap education-section" id="education"><SectionTitle index="03" title="Learning, in progress" hint="EDUCATION & EXPERIENCE" /><div className="education-grid"><article className="education-card"><span className="micro-label">EDUCATION / 01</span><h3>Computer Science</h3><p>BRAC University</p><span className="edu-note">Exact degree title and dates to be confirmed</span><span className="edu-mark">BRAC<span>.</span></span></article><article className="experience-card"><span className="micro-label">EXPERIENCE / NOW</span><h3>Currently building experience.</h3><p>My project work is where I’m practicing full-stack development, learning how product pieces fit together, and growing my engineering habits.</p><span className="experience-line"><i /> LEARNING THROUGH PROJECTS</span></article></div></section>

    <section className="section projects-section" id="projects"><div className="wrap"><SectionTitle index="04" title="Selected projects" hint="A FEW THINGS I’VE MADE" /><div className="projects-grid">{projects.map(project => <ProjectCard key={project.slug} project={project} />)}</div><div className="project-bottom"><span>PROJECT DETAILS ARE KEPT CLOSE TO THE WORK.</span><ArrowRight size={18} /></div></div></section>

    <section className="section journey-section" id="journey"><div className="wrap"><SectionTitle index="05" title="Build notes" hint="AN ENGINEERING JOURNEY" /><div className="journey-grid"><div className="journey-intro"><p>Each project gives me a new angle on how software gets made. This is the thread I’m following.</p><a href="#notes" className="text-link">Read the notes <ArrowUpRight size={15} /></a></div><div className="journey-steps"><article><span className="journey-symbol">01</span><div><span className="micro-label">THE FOUNDATION</span><h3>Make useful web things</h3><p>Building from a MERN Stack foundation with practical, user-focused applications.</p></div></article><article><span className="journey-symbol">02</span><div><span className="micro-label">THE PRACTICE</span><h3>Get stronger across the stack</h3><p>Exploring TypeScript, Next.js, and advanced backend development.</p></div></article><article><span className="journey-symbol journey-now">↗</span><div><span className="micro-label">THE CURRENT QUESTION</span><h3>Where can AI be useful?</h3><p>Learning about Python, LLMs, RAG, and agents while looking for grounded application ideas.</p></div></article></div></div></div></section>

    <section className="section blog-section" id="notes"><div className="wrap"><SectionTitle index="06" title="Notes from the journey" hint="FIRST-PERSON DRAFTS · FOR REVIEW" /><div className="blog-grid">{posts.map(post => <article className="blog-card" key={post.number}><div className="blog-card-top"><span>{post.tag}</span><span>NOTE / {post.number}</span></div><h3>{post.title}</h3><p>{post.body}</p><div className="blog-takeaway"><span>TAKEAWAY</span>{post.takeaway}</div><span className="draft-badge">OWNER REVIEW DRAFT</span></article>)}</div></div></section>

    <section className="section video-section wrap" id="resume"><div className="video-copy"><span className="micro-label">07 / INTRODUCING MYSELF</span><h2>A face-to-face<br /><em>introduction.</em></h2><p>My short video resume is being prepared. It’ll cover my journey, project work, and what I’m learning next.</p><a className="text-link" href="mailto:shsipto99@gmail.com?subject=Video%20resume%20request">Ask for an update <ArrowUpRight size={15} /></a></div><div className="video-placeholder"><div className="video-cross">+</div><div className="video-length">TARGET LENGTH <strong>UNDER 02:00</strong></div><div className="video-center"><span className="video-play">↗</span><strong>VIDEO RESUME</strong><span>COMING SOON</span></div><span className="video-caption">NAME · JOURNEY · PROJECTS · NEXT</span></div><div className="resume-callout"><span className="micro-label">RESUME</span><div><strong>PDF coming soon.</strong><span>The download link will be added when the resume is ready.</span></div><a href="mailto:shsipto99@gmail.com?subject=Resume%20request" aria-label="Request resume by email"><ArrowUpRight /></a></div></section>

    <section className="section contact-section" id="contact"><div className="wrap"><SectionTitle index="08" title="Let’s make something useful." hint="CONTACT" /><div className="contact-grid"><div><p className="contact-lead">Have a project idea, a question, or just want to connect?</p><a href="mailto:shsipto99@gmail.com" className="contact-email">{profile.email}<ArrowUpRight /></a></div><div className="contact-details"><div><span className="micro-label">EMAIL</span><a href="mailto:shsipto99@gmail.com">{profile.email}</a></div><div><span className="micro-label">PHONE</span><span className="unknown-value">{profile.phoneDisplay}</span><small>Editable in src/data.ts when confirmed</small></div><div><span className="micro-label">ELSEWHERE</span><span className="contact-social"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a></span></div></div></div></div></section>
  </main><Footer /></>
}

function ProjectDetail({ project }: { project: Project }) {
  return <><Header /><main className="detail-page wrap"><Link to="/#projects" className="back-link"><ArrowLeft size={15} /> BACK TO PROJECTS</Link><div className="detail-hero"><div><span className="micro-label">PROJECT / {project.number} — {project.eyebrow}</span><h1>{project.name}<span>.</span></h1><p>{project.summary}</p><div className="detail-actions"><a href={project.liveUrl} target="_blank" rel="noreferrer" className="button button-primary">Visit live project <ArrowUpRight size={15} /></a>{project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer" className="button button-outline"><Github size={15} /> Client repository</a>}</div></div><ProjectVisual project={project} large /></div><div className="detail-content"><article><span className="micro-label">01 / OVERVIEW</span><h2>What it is</h2><p>{project.description}</p></article><article><span className="micro-label">02 / THE BUILD</span><h2>Technology stack</h2><div className="skill-tags detail-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div></article><article><span className="micro-label">03 / PROCESS</span><h2>Challenges & learning</h2><ul>{project.challenges.map(item => <li key={item}>{item}</li>)}</ul></article><article><span className="micro-label">04 / NEXT</span><h2>Future improvements</h2><ul>{project.future.map(item => <li key={item}>{item}</li>)}</ul></article></div><div className="detail-next"><span>MORE PROJECTS</span>{projects.filter(item => item.slug !== project.slug).map(item => <Link key={item.slug} to={`/projects/${item.slug}`}>{item.name} <ArrowUpRight size={15} /></Link>)}</div></main><Footer /></>
}

function NotFound() { return <><Header /><main className="not-found wrap"><span className="micro-label">404 / PAGE NOT FOUND</span><h1>Nothing here<br /><em>just yet.</em></h1><Link to="/" className="button button-primary">Back to home <ArrowRight size={16} /></Link></main><Footer /></> }

function Footer() { return <footer className="site-footer"><div className="wrap footer-inner"><Link to="/" className="wordmark"><span className="wordmark-icon">S.</span><span>SADATUL HOSSAIN<small>MADE WITH CURIOSITY</small></span></Link><span>© {new Date().getFullYear()} · Dhaka, Bangladesh</span><Link to="/#top">BACK TO TOP ↑</Link></div></footer> }

export default function App() {
  return <Routes><Route path="/" element={<HomePage />} />{projects.map(project => <Route key={project.slug} path={`/projects/${project.slug}`} element={<ProjectDetail project={project} />} />)}<Route path="*" element={<NotFound />} /></Routes>
}
