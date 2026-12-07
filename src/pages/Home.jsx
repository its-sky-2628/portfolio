import { useEffect, useRef, useState } from "react";
import { me, facts, projects, experience, skills, education, certs } from "../data";
import profile from "../assets/profile.jpg";
import SkillsGrid from "../components/SkillsGrid";

const Section = ({ id, title, hint, children }) => (
  <section id={id} className="section" aria-labelledby={`${id}-h`}>
    <div className="section-head">
      <h2 id={`${id}-h`}>{title}</h2>
      <p className="section-hint">{hint}</p>
    </div>
    <div>{children}</div>
  </section>
);

const greetings = ["Namaste", "Hello", "Hola", "Bonjour", "Konnichiwa"];

function Intro() {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState("show");
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setPhase("done"); return; }
    const t = setInterval(() => setI((n) => Math.min(n + 1, greetings.length - 1)), 420);
    const o = setTimeout(() => setPhase("open"), 2600);
    const d = setTimeout(() => setPhase("done"), 3700);
    return () => { clearInterval(t); clearTimeout(o); clearTimeout(d); };
  }, []);
  if (phase === "done") return null;
  return (
    <div className={`intro ${phase === "open" ? "is-open" : ""}`} aria-hidden="true">
      <div className="intro-half intro-left" />
      <div className="intro-half intro-right" />
      <div className="intro-center">
        <p className="intro-greet" key={i}>{greetings[i]}<span>.</span></p>
        <p className="intro-sub">Welcome to Shreyansh's world</p>
        <div className="intro-line" />
      </div>
    </div>
  );
}

function Tilt({ children, className, max = 10 }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${-y * max}deg`);
    el.style.setProperty("--ry", `${x * max}deg`);
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const leave = () => { ref.current?.style.setProperty("--rx", "0deg"); ref.current?.style.setProperty("--ry", "0deg"); };
  return <div ref={ref} className={`tilt ${className ?? ""}`} onMouseMove={move} onMouseLeave={leave}>{children}</div>;
}

const SECTIONS = ["about", "work", "experience", "skills", "education", "contact"];

function Bar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <>
      {open && <div className="scrim" aria-hidden="true" onClick={() => setOpen(false)} />}
      <header className="bar">
        <a href="#top" className="brand">SY</a>
        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
        <nav id="site-nav" className={open ? "is-open" : ""} aria-label="Sections">
          {SECTIONS.map((s) => (
            <a key={s} href={`#${s}`} onClick={() => setOpen(false)}>
              {s[0].toUpperCase() + s.slice(1)}
            </a>
          ))}
          <a href="/resume.pdf" className="pill" download onClick={() => setOpen(false)}>Resume</a>
        </nav>
      </header>
    </>
  );
}

