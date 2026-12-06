import { MouseEvent, useEffect, useState } from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  Check,
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sparkles,
  Star,
  Sun,
  X,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import {
  experiences,
  projects,
  skillGroups,
  type Project,
} from "@/data/portfolio";
import { translations, type Language } from "@/data/translations";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/AmrKhaled85", icon: SiGithub },
  { label: "LinkedIn", href: "https://linkedin.com/in/amr-khaled-6bb539283", icon: FaLinkedinIn },
  { label: "Email", href: "mailto:amrkhaled061@gmail.com", icon: Mail },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);

    window.addEventListener("mousemove", onMouseMove as unknown as EventListener);
    window.addEventListener("mousedown", onMouseDown as unknown as EventListener);
    window.addEventListener("mouseup", onMouseUp as unknown as EventListener);

    return () => {
      window.removeEventListener("mousemove", onMouseMove as unknown as EventListener);
      window.removeEventListener("mousedown", onMouseDown as unknown as EventListener);
      window.removeEventListener("mouseup", onMouseUp as unknown as EventListener);
    };
  }, []);

  return (
    <>
      <motion.div
        className="custom-cursor-inner"
        animate={{
          x: position.x - 7,
          y: position.y - 7,
          scale: pressed ? 0.75 : 1,
        }}
        transition={{ type: "spring", damping: 28, stiffness: 400, mass: 0.1 }}
      />
      <motion.div
        className="custom-cursor-outer"
        animate={{
          x: position.x - 22,
          y: position.y - 22,
          scale: pressed ? 0.88 : 1,
          borderColor: pressed ? "#7bd8bd" : "rgba(123, 216, 189, 0.4)",
        }}
        transition={{ type: "spring", damping: 22, stiffness: 250, mass: 0.3 }}
      />
    </>
  );
}

function LangSwitchPill({ lang, onChange }: { lang: Language; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className="lang-pill"
      aria-label="Toggle language"
      title={lang === "en" ? "Switch to Arabic" : "Switch to English"}
    >
      <motion.span
        className="lang-pill__active"
        animate={{ x: lang === "en" ? 0 : 33 }}
        transition={{ type: "spring", stiffness: 450, damping: 30 }}
      />
      <span className={`lang-pill__opt ${lang === "en" ? "is-active" : ""}`}>EN</span>
      <span className={`lang-pill__opt ${lang === "ar" ? "is-active" : ""}`}>ع</span>
    </button>
  );
}

