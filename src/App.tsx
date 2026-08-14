import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Github,
  Globe2,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  MoveRight,
  MousePointer2,
  Play,
  Sparkles,
  X,
} from 'lucide-react';

const PROFILE = {
  name: 'Sameer',
  email: 'sameerkasbe145@gmail.com',
  github: 'https://github.com/sameerkasbe',
  linkedin: 'https://www.linkedin.com/in/sameer-kasbe-22689038b/',
  instagram: 'https://www.instagram.com/duh.its_sameer_/',
  projectUrl: '#project',
  projectGithub: 'https://github.com/sameerkasbe',
  internshipCompany: 'Your internship company',
  internshipRole: 'Your role',
  internshipDates: '2024 — Present',
};

const skills = [
  ['HTML', 'the bones of the internet'],
  ['CSS', 'making pixels feel like something'],
  ['JavaScript', 'logic, motion and weird little experiments'],
  ['Python', 'building logic and useful tools'],
  ['Flask', 'small backends with big potential'],
  ['MySQL', 'keeping data where it belongs'],
  ['WordPress', 'real websites, real updates'],
  ['Git', 'save point for every idea'],
  ['GitHub', 'shipping in public'],
  ['React', 'currently learning the good stuff'],
  ['UI / UX', 'thinking about the person on the other side'],
];

const learning = ['REACT', 'MODERN JS', 'ADVANCED UI', 'BACKEND', 'DATABASES', 'APIs'];

function Doodle({ type = 'arrow' }: { type?: 'arrow' | 'circle' | 'star' }) {
  if (type === 'circle') {
    return <svg className="doodle doodle-circle" viewBox="0 0 180 70" aria-hidden="true"><path d="M11 36C31 10 148 4 169 28c16 19-74 42-135 27C2 48-2 35 11 36Z" /></svg>;
  }
  if (type === 'star') {
    return <svg className="doodle doodle-star" viewBox="0 0 50 50" aria-hidden="true"><path d="M25 3l5 16 16 6-16 5-5 17-5-17-16-5 16-6 5-16Z" /></svg>;
  }
  return <svg className="doodle doodle-arrow" viewBox="0 0 130 70" aria-hidden="true"><path d="M7 8c29 45 65 56 111 30" /><path d="m94 20 27 18-28 12" /></svg>;
}

