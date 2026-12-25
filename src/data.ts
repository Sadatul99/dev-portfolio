export type Project = {
  slug: string; name: string; eyebrow: string; summary: string; description: string;
  stack: string[]; liveUrl: string; repoUrl?: string; challenges: string[];
  future: string[]; status: string; mark: string; number: string; image?: string;
}

export const profile = {
  name: 'MD. Sadatul Hossain',
  role: 'Full-Stack Developer',
  focus: 'AI Engineering Enthusiast',
  intro: 'I build user-focused web applications and am expanding my skills in modern backend engineering and AI-powered applications.',
  email: 'shsipto99@gmail.com',
  phoneDisplay: 'Not provided for publication',
  github: 'https://github.com/Sadatul99',
}

export const socialLinks = [
  { name: 'GitHub', url: profile.github, icon: 'github' },
  { name: 'Facebook', url: 'https://www.facebook.com/sadatul.hossain.sipto', icon: 'facebook' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/sadatul-hossain/', icon: 'linkedin' },
  { name: 'X', url: 'https://x.com/Sadatul99', icon: 'x' },
  { name: 'YouTube', url: 'https://www.youtube.com/@TheCodingLab-lv4zy', icon: 'youtube' },
]

export const skillGroups = [
  { title: 'Frontend', note: 'Comfortable with', skills: ['JavaScript', 'React', 'Tailwind CSS'] },
  { title: 'Backend & data', note: 'Comfortable with', skills: ['Node.js', 'Express.js', 'MongoDB', 'Firebase'] },
  { title: 'Tools', note: 'Used in projects', skills: ['Git', 'GitHub'] },
  { title: 'Exploring now', note: 'Currently learning', skills: ['TypeScript', 'Next.js', 'Python', 'LLMs · RAG · AI agents'] },
]

export const servicesData = [
  {
    title: 'Full-stack web apps',
    description: 'Project-focused web application work using the MERN foundation I have built through hands-on projects.',
    items: [{ title: 'React interfaces' }, { title: 'Node.js & Express' }, { title: 'MongoDB' }],
  },
  {
    title: 'Frontend experiences',
    description: 'Responsive, user-focused interfaces with clear structure and practical interactions.',
    items: [{ title: 'React components' }, { title: 'JavaScript' }, { title: 'Tailwind CSS' }],
  },
  {
    title: 'Backend foundations',
    description: 'API and data-layer work as part of full-stack applications, while I continue to deepen my backend practice.',
    items: [{ title: 'Express.js' }, { title: 'MongoDB' }, { title: 'Firebase' }],
  },
]

export const projects: Project[] = [
  {
    slug: 'cg-savior', name: 'CG Savior', eyebrow: 'STUDENT RESOURCE SHARING',
    summary: 'A resource-sharing platform for university students.',
    description: 'CG Savior is a resource-sharing platform for university students. The known project stack includes React, Tailwind CSS, Express.js, MongoDB, and Firebase.',
    stack: ['React', 'Tailwind CSS', 'Express.js', 'MongoDB', 'Firebase'],
    liveUrl: 'https://cgsavior.web.app/dashboard', repoUrl: 'https://github.com/Sadatul99/cg-savior-client',
    challenges: ['Owner review needed: add specific implementation challenges after checking the project history or source.'],
    future: ['Owner review needed: confirm planned improvements before publishing.'],
    status: 'Live project', mark: 'CG', number: '01', image: '/images/projects/cg-savior.png',
  },
  {
    slug: 'hanle', name: 'Hanle / Camellia Skincare', eyebrow: 'SKINCARE WEBSITE',
    summary: 'A skincare-focused website, available online.',
    description: 'A skincare-focused website. The exact project name, feature set, implementation stack, and development details are awaiting owner verification.',
    stack: ['Stack details awaiting confirmation'], liveUrl: 'https://camellia-skincare.vercel.app/',
    challenges: ['Owner review needed: confirm the development challenges.'],
    future: ['Owner review needed: confirm future improvements.'], status: 'Live project', mark: 'H', number: '02', image: '/images/projects/hanle.png',
  },
  {
    slug: 'portfolio', name: 'Portfolio · Previous iteration', eyebrow: 'PERSONAL WEBSITE',
    summary: 'An earlier portfolio site and reference for this rebuild.',
    description: 'An existing portfolio website is available as a live reference. Its source repository, technology stack, and implementation details have not been supplied.',
    stack: ['Stack details awaiting confirmation'], liveUrl: 'https://luminous-scroll-show.lovable.app/',
    challenges: ['Owner review needed: confirm what was learned while building this version.'],
    future: ['This portfolio rebuild is the current iteration.'], status: 'Previous iteration', mark: 'S', number: '03', image: '/images/projects/portfolio.png',
  },
]

export const posts = [
  { number: '01', tag: 'PROJECT NOTES', title: 'Building CG Savior: turning a student need into a web application', body: 'CG Savior is a resource-sharing platform for university students. Working across a React frontend and an Express, MongoDB, and Firebase stack gave me a practical place to build with the tools I know. I am still writing down the specific trade-offs and hurdles from this project; I want those details to come from my own notes and code review, not from a polished story invented after the fact.', takeaway: 'A project becomes a better learning record when I document the decisions behind it.' },
  { number: '02', tag: 'LEARNING LOG', title: 'From MERN development toward AI engineering', body: 'My foundation is web development with the MERN stack. I am now expanding that foundation through TypeScript, Next.js, advanced backend development, Python, and topics around LLMs, retrieval-augmented generation, and AI agents. I am treating this as an active learning direction rather than claiming production AI experience.', takeaway: 'I want to understand how new capabilities fit into useful, maintainable applications.' },
]
