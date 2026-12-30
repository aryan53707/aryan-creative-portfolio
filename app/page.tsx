"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Aperture,
  Clapperboard,
  Palette,
  Play,
  Menu,
  X,
  Instagram,
  Mail,
  Youtube,
  Sparkles,
  Scissors,
  Layers3,
  MonitorPlay,
  Image as ImageIcon,
  Send,
  CheckCircle2,
} from "lucide-react";

type Project = {
  title: string;
  category: "Video Editing" | "Graphic Design";
  type: string;
  description: string;
  visual: string;
  tag: string;
};

const projects: Project[] = [
  {
    title: "Midnight Motion",
    category: "Video Editing",
    type: "Cinematic Edit · Placeholder",
    description: "A cinematic sequence concept with atmospheric pacing, sound design and a dramatic colour grade.",
    visual: "visual-one",
    tag: "CINEMATIC",
  },
  {
    title: "Frame / Form",
    category: "Graphic Design",
    type: "Poster Design · Placeholder",
    description: "A bold visual identity study exploring contrast, typography and a minimal editorial layout.",
    visual: "visual-two",
    tag: "POSTER",
  },
  {
    title: "Beyond the Noise",
    category: "Video Editing",
    type: "Social Reel · Placeholder",
    description: "A fast-paced short-form edit concept built around rhythm, transitions and visual storytelling.",
    visual: "visual-three",
    tag: "REELS",
  },
  {
    title: "Electric Bloom",
    category: "Graphic Design",
    type: "Campaign Artwork · Placeholder",
    description: "A vibrant campaign artwork direction with layered gradients and expressive graphic elements.",
    visual: "visual-four",
    tag: "ARTWORK",
  },
  {
    title: "The Afterglow",
    category: "Video Editing",
    type: "Music Visual · Placeholder",
    description: "A mood-led music visual concept featuring atmospheric cuts and a cohesive colour palette.",
    visual: "visual-five",
    tag: "MUSIC VISUAL",
  },
  {
    title: "Less, But Louder",
    category: "Graphic Design",
    type: "Social Media Kit · Placeholder",
    description: "A clean, high-impact social design direction made to keep a brand recognisable across formats.",
    visual: "visual-six",
    tag: "SOCIAL KIT",
  },
];

const services = [
  { icon: Clapperboard, title: "Cinematic Video Editing", text: "Mood-driven edits, storytelling, pacing and polished colour." },
  { icon: Scissors, title: "Reels & Short-Form Content", text: "Engaging Instagram Reels, YouTube Shorts and social videos." },
  { icon: MonitorPlay, title: "Promotional Videos", text: "Product, brand and event videos designed to make an impression." },
  { icon: Palette, title: "Graphic Design", text: "Posters, thumbnails, social creatives and visual compositions." },
  { icon: ImageIcon, title: "Thumbnails & Cover Art", text: "Clear, expressive visuals that make people want to click." },
  { icon: Layers3, title: "Social Media Design", text: "Consistent creative assets for a recognisable online presence." },
];

const skills = [
  { name: "Adobe Premiere Pro", group: "Video Editing" },
  { name: "CapCut", group: "Video Editing" },
  { name: "VN Editor", group: "Video Editing" },
  { name: "Alight Motion", group: "Video Editing" },
  { name: "Canva", group: "Graphic Design" },
  { name: "PicsArt", group: "Graphic Design" },
  { name: "Storytelling & Pacing", group: "Creative Skills" },
  { name: "Typography & Layout", group: "Creative Skills" },
  { name: "Colour & Composition", group: "Creative Skills" },
];

const navItems = ["Home", "About", "Services", "Work", "Skills", "Contact"];

