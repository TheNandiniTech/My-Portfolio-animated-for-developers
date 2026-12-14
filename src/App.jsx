import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, Github, Linkedin, Mail, Download, Code2, BrainCircuit,
  Database, Globe, Menu, X, Sparkles, ExternalLink, MapPin, GraduationCap,
  BriefcaseBusiness, Send, Terminal
} from "lucide-react";

const profile = {
  name: "Nandini",
  role: "Aspiring Software Developer",
  email: "nandinipawaar07@gmail.com", 
  github: "https://github.com/TheNandiniTech", 
  linkedin: "https://www.linkedin.com/in/vankudothnandini/", 
};

const skills = [
  { title: "Programming", items: ["C", "Java", "Python", "JavaScript"], icon: Code2 },
  { title: "Frontend", items: ["HTML", "CSS", "React"], icon: Globe },
  { title: "Backend & Data", items: ["Node.js", "Express.js", "MongoDB", "SQL"], icon: Database },
  { title: "AI & Core", items: ["Machine Learning", "RAG concepts", "OOP", "DSA"], icon: BrainCircuit },
];

const projects = [
  {
    number: "01",
    type: "MACHINE LEARNING · INTRUSION DETECTION",
    title: "Cost-Sensitive Ensemble Framework for IDS",
    description: "A machine-learning project focused on improving minority attack detection in network intrusion data through cost-sensitive ensemble learning and model evaluation.",
    tags: ["Python", "Machine Learning", "Ensemble Models", "IDS"],
    accent: "violet",
    href: "#contact",
    note: "Add your GitHub project link"
  },
  {
    number: "02",
    type: "AI · AGRICULTURE",
    title: "Agriculture Disease Detection",
    description: "An AI-focused project exploring how technology can support the identification of plant diseases and make agricultural information more accessible.",
    tags: ["AI/ML", "Python", "RAG concepts"],
    accent: "cyan",
    href: "#contact",
    note: "Add your GitHub project link"
  },
  {
    number: "03",
    type: "WEB DEVELOPMENT",
    title: "Full-Stack Web Applications",
    description: "A collection of web development work using React and the Node.js ecosystem, with a focus on building responsive interfaces and connecting application features.",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    accent: "pink",
    href: "#contact",
    note: "Add your GitHub project link"
  },
];

const experiences = [
  { role: "Frontend Development Intern", company: "CodeAlpha", detail: "Worked on frontend practice projects including a calculator, music player and personal portfolio.", date: "2025" },
  { role: "App Development Intern", company: "LytorTech Solutions", detail: "Completed a four-week online and four-week offline internship experience in app development.", date: "2025" },
  
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } }
};

