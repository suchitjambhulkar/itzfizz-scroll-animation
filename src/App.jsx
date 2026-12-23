import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    title: "Nova Finance",
    category: "Fintech · Product",
    accent: "cyan",
  },
  {
    number: "02",
    title: "Haven Living",
    category: "Real Estate · Brand",
    accent: "violet",
  },
  {
    number: "03",
    title: "Orbit Health",
    category: "Health · Platform",
    accent: "mint",
  },
];

function Arrow({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function App() {
  const root = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-kicker, .hero-title span, .hero-copy, .hero-actions", {
        y: 35,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.to(".hero-orb", {
        yPercent: 30,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.from(element, {
          y: 70,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 86%",
          },
        });
      });

      gsap.utils.toArray(".project-card").forEach((card) => {
        gsap.from(card, {
          y: 80,
          scale: 0.96,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div ref={root}>
      <header className="nav">
        <a className="brand" href="#top" aria-label="Itzfizz Digital home" onClick={closeMenu}>
          <span className="brand-mark"><i /></span>
          <span>ITZFIZZ</span>
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#about" onClick={closeMenu}>About</a>
        </nav>
        <a className="nav-contact" href="mailto:hello@itzfizz.com">
          Let&apos;s talk <Arrow size={16} />
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid" />
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
          <div className="hero-content">
            <p className="hero-kicker"><span /> Independent digital studio</p>
            <h1 className="hero-title">
              <span>We build digital</span>
              <span><em>experiences</em> that move.</span>
            </h1>
            <p className="hero-copy">
              Strategy, design, and technology for ambitious brands ready to create meaningful change.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore our work <Arrow /></a>
              <a className="text-link" href="#services">What we do <span>↗</span></a>
            </div>
          </div>
          <div className="hero-footer">
            <span>Scroll to discover</span>
            <span className="scroll-line"><i /></span>
          </div>
        </section>

        <section className="intro" id="about">
          <div className="section-label reveal"><span>01</span> Who we are</div>
          <div className="intro-copy reveal">
            <h2>Digital craft for <em>bold ideas.</em></h2>
            <p>We partner with forward-thinking teams to turn complex challenges into clear, compelling digital products that people love to use.</p>
          </div>
        </section>

        <section className="work" id="work">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2>Built to make<br /><em>an impact.</em></h2>
            </div>
            <a className="text-link" href="#work">View all projects <span>↗</span></a>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className={`project-art ${project.accent}`}>
                  <div className="project-browser">
                    <div className="browser-bar"><i /><i /><i /></div>
                    <div className="browser-content">
                      <div className="mock-nav" />
                      <div className="mock-copy" />
                      <div className="mock-copy short" />
                      <div className="mock-button" />
                      <div className="mock-visual"><b /><b /><b /></div>
                    </div>
                  </div>
                </div>
                <div className="project-meta">
                  <div>
                    <span className="project-number">{project.number}</span>
                    <h3>{project.title}</h3>
                    <p>{project.category}</p>
                  </div>
                  <a href="#work" aria-label={`View ${project.title}`}><Arrow /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="services" id="services">
          <div className="section-label reveal"><span>02</span> What we do</div>
          <div className="services-list">
            {[
              ["01", "Strategy", "Positioning, research, and digital direction"],
              ["02", "Design", "Identity, UX, and high-fidelity interfaces"],
              ["03", "Development", "Fast, accessible, scalable experiences"],
            ].map(([number, title, copy]) => (
              <div className="service-row reveal" key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <Arrow />
              </div>
            ))}
          </div>
        </section>

        <section className="cta">
          <p className="eyebrow">Start a project</p>
          <h2 className="reveal">Have something<br /><em>great in mind?</em></h2>
          <a className="button button-light reveal" href="mailto:hello@itzfizz.com">
            Let&apos;s work together <Arrow />
          </a>
        </section>
      </main>

      <footer>
        <a className="brand" href="#top"><span className="brand-mark"><i /></span><span>ITZFIZZ</span></a>
        <p>© {new Date().getFullYear()} Itzfizz Digital</p>
        <div><a href="#top">LinkedIn</a><a href="#top">Instagram</a></div>
      </footer>
    </div>
  );
}