function Avatar({ hero = false }: { hero?: boolean }) {
  return (
    <div className={`avatar ${hero ? 'avatar-hero' : ''}`} aria-label="Stylized portrait of Sameer" role="img">
      <div className="avatar-grid" />
      <div className="avatar-hair" />
      <div className="avatar-face">
        <div className="avatar-ear" />
        <div className="avatar-eye avatar-eye-left" /><div className="avatar-eye avatar-eye-right" />
        <div className="avatar-glasses" /><div className="avatar-nose" /><div className="avatar-mouth" />
      </div>
      <div className="avatar-neck" /><div className="avatar-shirt" />
      <span className="avatar-caption">made of curiosity</span>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [cursor, setCursor] = useState({ x: -100, y: -100, label: '' });
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.2, 0.5] });
    sections.forEach((section) => observer.observe(section));
    const onMove = (event: MouseEvent) => setCursor({ x: event.clientX, y: event.clientY, label: '' });
    window.addEventListener('mousemove', onMove);
    return () => { observer.disconnect(); window.removeEventListener('mousemove', onMove); };
  }, []);

  const setCursorLabel = (label: string) => setCursor((current) => ({ ...current, label }));
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };
  const dragOrb = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const box = stageRef.current.getBoundingClientRect();
    setDrag({ x: Math.max(-150, Math.min(150, event.clientX - box.left - box.width / 2)), y: Math.max(-80, Math.min(80, event.clientY - box.top - box.height / 2)) });
  };

  return (
    <main className="site-shell" onPointerMove={dragOrb}>
      <div className="grain" /><div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="custom-cursor" style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }}><span>{cursor.label}</span></div>

      <header className="topbar">
        <button className="brand" onClick={() => scrollTo('home')} aria-label="Back to home"><span>S</span><small>AMEER</small></button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {['work', 'about', 'experience', 'contact'].map((item) => <button className={activeSection === item ? 'active' : ''} key={item} onClick={() => scrollTo(item)}>{item}<i /></button>)}
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={20} /><span>MENU</span></button>
      </header>
      {menuOpen && <div className="menu-overlay"><button className="close-menu" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={28} /></button><span className="menu-kicker">NAVIGATE / 00</span>{['home', 'work', 'about', 'experience', 'contact'].map((item, index) => <button key={item} onClick={() => scrollTo(item)}><em>0{index + 1}</em>{item}</button>)}<div className="menu-foot">Software Development Student<br />Building in public, learning in motion.</div></div>}

      <section id="home" data-section className="hero section-pad">
        <div className="hero-topline"><span className="status-dot" /> ONLINE / BUILDING / LEARNING <span className="hero-index">SCROLL TO EXPLORE <ArrowDownRight size={15} /></span></div>
        <div className="hero-copy"><p className="eyebrow">Software development student <span>·</span> real-world curious</p><h1><span>HEY, I'M</span><strong>SAMEER<span className="red-dot">.</span></strong></h1><div className="hero-subline"><span>01</span><p>Turning complicated things<br />into <b>understandable experiences.</b></p></div></div>
        <div className="hero-portrait"><Avatar hero /><div className="portrait-note">that's me, roughly <Doodle type="arrow" /></div></div>
        <div className="hero-marquee"><div>BUILD <span>·</span> LEARN <span>·</span> REPEAT <span>·</span> BUILD <span>·</span> LEARN <span>·</span> REPEAT <span>·</span></div></div>
        <div className="hero-bottom"><span>01 / 05</span><span className="scroll-prompt">KEEP GOING <MoveRight size={17} /></span></div>
      </section>

      <section id="about" data-section className="about section-pad">
        <div className="section-label"><span>02</span> A LITTLE CONTEXT</div><div className="about-layout"><h2>WHO<br /><span>AM I?</span></h2><div className="about-story"><p className="big-copy">I'm a Software Development student who enjoys turning ideas into working digital experiences.</p><p className="body-copy">I've spent more than a year gaining real-world experience through internship work, website tasks and digital projects. Still learning. Still building. Very much not done yet.</p><div className="word-stack"><span>STUDENT</span><span>BUILDER</span><span>WEB DEVELOPER</span><span>ALWAYS LEARNING</span></div><p className="hand-note">still figuring things out :)</p></div></div><Doodle type="circle" /></section>

      <section id="experience" data-section className="experience section-pad"><div className="section-label"><span>03</span> THE REAL STUFF</div><div className="experience-heading"><h2>REAL WORLD <i>&gt;</i><br /><span>TUTORIALS.</span></h2><p>Somewhere between learning the rules and figuring out how to break them, I got to work on real things for real people.</p></div><div className="timeline"><div className="timeline-marker"><span>01</span><div /></div><div className="timeline-content"><div className="timeline-meta"><span>01+ YEAR OF EXPERIENCE</span><span>INTERNSHIP / {PROFILE.internshipDates}</span></div><h3>Learning by<br /><em>shipping.</em></h3><p>Website updates. WordPress work. Content and blog improvements. Plugin research and implementation. Generating ideas for digital projects. Working with requirements that don't come with a neat tutorial.</p><div className="task-list"><span>WORDPRESS WEBSITE WORK</span><span>WEBSITE IMPROVEMENTS</span><span>REAL PROJECT REQUIREMENTS</span></div></div></div><div className="editable-note">Experience details can grow here <span>→</span></div></section>

      <section id="work" data-section className="work section-pad"><div className="section-label"><span>04</span> SELECTED WORK / 01</div><div className="project-intro"><p className="project-number">PROJECT 01 <span>PERSONAL PROJECT</span></p><h2>JARGON<br /><span>TRANSLATOR<span className="red-dot">.</span></span></h2><p className="project-description">A tool designed to turn complicated technical jargon into simpler, understandable language.</p></div><div className="project-visual" onMouseEnter={() => setCursorLabel('VIEW')} onMouseLeave={() => setCursorLabel('')}><div className="project-glow" /><div className="terminal-window"><div className="terminal-top"><span /><span /><span /><small>jargon_translator / translate.py</small></div><div className="terminal-body"><div><b>01</b><code><i>input</i> = <strong>"What is an API?"</strong></code></div><div><b>02</b><code><i>output</i> = <strong>"A way for two apps to talk."</strong></code></div><div className="terminal-cursor">_</div></div><div className="terminal-stamp">MAKE IT<br /><b>UNDERSTANDABLE</b></div></div><div className="visual-tag">FLASK × MYSQL × JS</div></div><div className="project-details"><div className="tech-list">{['Python', 'Flask', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'JSON'].map((tech) => <span key={tech}>{tech}</span>)}</div><div className="project-actions"><a href={PROFILE.projectUrl} onMouseEnter={() => setCursorLabel('OPEN')} onMouseLeave={() => setCursorLabel('')}><span>VIEW PROJECT</span><ArrowUpRight size={18} /></a><a href={PROFILE.projectGithub} onMouseEnter={() => setCursorLabel('CODE')} onMouseLeave={() => setCursorLabel('')}><span>VIEW CODE</span><Github size={17} /></a></div></div><div className="more-loading"><span className="loading-orbit"><Sparkles size={18} /></span><p><b>MORE LOADING...</b><br />One project I'm proud of.<br />More currently being built.</p></div></section>

      <section id="skills" data-section className="skills section-pad"><div className="section-label"><span>05</span> THE TOOLBOX</div><h2>CURRENTLY<br /><span>OBSESSED WITH.</span></h2><p className="skills-intro">No percentage bars. No pretending to know everything. Just a growing collection of things I like making things with.</p><div className="skill-cloud">{skills.map(([name, description], index) => <button key={name} className={`skill-pill pill-${index % 5}`} onMouseEnter={() => setCursorLabel('INFO')} onMouseLeave={() => setCursorLabel('')}><span>{name}</span><small>{description}</small></button>)}</div></section>

      <section className="learning section-pad"><div className="learning-heading"><div className="section-label"><span>06</span> IN PROGRESS</div><h2>CURRENTLY<br /><i>LEARNING...</i></h2></div><div className="learning-wheel">{learning.map((item, index) => <span key={item} style={{ ['--i' as string]: index }}>{item}</span>)}<div className="wheel-center"><Code2 size={23} /><small>NOT<br />EXPERT<br />YET</small></div></div><Doodle type="star" /></section>

      <section id="play" data-section className="playground section-pad" ref={stageRef}><div className="section-label"><span>07</span> A SMALL DETOUR</div><div className="play-heading"><h2>PLAY<br /><span>AROUND.</span></h2><p>Move the cursor. Drag the little red thing. This is the part where the website proves it has a pulse.</p></div><div className="play-stage"><div className="play-grid" /><div className="orb" style={{ transform: `translate3d(${drag.x}px, ${drag.y}px, 0)` }} onMouseEnter={() => setCursorLabel('DRAG')} onMouseLeave={() => setCursorLabel('')}><div /><span>grab me</span></div><div className="play-cross">+</div><div className="play-caption">INTERACTIVE<br />/ PLAYGROUND</div><MousePointer2 className="play-pointer" size={22} /></div></section>

      <section id="contact" data-section className="contact section-pad"><Doodle type="arrow" /><div className="section-label"><span>08</span> LAST THING</div><div className="contact-copy"><p>YOU MADE IT<br />THIS FAR<span className="red-dot">.</span></p><h2>MIGHT AS WELL<br /><i>SAY HI.</i></h2></div><div className="contact-actions"><a href={`mailto:${PROFILE.email}`} onMouseEnter={() => setCursorLabel('EMAIL')} onMouseLeave={() => setCursorLabel('')}><Mail size={18} /> EMAIL ME <ArrowUpRight size={17} /></a><a href={PROFILE.github} onMouseEnter={() => setCursorLabel('OPEN')} onMouseLeave={() => setCursorLabel('')}><Github size={18} /> GITHUB <ArrowUpRight size={17} /></a><a href={PROFILE.linkedin} onMouseEnter={() => setCursorLabel('OPEN')} onMouseLeave={() => setCursorLabel('')}><Linkedin size={18} /> LINKEDIN <ArrowUpRight size={17} /></a><a href={PROFILE.instagram} onMouseEnter={() => setCursorLabel('OPEN')} onMouseLeave={() => setCursorLabel('')}><Instagram size={18} /> INSTAGRAM <ArrowUpRight size={17} /></a></div></section>

      <footer><div className="footer-brand"><span>SAMEER</span><small>SOFTWARE DEVELOPMENT STUDENT</small></div><div className="footer-center">Built with curiosity, caffeine<br />and probably too much CSS.</div><div className="footer-links"><a href={PROFILE.github} aria-label="GitHub"><Github size={17} /></a><a href={PROFILE.linkedin} aria-label="LinkedIn"><Linkedin size={17} /></a><a href={PROFILE.instagram} aria-label="Instagram"><Instagram size={17} /></a><a href={`mailto:${PROFILE.email}`} aria-label="Email"><Mail size={17} /></a></div><span className="footer-year">© 2026</span></footer>
    </main>
  );
}

export default App;