const processSteps = [
  ["01", "Discover", "Understand your goals, audience, references and the feeling the final work should create."],
  ["02", "Plan", "Shape the creative direction, visual references, structure and delivery requirements."],
  ["03", "Create", "Edit, design, refine and pay attention to the details that bring the idea together."],
  ["04", "Deliver", "Share the final files, review feedback and prepare the work for its intended platform."],
] as const;

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All Work");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);

  const filteredProjects = useMemo(
    () =>
      activeFilter === "All Work"
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  );

  function handleContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const subject = String(form.get("subject") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    if (
      !name ||
      !email ||
      !subject ||
      !message ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return;
    }

    // Replace this placeholder with your real email address before publishing.
    const destination = "akh.sandilya19@gmail.com";
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href = `mailto:${destination}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormSent(true);
    formElement.reset();
  }

  return (
    <main>
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <div className="ambient ambient-c" />

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Aryan Shandilya home">
          <span className="brand-mark">AS<span>.</span></span>
          <span className="brand-name">ARYAN <b>SHANDILYA</b></span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
          <a className="nav-mobile-cta" href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s Talk <ArrowUpRight size={15} />
          </a>
        </nav>

        <a className="header-cta" href="#contact">
          Let&apos;s Talk <ArrowUpRight size={15} />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot" /> AVAILABLE FOR FREELANCE PROJECTS</div>
          <p className="eyebrow">INDEPENDENT CREATIVE · INDIA</p>
          <h1>I turn ideas into <span className="gradient-text">visual stories.</span></h1>
          <p className="hero-description">
            I&apos;m Aryan — a video editor and graphic designer focused on creating
            thoughtful edits and striking visuals that make every frame count.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href="#contact">Let&apos;s collaborate <ArrowDownRight size={17} /></a>
          </div>
          <div className="hero-meta">
            <span><span className="meta-line" /> VIDEO EDITING</span>
            <span><span className="meta-line" /> GRAPHIC DESIGN</span>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract cinematic artwork">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-card art-card-back"><span>CREATIVE<br />IN MOTION</span><b>01 / 02</b></div>
          <div className="art-card art-card-main">
            <div className="art-topline"><span>AS — VISUAL STUDIO</span><span>EST. 20XX</span></div>
            <div className="art-sculpture">
              <div className="sculpture-core" />
              <div className="sculpture-ring" />
              <div className="sculpture-orb" />
            </div>
            <div className="art-bottomline"><span>FRAME THE FEELING.</span><span>✳</span></div>
          </div>
          <div className="floating-chip chip-top"><Aperture size={15} /> CREATIVE DIRECTION</div>
          <div className="floating-chip chip-bottom"><Sparkles size={15} /> DETAILS MATTER</div>
          <div className="art-index">01 — 06 / SELECTED VISUALS</div>
        </div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro-strip">
        <div className="section-wrap strip-inner">
          <span>ONE CREATIVE MIND.</span><b> TWO DISCIPLINES.</b>
          <span className="strip-star">✳</span>
          <span>INFINITE WAYS TO TELL A STORY.</span>
        </div>
      </section>

      <section className="section-wrap section-block about-section" id="about">
        <div className="section-kicker"><span>01 / ABOUT</span><span className="kicker-line" /></div>
        <div className="about-grid">
          <div>
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>Good visuals don&apos;t just look good. They <span className="gradient-text">make you feel.</span></h2>
          </div>
          <div className="about-copy">
            <p>
              I&apos;m Aryan Shandilya, a passionate video editor who loves turning raw
              footage into engaging visual stories. I specialize in cinematic video
              editing, reels and short-form content, documentary storytelling, and
              podcast editing. I focus on smooth transitions, sound design, and
              attention to detail to create videos that connect with audiences.
              I work with Premiere Pro, Final Cut Pro, VN Editor, and CapCut to
              bring ideas to life.
            </p>
            <a className="text-link" href="#contact">Have an idea? Let&apos;s talk <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="about-note glass-panel">
          <div className="note-symbol">✳</div>
          <div>
            <span className="eyebrow">MY CREATIVE APPROACH</span>
            <p>Thoughtful storytelling <i>+</i> strong visual identity <i>+</i> attention to detail.</p>
          </div>
          <span className="note-index">AS / 001</span>
        </div>
      </section>

      <section className="section-wrap section-block" id="services">
        <div className="section-kicker">
          <span>02 / WHAT I DO</span><span className="kicker-line" /><span className="kicker-note">CREATIVE SERVICES</span>
        </div>
        <div className="section-heading">
          <div>
            <p className="eyebrow">FROM FIRST IDEA TO FINAL FRAME</p>
            <h2>Creative work, <span className="gradient-text">made with intent.</span></h2>
          </div>
          <p className="heading-aside">Two creative disciplines. One consistent focus: making your message impossible to ignore.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article className="service-card glass-panel" key={service.title}>
                <div className="service-top">
                  <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                  <Icon size={23} strokeWidth={1.5} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <span className="service-arrow"><ArrowUpRight size={18} /></span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-wrap section-block work-section" id="work">
        <div className="section-kicker">
          <span>03 / SELECTED WORK</span><span className="kicker-line" /><span className="kicker-note">A WORK IN PROGRESS</span>
        </div>
        <div className="section-heading">
          <div>
            <p className="eyebrow">A FEW THINGS I&apos;VE BEEN CREATING</p>
            <h2>Selected <span className="gradient-text">projects.</span></h2>
          </div>
          <p className="heading-aside">A preview of the kind of visual stories and design directions featured in my portfolio.</p>
        </div>
        <div className="filter-row" role="group" aria-label="Filter projects">
          {["All Work", "Video Editing", "Graphic Design"].map((filter) => (
            <button
              key={filter}
              type="button"
              className={activeFilter === filter ? "filter-button active" : "filter-button"}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
          <span className="project-count">{filteredProjects.length.toString().padStart(2, "0")} PROJECTS</span>
        </div>
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className={`project-visual ${project.visual}`}>
                <div className="project-visual-noise" />
                <span className="project-tag">{project.tag}</span>
                <span className="project-visual-title">{project.title}</span>
                <span className="project-visual-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="project-play">
                  {project.category === "Video Editing" ? <Play size={18} fill="currentColor" /> : <ArrowUpRight size={20} />}
                </span>
              </div>
              <div className="project-info">
                <div><span className="project-type">{project.type}</span><h3>{project.title}</h3></div>
                <span className="project-category">{project.category}</span>
              </div>
              <p className="project-description">{project.description}</p>
              <span className="placeholder-label">DEMO CONTENT — REPLACE WITH YOUR OWN WORK</span>
            </article>
          ))}
        </div>
        <div className="work-footnote">
          <span className="footnote-star">✳</span>
          <p>These are visual placeholders to demonstrate the layout. Replace them with your real videos, posters and design projects before sharing the portfolio with clients.</p>
        </div>
      </section>

      <section className="section-wrap section-block skills-section" id="skills">
        <div className="section-kicker">
          <span>04 / CREATIVE TOOLKIT</span><span className="kicker-line" /><span className="kicker-note">TOOLS &amp; SKILLS</span>
        </div>
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE TOOLS BEHIND THE WORK</p>
            <h2>My creative <span className="gradient-text">toolkit.</span></h2>
          </div>
          <p className="heading-aside">A selection of tools I use and creative skills I continue to develop. No inflated skill ratings — just the tools behind my process.</p>
        </div>
        <div className="skills-panel glass-panel">
          <div className="skill-group">
            <div className="skill-group-heading"><Clapperboard size={19} /><h3>Video Editing</h3><span>01</span></div>
            <div className="skill-chips">
              {skills.filter((skill) => skill.group === "Video Editing").map((skill) => <span key={skill.name}>{skill.name}</span>)}
            </div>
          </div>
          <div className="skill-group">
            <div className="skill-group-heading"><Palette size={19} /><h3>Graphic Design</h3><span>02</span></div>
            <div className="skill-chips">
              {skills.filter((skill) => skill.group === "Graphic Design").map((skill) => <span key={skill.name}>{skill.name}</span>)}
            </div>
          </div>
          <div className="skill-group">
            <div className="skill-group-heading"><Sparkles size={19} /><h3>Creative Skills</h3><span>03</span></div>
            <div className="skill-chips">
              {skills.filter((skill) => skill.group === "Creative Skills").map((skill) => <span key={skill.name}>{skill.name}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap section-block process-section">
        <div className="section-kicker">
          <span>05 / HOW I WORK</span><span className="kicker-line" /><span className="kicker-note">THE PROCESS</span>
        </div>
        <div className="section-heading">
          <div>
            <p className="eyebrow">A CLEAR CREATIVE PROCESS</p>
            <h2>From brief to <span className="gradient-text">brilliant.</span></h2>
          </div>
        </div>
        <div className="process-grid">
          {processSteps.map(([num, title, description]) => (
            <article className="process-step" key={num}>
              <span className="process-number">{num}</span>
              <div className="process-connector" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap contact-section section-block" id="contact">
        <div className="contact-panel">
          <div className="contact-glow" />
          <div className="section-kicker"><span>06 / GET IN TOUCH</span><span className="kicker-line" /></div>
          <div className="contact-grid">
            <div className="contact-copy">
              <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
              <h2>Let&apos;s make something <span className="gradient-text">memorable.</span></h2>
              <p>Have a video, design or creative idea in mind? Tell me a little about it. I&apos;d love to hear what you&apos;re working on.</p>
              <div className="contact-detail">
                <Mail size={18} /><span>your-email@example.com</span><small>REPLACE WITH YOUR EMAIL</small>
              </div>
              <div className="social-links">
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
                <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Youtube size={18} /></a>
                <a href="mailto:your-email@example.com" aria-label="Email"><Mail size={18} /></a>
              </div>
            </div>

            <form className="contact-form glass-panel" onSubmit={handleContact}>
              <div className="form-heading"><span>START A CONVERSATION</span><Send size={17} /></div>
              <label>
                Your name
                <input name="name" type="text" placeholder="What should I call you?" required minLength={2} />
              </label>
              <label>
                Email address
                <input name="email" type="email" placeholder="you@example.com" required />
              </label>
              <label>
                Project type
                <select name="subject" required defaultValue="">
                  <option value="" disabled>Select a service</option>
                  <option>Video Editing</option>
                  <option>Graphic Design</option>
                  <option>Video + Graphic Design</option>
                  <option>Other Collaboration</option>
                </select>
              </label>
              <label>
                Tell me about your project
                <textarea name="message" rows={4} placeholder="A little about your idea, timeline and goals..." required minLength={10} />
              </label>
              <button className="button button-primary submit-button" type="submit">
                Send enquiry <ArrowUpRight size={17} />
              </button>
              {formSent && (
                <p className="form-success">
                  <CheckCircle2 size={16} /> Your email app should open with your enquiry. Remember to replace the placeholder email first.
                </p>
              )}
              <p className="form-note">This form uses your device&apos;s email app. A backend form service can be connected later.</p>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">AS<span>.</span></span>
          <span className="brand-name">ARYAN <b>SHANDILYA</b></span>
        </a>
        <p>Crafting visual stories. Designing digital experiences.</p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ARYAN SHANDILYA. ALL RIGHTS RESERVED.</span>
          <a href="#home">BACK TO TOP ↑</a>
          <span>MADE WITH CREATIVE INTENT ✳</span>
        </div>
      </footer>
    </main>
  );
}