function ProjectModal({
  project,
  onClose,
  t,
}: {
  project: Project | null;
  onClose: () => void;
  t: typeof translations.en.projects;
}) {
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
              <div style={{ position: "relative", width: "100%", height: "clamp(300px, 42vw, 480px)", overflow: "hidden", borderRadius: "16px", border: "1px solid rgba(145, 194, 181, .15)" }}>
                <img
                  src={project.gallery[slide]}
                  alt={`${project.name} screenshot ${slide + 1}`}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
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
                <h3>{t.features}</h3>
                <ul>{project.features.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul>
              </div>
              <div>
                <h3>{t.contribution}</h3>
                <ul>{project.contribution.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul>
              </div>
              <div>
                <h3>{t.challenges}</h3>
                <ul>{project.challenges.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul>
              </div>
              <div>
                <h3>{t.technologies}</h3>
                <div className="tag-list">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            </div>

            <div className="modal-actions">
              {project.github ? <a className="button button--primary" href={project.github} target="_blank" rel="noreferrer"><SiGithub />{t.github}</a> : null}
              {project.demo ? <a className="button button--secondary" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink />{t.liveDemo}</a> : null}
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

  const [lang, setLang] = useState<Language>("en");
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  useEffect(() => {
    if (theme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: "-35% 0px -55%", threshold: 0.01 },
    );
    t.nav.forEach(({ href }) => {
      const element = document.querySelector(href);
      if (element) observer.observe(element);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [t.nav]);

  const toggleLang = () => setLang((prev) => (prev === "en" ? "ar" : "en"));
  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <div className="site-shell">
      <CustomCursor />
      <a className="skip-link" href="#main">Skip to content</a>

      {/* @section: sticky-navigation */}
      <header className={`site-nav ${scrolled ? "site-nav--scrolled" : ""}`}>
        <a href="#home" className="wordmark" aria-label="Amr Khaled home">
          <span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m18 16 4-4-4-4"/>
              <path d="m6 8-4 4 4 4"/>
              <path d="m14.5 4-5 16"/>
            </svg>
          </span>
          <span className="wordmark__text">Amr Khaled</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {t.nav.map((item) => (
            <a key={item.href} href={item.href} className={activeSection === item.href.slice(1) ? "is-active" : ""}>{item.label}</a>
          ))}
        </nav>

        <div className="nav-actions">
          <LangSwitchPill lang={lang} onChange={toggleLang} />
          <button onClick={toggleTheme} className="nav-icon-btn" title="Toggle Theme (Light / Dark)" aria-label="Toggle theme">
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <a className="nav-resume" href="/Amr_Khaled_Sayed_Resume_ATS_Word_Version.pdf" download>
            <Download size={15} />
            <span>{t.hero.downloadCv}</span>
          </a>
        </div>

        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <AnimatePresence>
          {menuOpen ? (
            <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} aria-label="Mobile navigation">
              {t.nav.map((item, index) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{item.label}</a>
              ))}
              <div style={{ display: "flex", gap: "10px", marginTop: "12px", alignItems: "center", justifyContent: "space-between" }}>
                <LangSwitchPill lang={lang} onChange={toggleLang} />
                <button onClick={toggleTheme} className="nav-icon-btn">
                  {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
                </button>
              </div>
              <a className="button button--primary" href="/Amr_Khaled_Sayed_Resume_ATS_Word_Version.pdf" download style={{ marginTop: "12px" }}>
                <Download />{t.hero.downloadCv}
              </a>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>

      <main id="main">
        {/* @section: hero */}
        <section id="home" className="hero section-pad">
          <div className="hero__ambient" aria-hidden="true"><span /><span /></div>
          <motion.div className="hero__copy" initial="hidden" animate="visible" variants={reveal} transition={{ duration: 0.65 }}>
            <p className="hero__hello">{t.hero.hello}</p>
            <h1>Amr Khaled<span>Sayed</span></h1>
            <div className="hero__role"><span>{t.hero.role}</span></div>
            <p className="hero__intro">{t.hero.intro}</p>
            <div className="hero__actions">
              <a className="button button--primary" href="#projects">{t.hero.viewProjects} <ArrowDown /></a>
              <a className="button button--secondary" href="/Amr_Khaled_Sayed_Resume_ATS_Word_Version.pdf" download><Download />{t.hero.downloadCv}</a>
            </div>
            <div className="hero__socials">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"><Icon /><span>{label}</span></a>
              ))}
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
              <div className="portrait-frame" style={{ position: "relative", overflow: "hidden", minHeight: "540px", width: "100%", border: "1px solid rgba(145, 194, 181, .2)", borderRadius: "46% 46% 18px 18px", boxShadow: "0 20px 50px rgba(0,0,0,0.3)" }}>
                <img
                  src="/images/1.jpg"
                  alt="Amr Khaled"
                  style={{ width: "100%", height: "100%", minHeight: "540px", objectFit: "cover", borderRadius: "46% 46% 18px 18px" }}
                />
              </div>
            </motion.div>
            <div className="portrait-note"><Code2 /><span><strong>{t.hero.focusTitle}</strong>{t.hero.focusSub}</span></div>
          </motion.div>
          <div className="hero__scroll"><span>{t.hero.scrollText}</span><i /></div>
        </section>

        {/* @section: about */}
        <section id="about" className="about section-pad section-boundary">
          <SectionHeading index={t.about.index} eyebrow={t.about.eyebrow} title={t.about.title} description={t.about.description} />
          <div className="about__story">
            <div className="about__lead">
              <p>{t.about.lead}</p>
            </div>
            <div className="about__body">
              <p>{t.about.body1}</p>
              <p>{t.about.body2}</p>
              <div className="about__objective"><Sparkles /><span><strong>{t.about.objectiveTitle}</strong>{t.about.objectiveDesc}</span></div>
            </div>
          </div>
          <div className="stats-grid">
            {t.about.stats.map((stat, index) => (
              <motion.article key={stat.label} className={`stat-card stat-card--${index + 1}`} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal} transition={{ delay: index * 0.07 }}>
                <span className="stat-card__index">0{index + 1}</span>
                <strong>{stat.value}</strong>
                <h3>{stat.label}</h3>
                <p>{stat.detail}</p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* @section: education */}
        <section id="education" className="education section-pad section-boundary">
          <SectionHeading index={t.education.index} eyebrow={t.education.eyebrow} title={t.education.title} description={t.education.description} />
          <motion.article className="education-card" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}>
            <div className="education-card__header">
              <GraduationCap size={28} className="education-card__icon" />
              <div>
                <h3>{t.education.institution}</h3>
                <p className="education-card__degree">{t.education.degree}</p>
              </div>
            </div>
            <div className="education-card__meta">
              <span>{t.education.period}</span>
              <span className="education-card__gpa">{t.education.gpa}</span>
            </div>
          </motion.article>
        </section>

        {/* @section: skills */}
        <section id="skills" className="skills section-pad section-boundary">
          <SectionHeading index={t.skills.index} eyebrow={t.skills.eyebrow} title={t.skills.title} description={t.skills.description} />
          <div className="skill-groups">
            {skillGroups.map((group, groupIndex) => (
              <motion.article className={`skill-group skill-group--${groupIndex + 1}`} key={group.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={reveal}>
                <div className="skill-group__head">
                  <span>{t.skills.groups[groupIndex]?.eyebrow || group.eyebrow}</span>
                  <h3>{t.skills.groups[groupIndex]?.title || group.title}</h3>
                </div>
                <div className="skill-grid">
                  {group.skills.map(({ name, icon: Icon }) => <div className="skill-item" key={name}><Icon /><span>{name}</span></div>)}
                </div>
              </motion.article>
            ))}
          </div>
          <div className="concept-strip"><span>{t.skills.conceptLabel}</span><p>{t.skills.conceptDesc}</p></div>
        </section>

        {/* @section: experience */}
        <section id="experience" className="experience section-pad section-boundary">
          <SectionHeading index={t.experience.index} eyebrow={t.experience.eyebrow} title={t.experience.title} description={t.experience.description} />
          <div className="timeline">
            {experiences.map((experience, index) => {
              const trItem = t.experience.items[index];
              const role = trItem?.role || experience.role;
              const company = trItem?.company || experience.company;
              const location = trItem?.location || experience.location;
              const period = trItem?.period || experience.period;

              return (
                <motion.article className="timeline-item" key={`${experience.company}-${experience.period}`} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}>
                  <div className="timeline-item__number">{String(index + 1).padStart(2, "0")}</div>
                  <div className="timeline-item__period">{period}</div>
                  <div className="timeline-item__content">
                    <h3>{role}</h3>
                    <p className="timeline-item__company">{company}<span><MapPin />{location}</span></p>

                    {trItem?.details && trItem.details.length > 0 ? (
                      <ul>{trItem.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                    ) : experience.details && experience.details.length > 0 ? (
                      <ul>{experience.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                    ) : null}

                    {experience.projects && experience.projects.length > 0 ? (
                      <div className="experience-projects" style={{ marginTop: "18px", display: "grid", gap: "22px" }}>
                        {experience.projects.map((proj, pIdx) => {
                          const trProj = trItem?.projects?.[pIdx];
                          const projTitle = trProj?.title || proj.title;
                          const projDetails = trProj?.details || proj.details;
                          const btnLabel = proj.actionBtn?.label === "View Review" ? t.experience.viewReview : t.experience.viewProof;

                          return (
                            <div key={proj.title} className="experience-project-item">
                              <h4 style={{ margin: "0 0 8px", color: "#e3eae6", fontSize: "14px", fontWeight: 600 }}>{projTitle}</h4>
                              <ul>
                                {projDetails.map((detail) => (
                                  <li key={detail}>{detail}</li>
                                ))}
                              </ul>
                              {proj.actionBtn ? (
                                <div style={{ marginTop: "12px" }}>
                                  <a href={proj.actionBtn.href} target="_blank" rel="noreferrer" className="button button--secondary" style={{ minHeight: "36px", padding: "0 14px", fontSize: "11px" }}>
                                    {proj.actionBtn.label === "View Review" ? <Star size={14} /> : <ExternalLink size={14} />}
                                    {btnLabel}
                                  </a>
                                </div>
                              ) : null}
                            </div>
                          );
                        })}
                      </div>
                    ) : null}

                    {experience.actionBtn ? (
                      <div style={{ marginTop: "16px" }}>
                        <a href={experience.actionBtn.href} target="_blank" rel="noreferrer" className="button button--secondary" style={{ minHeight: "38px", padding: "0 16px", fontSize: "11px" }}>
                          {experience.actionBtn.label === "View Review" ? <Star size={14} /> : <Award size={14} />}
                          {experience.actionBtn.label === "View Review" ? t.experience.viewReview : t.experience.viewCert}
                          <ExternalLink size={13} style={{ marginLeft: "4px" }} />
                        </a>
                      </div>
                    ) : null}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* @section: projects */}
        <section id="projects" className="projects section-pad section-boundary">
          <SectionHeading index={t.projects.index} eyebrow={t.projects.eyebrow} title={t.projects.title} description={t.projects.description} />
          <div className="project-grid">
            {projects.map((project, index) => (
              <motion.article className={`project-card project-card--${index + 1}`} key={project.id} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={reveal} transition={{ delay: (index % 2) * 0.08 }}>
                <button className="project-card__open" onClick={() => setSelectedProject(project)} aria-label={`View ${project.name} details`}>
                  <div className="project-card__image-wrapper" style={{ position: "relative", width: "100%", height: "260px", overflow: "hidden", borderRadius: "14px" }}>
                    <img src={project.image} alt={project.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <span className="project-card__arrow"><ArrowRight /></span>
                  </div>
                </button>
                <div className="project-card__meta"><span>{project.category}</span><span>{project.year}</span></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-card__tech">{project.tech.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="project-card__links">
                  <button onClick={() => setSelectedProject(project)}>{t.projects.viewCase} <ChevronRight /></button>
                  {project.github ? <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub`}><SiGithub /></a> : null}
                  {project.demo ? <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`}><ExternalLink /></a> : null}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* @section: contact */}
        <section id="contact" className="contact section-pad section-boundary">
          <div className="contact__intro" style={{ gridColumn: "1 / -1" }}>
            <span className="section-kicker"><span>{t.contact.index}</span>{t.contact.eyebrow}</span>
            <h2>{t.contact.title}</h2>
            <p>{t.contact.description}</p>
            <div className="contact-links" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", marginTop: "40px" }}>
              <a href="mailto:amrkhaled061@gmail.com"><Mail /><span><small>{t.contact.email}</small>amrkhaled061@gmail.com</span></a>
              <a href="tel:+201060874820"><Phone /><span><small>{t.contact.phone}</small>+20 106 087 4820</span></a>
              <a href="#home"><MapPin /><span><small>{t.contact.location}</small>{t.contact.locationVal}</span></a>
              <a href="https://github.com/AmrKhaled85" target="_blank" rel="noreferrer"><SiGithub /><span><small>{t.contact.github}</small>@AmrKhaled85</span></a>
              <a href="https://linkedin.com/in/amr-khaled-6bb539283" target="_blank" rel="noreferrer"><FaLinkedinIn /><span><small>{t.contact.linkedin}</small>Amr Khaled</span></a>
              <a href="https://hujrah.vercel.app" target="_blank" rel="noreferrer"><Code2 /><span><small>{t.contact.portfolio}</small>{t.contact.portfolioVal}</span></a>
            </div>
          </div>
        </section>
      </main>

      {/* @section: footer */}
      <footer className="site-footer">
        <div><a href="#home" className="wordmark"><span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg></span><span className="wordmark__text">Amr Khaled</span></a><p>{t.footer.role}</p></div>
        <p>© {new Date().getFullYear()} {t.footer.rights}</p>
        <a href="#home" className="back-to-top">{t.footer.backToTop} <ArrowUp /></a>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} t={t.projects} />
    </div>
  );
}
