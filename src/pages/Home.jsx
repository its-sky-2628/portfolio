import { useEffect, useRef, useState } from "react";
import { me, facts, projects, experience, skills, education, certs } from "../data";
import profile from "../assets/profile.jpg";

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

const SECTIONS = ["work", "experience", "skills", "education", "contact"];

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

        <Section id="work" title="Selected work" hint="Five things I have built and shipped.">
          <ul className="grid">
            {projects.map((p) => (
              <li key={p.title}><Tilt className="project card">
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

        <Section id="skills" title="Skills" hint="What I reach for first.">
          <dl className="skills">
            {skills.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
        </Section>

        <Section id="education" title="Education and certificates" hint="Where I studied and what I certified.">
          <ul className="rows">
            {education.map(([deg, school, when, note]) => (
              <li key={deg} className="entry">
                <div><h3>{deg}</h3><p className="muted">{school}</p></div>
                <p className="when">{when}</p>
                <p className="what">{note}</p>
              </li>
            ))}
          </ul>
          <ul className="certs">{certs.map((c) => <li key={c}>{c}</li>)}</ul>
        </Section>

        <Section id="contact" title="Contact" hint="Fastest way to reach me.">
          <p className="bio">Hiring for a full-stack or AI/ML role, or have a project in mind? Email is the fastest way to reach me.</p>
          <a className="mail" href={`mailto:${me.email}`}>{me.email}</a>
          <p className="muted">{me.location}</p>
        </Section>
      </main>

      <footer>© {new Date().getFullYear()} {me.name}</footer>
    </>
  );
}