function SectionHeading({ eyebrow, title, copy }) {
  return <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} className="section-heading">
    <span className="eyebrow"><span />{eyebrow}</span>
    <h2>{title}</h2>
    {copy && <p>{copy}</p>}
  </motion.div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Contact", "#contact"]];
  return (
    <div className="app-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">N.</span><span>NANDINI<span className="brand-dot">/</span>DEV</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
        </nav>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="availability"><span className="status-dot"/> OPEN TO OPPORTUNITIES <span className="availability-line"/></motion.div>
            <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .15 }}>HELLO, I'M {profile.name.toUpperCase()} <Sparkles size={15}/></motion.p>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2, duration: .7 }}>Turning ideas<br/>into <span className="gradient-text">digital reality.</span></motion.h1>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4 }}>I'm an aspiring software developer interested in building useful web experiences and exploring AI-powered applications. I enjoy learning new technologies and turning what I learn into working projects.</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .5 }}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-ghost" href="/resume.pdf" target="_blank" rel="noreferrer"><Download size={16}/> View résumé</a>
            </motion.div>
            <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .7 }}>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href={`mailto:${profile.email}`}><Mail size={17}/> Email</a>
            </motion.div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: .25, duration: .8 }}>
            <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/>
            <div className="photo-frame"><img src="/profile.jpeg" alt="Nandini - Software Developer"/></div>
            <div className="floating-card card-code"><Terminal size={16}/><span>const <b>developer</b> = "Nandini";</span></div>
            <div className="floating-card card-location"><MapPin size={15}/><span>Warangal, India</span></div>
            <div className="visual-caption"><span className="caption-line"/> CURIOUS MIND. BUILDER'S HEART.</div>
          </motion.div>
          <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap section-block" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curiosity is my<br/><span className="muted-heading">starting point.</span></>} />
          <div className="about-grid">
            <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="about-main">
              <p className="about-lead">I'm a B.Tech Information Technology student at <strong>Kakatiya Institute of Technology and Science, Warangal</strong>, working towards becoming a well-rounded software developer.</p>
              <p>I like understanding how things work, learning tools independently and applying that knowledge through hands-on projects. My interests sit at the intersection of software development, web technologies and AI.</p>
              <p>I'm currently strengthening my foundations and looking for opportunities where I can contribute, collaborate and keep growing.</p>
              <div className="about-meta"><span><GraduationCap size={17}/> B.Tech · Information Technology</span><span><MapPin size={17}/> Warangal, Telangana</span></div>
            </motion.div>
            <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} className="about-note">
              <span className="note-icon"><Sparkles size={20}/></span><p className="note-label">MY APPROACH</p><h3>Learn it.<br/><span className="gradient-text">Build it.</span><br/>Make it better.</h3><p>I believe progress comes from staying curious and consistently putting ideas into practice.</p>
              <div className="note-signature">— Nandini</div>
            </motion.div>
          </div>
        </section>

        <section className="skills section-wrap section-block" id="skills">
          <SectionHeading eyebrow="WHAT I WORK WITH" title={<>Tools in my<br/><span className="muted-heading">developer toolkit.</span></>} copy="A growing set of technologies I use, practise and continue to explore."/>
          <div className="skill-grid">
            {skills.map((group, i) => <motion.article key={group.title} className="skill-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .08 }}>
              <div className="skill-card-top"><span className="skill-icon"><group.icon size={20}/></span><span className="skill-index">0{i + 1}</span></div>
              <h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </motion.article>)}
          </div>
        </section>

        <section className="projects section-wrap section-block" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title={<>Ideas I've turned<br/><span className="muted-heading">into projects.</span></>} copy="A few projects that reflect my interest in solving problems through technology."/>
          <div className="project-list">
            {projects.map((project, i) => <motion.article key={project.number} className={`project-card ${project.accent}`} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="project-number">{project.number}</div>
              <div className="project-content"><p className="project-type">{project.type}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
              <a className="project-link" href={project.href} aria-label={`Project ${project.title}`}><ArrowUpRight size={22}/></a>
              <span className="project-note">{project.note}</span>
            </motion.article>)}
          </div>
        </section>

        <section className="experience section-wrap section-block" id="experience">
          <SectionHeading eyebrow="WHERE I'VE LEARNED" title={<>Experience &<br/><span className="muted-heading">learning journey.</span></>}/>
          <div className="timeline">
            {experiences.map((item, i) => <motion.div className="timeline-item" key={item.company} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div className="timeline-marker"><BriefcaseBusiness size={17}/></div><div className="timeline-content"><div className="timeline-top"><div><h3>{item.role}</h3><p>{item.company}</p></div><span>{item.date}</span></div><p className="timeline-detail">{item.detail}</p></div>
            </motion.div>)}
          </div>
        </section>

        <section className="contact section-wrap section-block" id="contact">
          <div className="contact-panel">
            <div className="contact-glow"/>
            <SectionHeading eyebrow="HAVE A PROJECT OR OPPORTUNITY?" title={<>Let's create<br/><span className="gradient-text">something meaningful.</span></> } copy="I'm always happy to connect, exchange ideas and explore opportunities to learn and contribute."/>
            <a className="button button-primary contact-button" href={`mailto:${profile.email}`}><Send size={16}/> Get in touch <ArrowUpRight size={17}/></a>
            <div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ExternalLink size={13}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ExternalLink size={13}/></a><a href={`mailto:${profile.email}`}><Mail size={18}/> Email <ExternalLink size={13}/></a></div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">N.</span><span>NANDINI<span className="brand-dot">/</span>DEV</span></a><p>Designed & built with curiosity <span>✦</span> © {new Date().getFullYear()} Nandini</p><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

export default App;
