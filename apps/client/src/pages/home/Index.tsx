import { FormEvent, MouseEvent, useEffect, useState } from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { MediaPlaceholder } from "@/components/MediaPlaceholder";
import { SectionHeading } from "@/components/SectionHeading";
import {
  certificates,
  experiences,
  featuredProject,
  navigation,
  projects,
  skillGroups,
  stats,
  type Project,
} from "@/data/portfolio";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/AmrKhaled85", icon: SiGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/amr-khaled-6bb539283", icon: FaLinkedinIn },
  { label: "Email", href: "mailto:amrkhaled061@gmail.com", icon: Mail },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (!project) return;
    setSlide(0);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") setSlide((value) => (value + 1) % project.gallery.length);
      if (event.key === "ArrowLeft") setSlide((value) => (value - 1 + project.gallery.length) % project.gallery.length);
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="modal-shell"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onMouseDown={(event: MouseEvent<HTMLDivElement>) => event.target === event.currentTarget && onClose()}
        >
          <motion.div
            className="project-modal"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.28 }}
          >
            <button className="modal-close" onClick={onClose} aria-label="Close project details"><X size={20} /></button>
            <div className="project-modal__header">
              <span>{project.category} · {project.year}</span>
              <h2 id="project-modal-title">{project.name}</h2>
              <p>{project.description}</p>
            </div>

            <div className="modal-gallery">
              <MediaPlaceholder
                label={`${project.name} — ${project.gallery[slide]}`}
                sublabel="Project screenshot will be added here"
                index={`0${slide + 1}`}
              />
              <div className="gallery-controls">
                <span>{String(slide + 1).padStart(2, "0")} / {String(project.gallery.length).padStart(2, "0")}</span>
                <div>
                  <button onClick={() => setSlide((slide - 1 + project.gallery.length) % project.gallery.length)} aria-label="Previous screenshot"><ArrowLeft /></button>
                  <button onClick={() => setSlide((slide + 1) % project.gallery.length)} aria-label="Next screenshot"><ArrowRight /></button>
                </div>
              </div>
            </div>

            <div className="project-modal__details">
              <div>
                <h3>Features</h3>
                <ul>{project.features.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul>
              </div>
              <div>
                <h3>My contribution</h3>
                <ul>{project.contribution.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul>
              </div>
              <div>
                <h3>Challenges</h3>
                <ul>{project.challenges.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul>
              </div>
              <div>
                <h3>Technologies</h3>
                <div className="tag-list">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            </div>

            <div className="modal-actions">
              {project.github ? <a className="button button--primary" href={project.github} target="_blank" rel="noreferrer"><SiGithub />GitHub</a> : null}
              {project.demo ? <a className="button button--secondary" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink />Live demo</a> : null}
              {project.status ? <span className="project-status">{project.status}</span> : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default function Index() {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [featuredSlide, setFeaturedSlide] = useState(0);
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: "-35% 0px -55%", threshold: 0.01 },
    );
    navigation.forEach(({ href }) => {
      const element = document.querySelector(href);
      if (element) observer.observe(element);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.get("name")}`);
    const body = encodeURIComponent(`From: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`);
    setFormSent(true);
    window.location.href = `mailto:amrkhaled061@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>

      {/* @section: sticky-navigation */}
      <header className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}>
        <a href="#home" className="wordmark" aria-label="Amr Khaled home">
          <span>AK</span><span className="wordmark__text">Amr Khaled</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className={activeSection === item.href.slice(1) ? "is-active" : ""}>{item.label}</a>
          ))}
        </nav>
        <a className="nav-resume" href="/Amr_Khaled_Sayed_Resume.pdf" download><Download size={16} />Download CV</a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <AnimatePresence>
          {menuOpen ? (
            <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} aria-label="Mobile navigation">
              {navigation.map((item, index) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{item.label}</a>
              ))}
              <a className="button button--primary" href="/Amr_Khaled_Sayed_Resume.pdf" download><Download />Download CV</a>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>

      <main id="main">
        {/* @section: hero */}
        <section id="home" className="hero section-pad">
          <div className="hero__ambient" aria-hidden="true"><span /><span /></div>
          <motion.div className="hero__copy" initial="hidden" animate="visible" variants={reveal} transition={{ duration: 0.65 }}>
            <div className="availability"><span />Available for frontend opportunities</div>
            <p className="hero__hello">Hello, I’m</p>
            <h1>Amr Khaled<span>Sayed.</span></h1>
            <div className="hero__role"><span>React Front-End Developer</span><span>Based in Assiut, Egypt</span></div>
            <p className="hero__intro">
              I build responsive, scalable, and user-friendly web applications—turning product ideas into thoughtful interfaces with clean code and reliable front-end architecture.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#projects">View projects <ArrowDown /></a>
              <a className="button button--secondary" href="/Amr_Khaled_Sayed_Resume.pdf" download><Download />Download CV</a>
            </div>
            <div className="hero__socials">
              {socialLinks.map(({ label, href, icon: Icon }) => <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"><Icon /><span>{label}</span></a>)}
            </div>
          </motion.div>

          <motion.div
            className="hero__portrait"
            initial={{ opacity: 0, x: 38 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="portrait-orbit" aria-hidden="true"><span>REACT</span><span>TYPESCRIPT</span></div>
            <motion.div animate={reduceMotion ? undefined : { y: [0, -9, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
              <MediaPlaceholder label="Professional profile photo" sublabel="Upload your final portrait to replace this frame" variant="portrait" />
            </motion.div>
            <div className="portrait-note"><Code2 /><span><strong>Front-end focus</strong>Reusable systems · Responsive UX</span></div>
          </motion.div>
          <div className="hero__scroll"><span>Scroll to explore</span><i /></div>
        </section>

        {/* @section: about */}
        <section id="about" className="about section-pad section-boundary">
          <SectionHeading index="01" eyebrow="About" title="Engineering interfaces with intent." description="A business-minded developer who cares equally about how a product works, how it feels, and how well it scales." />
          <div className="about__story">
            <div className="about__lead">
              <p>I’m a Frontend Developer specializing in React.js with a strong foundation in modern web development.</p>
            </div>
            <div className="about__body">
              <p>My work combines React, TypeScript, JavaScript, Tailwind CSS, and REST APIs to create interfaces that stay clear and dependable across devices.</p>
              <p>As a DEPI and NTI graduate, I’ve gained hands-on experience delivering real-world projects and collaborating in team environments. I’m passionate about clean code, practical problem-solving, and continuous technical growth.</p>
              <div className="about__objective"><Sparkles /><span><strong>Career objective</strong>Contribute to ambitious product teams where thoughtful frontend engineering creates measurable user value.</span></div>
            </div>
          </div>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.article key={stat.label} className={`stat-card stat-card--${index + 1}`} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal} transition={{ delay: index * 0.07 }}>
                <span className="stat-card__index">0{index + 1}</span>
                <strong>{stat.value}</strong>
                <h3>{stat.label}</h3>
                <p>{stat.detail}</p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* @section: skills */}
        <section id="skills" className="skills section-pad section-boundary">
          <SectionHeading index="02" eyebrow="Skills" title="A focused toolkit for modern products." description="From semantic interfaces to connected applications, every tool supports a clear role in the delivery process." />
          <div className="skill-groups">
            {skillGroups.map((group, groupIndex) => (
              <motion.article className={`skill-group skill-group--${groupIndex + 1}`} key={group.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={reveal}>
                <div className="skill-group__head"><span>{group.eyebrow}</span><h3>{group.title}</h3></div>
                <div className="skill-grid">
                  {group.skills.map(({ name, icon: Icon }) => <div className="skill-item" key={name}><Icon /><span>{name}</span></div>)}
                </div>
              </motion.article>
            ))}
          </div>
          <div className="concept-strip"><span>Also grounded in</span><p>Responsive Web Design · REST API Integration · Cross-Browser Testing · UI/UX Principles · Performance Optimization</p></div>
        </section>

        {/* @section: experience */}
        <section id="experience" className="experience section-pad section-boundary">
          <SectionHeading index="03" eyebrow="Experience" title="Learning through real delivery." description="A timeline shaped by technical training, collaborative projects, business exposure, freelance delivery, and customer empathy." />
          <div className="timeline">
            {experiences.map((experience, index) => (
              <motion.article className="timeline-item" key={`${experience.company}-${experience.period}`} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}>
                <div className="timeline-item__number">{String(index + 1).padStart(2, "0")}</div>
                <div className="timeline-item__period">{experience.period}</div>
                <div className="timeline-item__content">
                  <h3>{experience.role}</h3>
                  <p className="timeline-item__company">{experience.company}<span><MapPin />{experience.location}</span></p>
                  <ul>{experience.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* @section: featured-project */}
        <section id="projects" className="projects section-pad section-boundary">
          <SectionHeading index="04" eyebrow="Selected work" title="Hujrah—housing, made more human." description="The flagship project: a full product story covering discovery, trust, authentication, and the path from browsing to contact." />
          <motion.article className="featured-project" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={reveal}>
            <div className="featured-project__topline"><span>Flagship case study · {featuredProject.year}</span><span>01 / Featured</span></div>
            <div className="featured-project__gallery">
              <MediaPlaceholder label={`Hujrah — ${featuredProject.gallery[featuredSlide]}`} sublabel="Upload Hujrah screenshots to replace this gallery frame" index={`0${featuredSlide + 1}`} />
              <div className="gallery-controls gallery-controls--overlay">
                <span>{String(featuredSlide + 1).padStart(2, "0")} / {String(featuredProject.gallery.length).padStart(2, "0")}</span>
                <div>
                  <button onClick={() => setFeaturedSlide((featuredSlide - 1 + featuredProject.gallery.length) % featuredProject.gallery.length)} aria-label="Previous Hujrah screenshot"><ArrowLeft /></button>
                  <button onClick={() => setFeaturedSlide((featuredSlide + 1) % featuredProject.gallery.length)} aria-label="Next Hujrah screenshot"><ArrowRight /></button>
                </div>
              </div>
            </div>
            <div className="featured-project__content">
              <div className="featured-project__intro"><span>{featuredProject.category}</span><h3>{featuredProject.name}</h3><p>{featuredProject.description}</p></div>
              <div className="featured-project__facts">
                <div><h4>Core features</h4><ul>{featuredProject.features.map((item) => <li key={item}><Check />{item}</li>)}</ul></div>
                <div><h4>My contribution</h4><ul>{featuredProject.contribution.map((item) => <li key={item}><Check />{item}</li>)}</ul></div>
                <div><h4>Challenges</h4><ul>{featuredProject.challenges.map((item) => <li key={item}><Check />{item}</li>)}</ul></div>
              </div>
              <div className="featured-project__footer">
                <div className="tag-list">{featuredProject.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="project-actions"><a href={featuredProject.github} target="_blank" rel="noreferrer" className="button button--secondary"><SiGithub />GitHub</a><a href={featuredProject.demo} target="_blank" rel="noreferrer" className="button button--primary"><ExternalLink />Live demo</a></div>
              </div>
            </div>
          </motion.article>

          <div className="projects-heading"><span>More selected projects</span><p>Open any project for its full case-study view.</p></div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <motion.article className={`project-card project-card--${index + 1}`} key={project.id} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={reveal} transition={{ delay: (index % 2) * 0.08 }}>
                <button className="project-card__open" onClick={() => setSelectedProject(project)} aria-label={`View ${project.name} details`}>
                  <MediaPlaceholder label={`${project.name} screenshot`} sublabel="Project image placeholder" index={`0${index + 2}`} />
                  <span className="project-card__arrow"><ArrowRight /></span>
                </button>
                <div className="project-card__meta"><span>{project.category}</span><span>{project.year}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-card__tech">{project.tech.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="project-card__links">
                  <button onClick={() => setSelectedProject(project)}>View case study <ChevronRight /></button>
                  {project.github ? <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub`}><SiGithub /></a> : null}
                  {project.demo ? <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`}><ExternalLink /></a> : null}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* @section: freelance */}
        <section id="freelance" className="freelance section-pad section-boundary">
          <SectionHeading index="05" eyebrow="Freelance experience" title="A first client project. A five-star result." description="Real data, a real deadline, and a presentation delivered with the clarity expected in an executive setting." />
          <div className="freelance-card">
            <div className="freelance-card__rating"><div><Star fill="currentColor" /><span>5.0</span></div><p>Client rating on Mostaql</p></div>
            <div className="freelance-card__story">
              <span>Executive Presentation · Completed</span>
              <h3>From Excel data to a decision-ready presentation.</h3>
              <p>I analyzed the supplied spreadsheet, structured its story, and built a polished executive PowerPoint deck. The work was accepted successfully and earned a five-star client review.</p>
              <div className="freelance-card__metrics"><div><FileText /><span><strong>Project overview</strong>Data-led executive deck</span></div><div><BriefcaseBusiness /><span><strong>Tools used</strong>Excel · PowerPoint</span></div><div><Award /><span><strong>Client satisfaction</strong>Successful delivery</span></div></div>
            </div>
            <MediaPlaceholder label="Freelance project proof" sublabel="Mostaql review or presentation screenshot coming soon" />
          </div>
        </section>

        {/* @section: certificates */}
        <section id="certificates" className="certificates section-pad section-boundary">
          <SectionHeading index="06" eyebrow="Certificates" title="Structured learning, applied in practice." description="Certificate previews are prepared as replaceable slots and will link to the original documents when uploaded." />
          <div className="certificate-grid">
            {certificates.map((certificate, index) => (
              <motion.article className="certificate-card" key={certificate.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal} transition={{ delay: index * 0.08 }}>
                <MediaPlaceholder label={`${certificate.title} certificate`} sublabel="Certificate file coming soon" variant="certificate" index={`0${index + 1}`} />
                <div className="certificate-card__content"><span><GraduationCap />{certificate.title}</span><h3>{certificate.subtitle}</h3><p>{certificate.description}</p><button disabled title="Certificate will be available after upload">View certificate <ExternalLink /></button></div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* @section: contact */}
        <section id="contact" className="contact section-pad section-boundary">
          <div className="contact__intro">
            <span className="section-kicker"><span>07</span>Contact</span>
            <h2>Let’s build something<br /><em>clear and useful.</em></h2>
            <p>I’m open to frontend roles, collaborative product work, and freelance projects where design quality and implementation discipline both matter.</p>
            <div className="contact-links">
              <a href="mailto:amrkhaled061@gmail.com"><Mail /><span><small>Email</small>amrkhaled061@gmail.com</span></a>
              <a href="tel:+201060874820"><Phone /><span><small>Phone</small>+20 106 087 4820</span></a>
              <a href="https://github.com/AmrKhaled85" target="_blank" rel="noreferrer"><SiGithub /><span><small>GitHub</small>@AmrKhaled85</span></a>
              <a href="https://linkedin.com/in/amr-khaled-6bb539283" target="_blank" rel="noreferrer"><FaLinkedinIn /><span><small>LinkedIn</small>Amr Khaled</span></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <div className="form-row"><label><span>Your name</span><input type="text" name="name" autoComplete="name" required placeholder="How should I address you?" /></label><label><span>Your email</span><input type="email" name="email" autoComplete="email" required placeholder="you@company.com" /></label></div>
            <label><span>Project or opportunity</span><input type="text" name="subject" placeholder="Frontend role, product project, freelance work…" /></label>
            <label><span>Message</span><textarea name="message" rows={6} required placeholder="Tell me a little about what you’re working on." /></label>
            <button className="button button--primary" type="submit"><Send />Open email draft</button>
            <p className="form-note">{formSent ? "Your email app is opening with the message prepared." : "This form prepares an email in your default mail app—no data is stored."}</p>
          </form>
        </section>
      </main>

      {/* @section: footer */}
      <footer className="site-footer">
        <div><a href="#home" className="wordmark"><span>AK</span><span className="wordmark__text">Amr Khaled</span></a><p>React Front-End Developer · Assiut, Egypt</p></div>
        <p>© {new Date().getFullYear()} Amr Khaled Sayed. Built with React & TypeScript.</p>
        <a href="#home" className="back-to-top">Back to top <ArrowUp /></a>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
