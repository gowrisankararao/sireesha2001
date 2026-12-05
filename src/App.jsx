import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  MoveUpRight,
  Play,
  Sparkles,
  X,
  Youtube,
} from "lucide-react";
import { services } from "./data/services.js";
import { projectCategories, projects } from "./data/projects.js";

const emailAddress = "penkisireesha21@gmail.com";
const whatsappUrl =
  "https://wa.me/918096578794?text=Hello%20Sireesha!%20I%20visited%20your%20portfolio%20website%20and%20I%27m%20interested%20in%20your%20creative%20services.%20Could%20you%20please%20share%20more%20details%3F";
const portraitPath = `${import.meta.env.BASE_URL}images/sireesha-portrait.jpg`;

const navItems = [
  ["Home", "#home"],
  ["About Me", "#about"],
  ["Skills", "#skills"],
  ["Services", "#services"],
  ["Portfolio", "#portfolio"],
  ["Why Choose Me", "#why-me"],
  ["Contact", "#contact"],
];

const skills = [
  "Professional video editing",
  "Graphic designing",
  "AI content creation",
  "Promotional video creation",
  "Business video creation",
  "Social media management",
  "Digital marketing solutions",
  "Creative storytelling",
  "Logo designing",
  "Poster designing",
  "Thumbnail designing",
  "Social media creative designs",
];

const reasons = [
  ["A fresh perspective", "Creative ideas shaped around your brand, audience, and goals."],
  ["Care in every detail", "Thoughtful choices, from the first concept to the finishing touches."],
  ["Work made for you", "Custom creative that feels like your brand—not a one-size-fits-all template."],
  ["Clear communication", "A friendly, collaborative process with space for your input."],
  ["Reliable delivery", "A considered workflow that respects your brief and agreed timeline."],
  ["Support that continues", "Helpful, attentive support as your creative needs take shape."],
  ["Quality with purpose", "Professional, polished work that serves a clear communication goal."],
  ["Affordable creative services", "Flexible service options to help find an approach that fits your project."],
];