export default function Home() {
  return (
    <>
      <Intro />
      <div className="scene" aria-hidden="true">
        <div className="cube c1">{[1,2,3,4,5,6].map((f) => <span key={f} className={`f f${f}`} />)}</div>
        <div className="cube c2">{[1,2,3,4,5,6].map((f) => <span key={f} className={`f f${f}`} />)}</div>
        <div className="ring" />
      </div>
      <Bar />

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="eyebrow">Hi, I am</p>
            <h1>{me.name}</h1>
            <p className="role">{me.role}</p>
            <p className="bio">{me.bio}</p>
            <div className="links">
              <a className="btn" href="#work">See my work</a>
              <div className="link-group">
                <a href={me.github} target="_blank" rel="noreferrer">GitHub</a>
                <a href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a href={`mailto:${me.email}`}>Email</a>
              </div>
            </div>
          </div>
          <Tilt className="portrait-wrap" max={14}>
            <img className="portrait" src={profile} alt={`Portrait of ${me.name}`} width="360" height="440" />
            <span className="portrait-badge">Open to work</span>
          </Tilt>
        </section>

        <dl className="facts">
          {facts.map(([n, l]) => (
            <div key={l}><dt>{n}</dt><dd>{l}</dd></div>
          ))}
        </dl>

        <Section id="about" title="About me" hint="A little about me.">
          <div className="about-panel">
            <div className="about-copy">
              <span className="about-kicker">WHO I AM / WHAT I DO</span>
              <h3>Turning ideas into <span>real-world products.</span></h3>
              <p>
                I'm Shreyansh, a Computer Science student specialising in Data Science
                at G.L. Bajaj Institute of Technology and Management. I enjoy building
                products that solve real problems — from responsive full-stack
                applications to AI-powered experiences.
              </p>
              <p>
                I work across React, Node.js, Python and machine learning. I love
                exploring new technologies, learning by building, and taking projects
                from the first idea to a live deployment.
              </p>
              <div className="about-tags">
                <span>Full-stack development</span>
                <span>AI / Machine Learning</span>
                <span>Problem solving</span>
              </div>
            </div>
            <div className="about-side">
              <div><strong>8.85</strong><span>Current CGPA</span></div>
              <div><strong>400+</strong><span>LeetCode problems</span></div>
              <div><strong>3</strong><span>Internship experiences</span></div>
            </div>
          </div>
        </Section>

        <Section id="work" title="Selected work" hint="A collection of things I've built and shipped.">
          <ul className="grid">
            {projects.map((p, index) => (
              <li key={p.title}><Tilt className="project card">
                <div className="project-meta">
                  <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                  <span>{p.stack.slice(0, 2).join(" · ")}</span>
                  <span className="project-status">{p.live ? "LIVE PROJECT" : "SOURCE CODE"}</span>
                </div>
                <div className="p-head">
                  <h3>{p.title}</h3>
                  <span className="year">{p.year}</span>
                </div>
                <p>{p.blurb}</p>
                <ul className="stack" aria-label="Tech stack">
                  {p.stack.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <div className="p-links">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer">Open live demo</a>}
                  {p.github && <a href={p.github} target="_blank" rel="noreferrer">View source</a>}
                </div>
              </Tilt></li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Experience" hint="Three internships in 2026.">
          <ul className="rows timeline">
            {experience.map(([role, org, when, what]) => (
              <li key={role} className="entry">
                <div><h3>{role}</h3><p className="muted">{org}</p></div>
                <p className="when">{when}</p>
                <p className="what">{what}</p>
              </li>
            ))}
          </ul>
        </Section>


        <SkillsGrid skills={skills} />

<Section id="education" title="My Education" hint="The journey behind my learning.">
          <div className="education-layout">
            <div className="education-intro">
              <span className="education-eyebrow">MY JOURNEY</span>
              <h3>Learning today.<br /><span>Leading tomorrow.</span></h3>
              <p>My academic journey is where curiosity meets consistency. Each milestone has helped me build a stronger foundation in technology and problem-solving.</p>
              <div className="education-count">
                <strong>{String(education.length).padStart(2, "0")}</strong>
                <span>Education milestones</span>
              </div>
            </div>

            <div className="education-timeline">
              {education.map(([deg, school, when, note], index) => (
                <article className="education-card" key={`${deg}-${school}`}>
                  <div className="education-marker">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="education-card-content">
                    <div className="education-card-top">
                      <span className="education-card-label">EDUCATION</span>
                      <span className="education-date">{when}</span>
                    </div>
                    <h3>{deg}</h3>
                    <p className="education-school">{school}</p>
                    <p className="education-note">{note}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

        </Section>

        <Section id="certifications" title="My Certifications" hint="Proof of learning, skills and curiosity.">
          <div className="certifications-intro">
            <span className="certifications-eyebrow">LEARNING NEVER STOPS</span>
            <h3>Knowledge backed by <span>certificates.</span></h3>
            <p>Explore my certifications in AI, Data Science, Generative AI and related technologies. Click any certificate to view the original PDF.</p>
          </div>

          <div className="certifications-grid">
            {[
              { title: "AI & Data Science", file: "/AI Data Sciencce (1).pdf", category: "ARTIFICIAL INTELLIGENCE" },
              { title: "Data Science with Python", file: "/DATA SCIENCE- PYTHON  (1).pdf", category: "DATA SCIENCE" },
              { title: "Oracle Certification", file: "/Oracle (1).pdf", category: "ORACLE" },
              { title: "Retrieval-Augmented Generation", file: "/Shreyansh Yadav-RAG (1).pdf", category: "GENERATIVE AI · RAG" },
              { title: "Generative AI", file: "/Shreyansh-Generative AI (1).pdf", category: "GENERATIVE AI" },
              { title: "Neural Networks & Language Models", file: "/Shreyansh-NNLM (1).pdf", category: "AI & DEEP LEARNING" },
              { title: "Generative AI Certificate", file: "/Shreyansh=GenAi (1).pdf", category: "GENERATIVE AI" },
              { title: "AI Certification", file: "/Shreyansh_AI (1).pdf", category: "ARTIFICIAL INTELLIGENCE" },
              { title: "Verified Certificate", file: "/UC-e3bcd730-32b9-43a5-b122-2e2ee49942c1 (2).pdf", category: "PROFESSIONAL LEARNING" },
              { title: "Course Completion Certificate", file: "/course_certificate (1).pdf", category: "COURSE COMPLETION" }
            ].map((cert, index) => (
              <a
                className="certification-card"
                href={encodeURI(cert.file)}
                target="_blank"
                rel="noopener noreferrer"
                key={cert.file}
              >
                <div className="certification-card-top">
                  <span className="certification-icon">PDF</span>
                  <span className="certification-number">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="certification-card-body">
                  <span className="certification-tag">{cert.category}</span>
                  <h3>{cert.title}</h3>
                </div>
                <div className="certification-card-bottom">
                  <span>View Certificate</span>
                  <span className="certification-open">↗</span>
                </div>
              </a>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Let's connect" hint="Have an idea? Let's make it happen.">
          <div className="contact-layout">
            <div className="contact-info">
              <span className="contact-eyebrow">GET IN TOUCH</span>
              <h3>Let's build<br /><span>something great.</span></h3>
              <p className="contact-description">
                I'm always open to discussing new projects, creative ideas,
                opportunities and collaborations. Drop me a message!
              </p>

              <a className="contact-detail" href={`mailto:${me.email}`}>
                <span className="contact-detail-icon">✉</span>
                <span>
                  <small>EMAIL ME AT</small>
                  <strong>{me.email}</strong>
                </span>
                <span className="contact-arrow">↗</span>
              </a>

              <div className="contact-detail">
                <span className="contact-detail-icon">⌖</span>
                <span>
                  <small>BASED IN</small>
                  <strong>{me.location}</strong>
                </span>
              </div>

              <div className="contact-note">
                <span className="contact-online-dot"></span>
                Open to opportunities & collaborations
              </div>
            </div>

            <form className="contact-form" onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const name = data.get("name");
              const email = data.get("email");
              const subject = data.get("subject");
              const message = data.get("message");
              const body = `Hi, I'm ${name}.\nEmail: ${email}\n\n${message}`;
              window.location.href = `mailto:${me.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            }}>
              <div className="contact-form-heading">
                <span>HAVE A PROJECT IN MIND?</span>
                <h3>Send me a message</h3>
              </div>

              <div className="contact-form-row">
                <label>
                  Your Name
                  <input name="name" type="text" placeholder="John Doe" required />
                </label>
                <label>
                  Your Email
                  <input name="email" type="email" placeholder="john@example.com" required />
                </label>
              </div>

              <label>
                Subject
                <input name="subject" type="text" placeholder="Let's work together..." required />
              </label>

              <label>
                Your Message
                <textarea name="message" rows="5" placeholder="Tell me a little about your idea..." required />
              </label>

              <button className="contact-submit" type="submit">
                Send Message <span>↗</span>
              </button>
              <p className="contact-form-footnote">Your message will be prepared in your default email application.</p>
            </form>
          </div>
        </Section>

      </main>

      <footer>© {new Date().getFullYear()} {me.name}</footer>
    </>
  );
}