const socialLinks = [
  {
    label: "Instagram",
    Icon: Instagram,
    href: "https://www.instagram.com/digital_earn_with_siri?jplx=aWgyNmJhZjdwZ3R6",
  },
  { label: "YouTube", Icon: Youtube },
  { label: "Facebook", Icon: Facebook },
];

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? " centered" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All projects");
  const [activeProject, setActiveProject] = useState(null);
  const [selectedService, setSelectedService] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [showTop, setShowTop] = useState(false);

  const visibleProjects = useMemo(
    () =>
      activeCategory === "All projects"
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [activeCategory],
  );

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      revealObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setActiveProject(null);
    };
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject]);

  const prepareEnquiry = (serviceTitle = "") => {
    setSelectedService(serviceTitle);
    setFormMessage("");
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const submitEnquiry = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone") || "Not provided";
    const service = formData.get("service");
    const details = formData.get("details");
    const subject = encodeURIComponent(`Portfolio enquiry — ${service}`);
    const body = encodeURIComponent(
      `Hello Sireesha,\n\n${details}\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}`,
    );
    setFormMessage("Your email app should open with this enquiry ready to send. If it doesn't, write directly to the email address shown here.");
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <header className="site-header">
        <div className="nav-wrap">
          <a className="wordmark" href="#home" aria-label="Sireesha Penki home">
            <span className="wordmark-monogram">S</span>
            <span>Sireesha <b>Penki</b><small>Digital creator & designer</small></span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={`main-nav${menuOpen ? " nav-open" : ""}`} aria-label="Main navigation">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a className="nav-hire" href="#contact" onClick={() => setMenuOpen(false)}>
              Let&apos;s talk <ArrowUpRightIcon />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <span className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> Independent creative partner</span>
            <h1>Hello, I&apos;m<br /><em>Sireesha Penki.</em></h1>
            <p className="hero-role">Freelance Digital Creator <span>&</span> Creative Designer</p>
            <p className="hero-description">
              I create engaging videos, thoughtful graphic design, and AI-powered content to help businesses show up with confidence.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#portfolio">Explore my work <ArrowDownRight size={17} /></a>
              <a className="button button-outline" href="#contact">Hire me <MoveUpRight size={16} /></a>
              <a className="button button-text" href="#contact">Contact me <ArrowRight size={16} /></a>
            </div>
            <a className="hero-text-link" href="#about">A little more about me <ArrowDown size={14} /></a>
            <div className="hero-social">
              <span>Find me on</span>
              {socialLinks.map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href || "#contact"}
                  aria-label={href ? `Visit Instagram profile` : `${label} — social profile coming soon`}
                  title={href ? `Visit ${label}` : `${label} profile coming soon`}
                  target={href ? "_blank" : undefined}
                  rel={href ? "noreferrer" : undefined}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-image-frame">
              <img src={portraitPath} alt="Portrait of Sireesha Penki" className="portrait-image" onError={(event) => event.currentTarget.removeAttribute("src")} />
              <div className="portrait-placeholder">
                <span className="portrait-initial">S</span>
                <span className="portrait-hint">Your portrait goes here</span>
              </div>
            </div>
            <div className="hero-image-caption"><span>CREATIVE MIND</span><span>INDIA · AVAILABLE FOR PROJECTS</span></div>
            <div className="hero-sticker"><Sparkles size={16} /><span>Ideas<br />into impact</span></div>
            <div className="hero-orbit" aria-hidden="true" />
          </div>
          <div className="hero-bottom-note"><span>01 / 06</span><span>Scroll to explore</span><ChevronDown size={15} /></div>
        </section>

        <section className="intro-strip" aria-label="Creative services">
          <div className="intro-strip-inner">
            <span>VIDEO</span><i>✳</i><span>DESIGN</span><i>✳</i><span>AI CONTENT</span><i>✳</i><span>STORYTELLING</span><i>✳</i><span>DIGITAL GROWTH</span>
          </div>
        </section>

        <section className="about section-shell section-pad" id="about">
          <div className="about-visual reveal">
            <div className="about-image-wrap">
              <img src={portraitPath} alt="Sireesha Penki, digital creator" className="portrait-image" loading="lazy" onError={(event) => event.currentTarget.removeAttribute("src")} />
              <div className="portrait-placeholder">
                <span className="portrait-initial">S</span>
                <span className="portrait-hint">Portrait placeholder</span>
              </div>
            </div>
            <div className="about-note"><span className="note-mark">“</span><p>Creativity is how a good idea finds its way into the world.</p></div>
            <span className="image-index">ABOUT / 01</span>
          </div>
          <div className="about-copy reveal">
            <SectionHeading eyebrow="A little introduction" title={<>A creative partner<br />for your next idea.</>} />
            <p>I&apos;m Sireesha, a Digital Creator and Freelancer. I help businesses grow online through creative promotional videos, attractive graphic designs, professional video editing, and digital marketing solutions.</p>
            <p>My goal is to help small businesses build a strong online presence with creative ideas and professional digital services.</p>
            <p>I believe in creativity, quality, and delivering work that makes every brand stand out.</p>
            <a className="text-link" href="#contact">Let&apos;s make something meaningful <ArrowRight size={16} /></a>
            <div className="about-signoff">Sireesha <span>— Digital Creator</span></div>
          </div>
        </section>

        <section className="skills-section section-pad" id="skills">
          <div className="section-shell">
            <SectionHeading eyebrow="The things I do" title="Creative skills, thoughtfully applied." description="A versatile mix of creative and digital skills to help bring your ideas to life." />
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-item reveal" key={skill}>
                  <span className="skill-number">{String(index + 1).padStart(2, "0")}</span>
                  <span>{skill}</span>
                  <ArrowUpRightIcon />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="section-shell">
            <div className="section-heading-row reveal">
              <SectionHeading eyebrow="Ways we can work together" title={<>Small details.<br /><em>Big-picture creativity.</em></>} description="Creative digital solutions to help businesses, brands, and individuals build a strong online presence." />
              <span className="section-side-note">01 — 10<br />CREATIVE SERVICES</span>
            </div>
            <div className="services-grid">
              {services.map(({ number, title, icon: Icon, description, image }) => (
                <article className="service-card reveal" key={title}>
                  <div className="service-image">
                    <img src={image} alt="" loading="lazy" />
                    <span className="service-number">{number}</span>
                    <span className="service-icon"><Icon size={19} strokeWidth={1.6} /></span>
                  </div>
                  <div className="service-card-content">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <button className="text-link service-link" type="button" onClick={() => prepareEnquiry(title)}>
                      Enquire about this <ArrowRight size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-section section-pad" id="portfolio">
          <div className="section-shell">
            <div className="portfolio-heading reveal">
              <SectionHeading eyebrow="Selected explorations" title={<>A peek into my<br /><em>creative world.</em></>} description="Explore visual directions across video, design, and digital storytelling." />
              <div className="portfolio-label"><span className="label-dot" /> CONCEPT PREVIEWS<br />NOT CLIENT PROJECTS</div>
            </div>
            <div className="filter-list" role="group" aria-label="Filter projects by category">
              {projectCategories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={activeCategory === category ? "filter-button active" : "filter-button"}
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="projects-grid">
              {visibleProjects.map((project, index) => (
                <button
                  className={`project-card reveal${index === 0 ? " project-featured" : ""}`}
                  key={project.id}
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Preview ${project.title}, ${project.category}`}
                >
                  <span className="project-image">
                    <img src={project.image} alt="" loading="lazy" />
                    {project.type === "video" && <span className="play-indicator"><Play size={16} fill="currentColor" /></span>}
                    <span className="project-open"><ExternalLink size={16} /></span>
                    <span className="project-concept">CONCEPT PREVIEW</span>
                  </span>
                  <span className="project-info">
                    <span><small>{project.category}</small><strong>{project.title}</strong></span>
                    <ArrowUpRightIcon />
                  </span>
                </button>
              ))}
            </div>
            <p className="portfolio-disclaimer">These are illustrative placeholders, not representations of completed client work. Replace them with Sireesha&apos;s own projects before publishing.</p>
          </div>
        </section>

        <section className="why-section section-pad" id="why-me">
          <div className="section-shell">
            <div className="why-top reveal">
              <SectionHeading eyebrow="The difference is in the details" title={<>Good work starts<br />with <em>good collaboration.</em></>} description="Creative thinking, professional quality, and dedicated support for every project." />
              <a className="button button-light" href="#contact">Let&apos;s talk about it <ArrowUpRightIcon /></a>
            </div>
            <div className="reasons-grid">
              {reasons.map(([title, description], index) => (
                <article className="reason-card reveal" key={title}>
                  <span className="reason-number">{String(index + 1).padStart(2, "0")}</span>
                  <Check size={17} className="reason-check" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="workspace-section section-pad">
          <div className="section-shell workspace-layout">
            <div className="workspace-copy reveal">
              <span className="eyebrow">Where ideas take shape</span>
              <h2>My creative<br /><em>workspace.</em></h2>
              <p>A creative space where ideas turn into engaging digital experiences. From first sketch to final edit, this is where thoughtful stories take shape.</p>
              <span className="workspace-caption"><span className="label-dot" /> A LITTLE SPACE FOR BIG IDEAS</span>
            </div>
            <div className="workspace-photo reveal">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=88"
                alt="A bright, modern creative workspace with a desktop computer"
                loading="lazy"
              />
              <span className="workspace-photo-tag">THE CREATIVE CORNER · INDIA</span>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="section-shell">
            <div className="contact-heading reveal">
              <span className="eyebrow"><span className="eyebrow-dot" /> The next step starts here</span>
              <h2>Let&apos;s work<br /><em>together.</em></h2>
              <p>Have a business, brand, or creative project in mind? Let&apos;s work together and turn your ideas into professional digital content.</p>
            </div>
            <div className="contact-grid">
              <div className="contact-details reveal">
                <span className="contact-kicker">SAY HELLO</span>
                <h3>Good things begin<br />with a conversation.</h3>
                <a className="contact-detail" href={`mailto:${emailAddress}`}><span className="contact-icon"><Mail size={18} /></span><span><small>EMAIL ME</small>{emailAddress}</span><ArrowUpRightIcon /></a>
                <a className="contact-detail" href="tel:+918096578794"><span className="contact-icon"><MessageCircle size={18} /></span><span><small>CALL / WHATSAPP</small>+91 80965 78794</span><ArrowUpRightIcon /></a>
                <div className="contact-socials">
                  <span>INDIA · OPEN TO CREATIVE ENQUIRIES</span>
                  {socialLinks.map(({ label, Icon, href }) => (
                    <a
                      key={label}
                      href={href || "#contact"}
                      aria-label={href ? `Visit Instagram profile` : `${label} profile coming soon`}
                      title={href ? `Visit ${label}` : `${label} profile coming soon`}
                      target={href ? "_blank" : undefined}
                      rel={href ? "noreferrer" : undefined}
                    >
                      <Icon size={17} />
                    </a>
                  ))}
                </div>
                <a className="button whatsapp-button" href={whatsappUrl} target="_blank" rel="noreferrer">
                  <MessageCircle size={17} /> Chat on WhatsApp <ArrowUpRightIcon />
                </a>
              </div>
              <form className="contact-form reveal" onSubmit={submitEnquiry}>
                <div className="form-heading"><span>PROJECT ENQUIRY</span><span>01 — 04</span></div>
                <label>
                  <span>Your name *</span>
                  <input name="name" type="text" autoComplete="name" placeholder="How should I address you?" required />
                </label>
                <div className="form-row">
                  <label>
                    <span>Email address *</span>
                    <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                  </label>
                  <label>
                    <span>Phone number</span>
                    <input name="phone" type="tel" autoComplete="tel" placeholder="+91" />
                  </label>
                </div>
                <label>
                  <span>What can I help with? *</span>
                  <select name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)} required>
                    <option value="" disabled>Select a service</option>
                    {services.map((service) => <option value={service.title} key={service.title}>{service.title}</option>)}
                    <option value="Something else">Something else</option>
                  </select>
                </label>
                <label>
                  <span>Tell me a little about your project *</span>
                  <textarea name="details" rows="3" placeholder="A few details about your idea, timing, or goals..." required />
                </label>
                <button className="button button-dark form-submit" type="submit">Prepare enquiry email <ArrowUpRightIcon /></button>
                <p className="form-note">This form opens your email app; it does not send data to a server. Prefer WhatsApp? <a href={whatsappUrl} target="_blank" rel="noreferrer">Message Sireesha directly.</a></p>
                {formMessage && <p className="form-feedback" role="status">{formMessage}</p>}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell">
          <div className="footer-main">
            <div className="footer-brand">
              <a className="wordmark footer-wordmark" href="#home"><span className="wordmark-monogram">S</span><span>Sireesha <b>Penki</b><small>Digital creator & designer</small></span></a>
              <p>Creative ideas. Professional designs.<br />Digital growth.</p>
            </div>
            <div className="footer-nav">
              <span>EXPLORE</span>
              <div>{navItems.map(([label, href]) => <a href={href} key={href}>{label === "About Me" ? "About" : label === "Why Choose Me" ? "Why Choose Me" : label}</a>)}</div>
            </div>
            <div className="footer-connect">
              <span>LET&apos;S CONNECT</span>
              <a href={`mailto:${emailAddress}`}>{emailAddress}</a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRightIcon /></a>
              <p>Social profiles will be added soon.</p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Sireesha Penki. All rights reserved.</span>
            <span>MADE WITH CARE <span className="footer-star">✳</span> IN INDIA</span>
            <a href="#home">BACK TO TOP <ArrowUp size={13} /></a>
          </div>
        </div>
      </footer>

      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with Sireesha on WhatsApp">
        <MessageCircle size={22} />
      </a>
      {showTop && <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ArrowUp size={18} /></button>}

      {activeProject && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveProject(null); }}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button type="button" className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close project preview"><X size={20} /></button>
            <div className="modal-image">
              {activeProject.type === "video" && activeProject.previewUrl ? (
                <video src={activeProject.previewUrl} controls playsInline poster={activeProject.image}>Your browser does not support video playback.</video>
              ) : (
                <img src={activeProject.image} alt="" />
              )}
              {activeProject.type === "video" && !activeProject.previewUrl && <span className="modal-video-note"><Play size={16} /> Video preview can be added here</span>}
            </div>
            <div className="modal-copy">
              <span className="eyebrow">{activeProject.category} · CONCEPT PREVIEW</span>
              <h2 id="modal-title">{activeProject.title}</h2>
              <p>{activeProject.description}</p>
              <p className="modal-disclaimer">Illustrative placeholder—not a completed client project.</p>
              <button type="button" className="text-link" onClick={() => { setActiveProject(null); prepareEnquiry("Something else"); }}>Discuss a similar idea <ArrowRight size={16} /></button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

function ArrowUpRightIcon() {
  return <MoveUpRight size={15} aria-hidden="true" />;
}

export default App;
