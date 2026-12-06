import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion, useInView } from "framer-motion";
import { Mail, ArrowUpRight, Play, RotateCcw, Download } from "lucide-react";

const Github = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);
const Linkedin = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
import "../index.css";

const GITHUB = "https://github.com/its-sky-2628";
const LINKEDIN = "https://www.linkedin.com/in/shreyansh-yadav-2b7856351/";
const EMAIL = "shreyanshyadav9672@gmail.com";

const about = [
  ["name", "Shreyansh Yadav"],
  ["studying", "B.Tech Computer Science (Data Science)"],
  ["college", "GL Bajaj Institute of Technology & Management"],
  ["started", "2024"],
  ["location", "Greater Noida, India"],
  ["likes", '["building web apps", "data analysis", "solving problems"]'],
  ["looking_for", "an internship where I can ship real features"],
];
const toolbox = [
  ["Programming", "Python, JavaScript, C, C++"],
  ["Frontend", "HTML, CSS, React, Responsive UI"],
  ["Data & Backend", "SQL, MongoDB, Pandas, Data Analysis"],
  ["Tools", "Git, GitHub, VS Code, Linux"],
];
const projects = [
  { name: "ExperienceHub", type: "Full stack", stack: "React, Node.js, MongoDB", desc: "A platform that brings experiences and opportunities together through a clean, user-focused web app.", github: "https://github.com/its-sky-2628/-ExperienceHub", live: "https://experiencehub-ptcf.onrender.com" },
  { name: "Student Performance Analyser", type: "Data science", stack: "Python, Pandas", desc: "Analyses student performance data and surfaces academic patterns.", github: "https://github.com/its-sky-2628/Shreyansh/blob/main/Student_Performance_Analyser.py" },
  { name: "Expense Tracker", type: "Web app", stack: "JavaScript", desc: "Tracks spending so personal finances are easier to understand.", github: "https://github.com/its-sky-2628/Expense-Tracker" },
  { name: "Log File Analysis Tool", type: "Python utility", stack: "Python", desc: "Reads log files and makes the useful information easier to inspect.", github: "https://github.com/its-sky-2628/Log-File-Analysis" },
];
const education = [
  ["B.Tech", "Computer Science (Data Science), GL Bajaj Institute of Technology & Management", "2024 to now", "ongoing"],
  ["Class XII", "Senior Secondary", "", "90%"],
  ["Class X", "Secondary", "", "88%"],
];
const certs = ["Oracle Certification", "AI Engineer", "Data Science", "Python Bootcamp", "Frontend Web Development"];

const KW = /^(import|from|def|return|True|False|None)$/;
const hl = (code) =>
  code.split(/("[^"]*"|#.*|\b(?:import|from|def|return|True|False|None)\b)/g).map((t, i) =>
    /^"/.test(t) ? <b key={i} className="s">{t}</b> :
    /^#/.test(t) ? <b key={i} className="c">{t}</b> :
    KW.test(t) ? <b key={i} className="k">{t}</b> : t
  );

/* A notebook cell: runs itself when it scrolls into view, can be re-run with the play button */
function Cell({ n, code, signal, children }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const [state, setState] = useState("idle");
  const run = () => { setState("running"); setTimeout(() => setState("done"), 650); };
  useEffect(() => { if (seen) run(); }, [seen]);
  useEffect(() => { if (signal) { const t = setTimeout(run, n * 180); return () => clearTimeout(t); } }, [signal]);
  return (
    <section className="cell" ref={ref}>
      <div className="gutter">
        <button className="run" onClick={run} aria-label={`Run cell ${n}`}><Play size={13} /></button>
        <span className="in">In [{state === "running" ? "*" : n}]:</span>
      </div>
      <div className="cellbody">
        <pre className="code">{hl(code)}</pre>
        {state === "running" && <div className="busy" />}
        {state === "done" && (
          <motion.div className="out" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <span className="outp">Out [{n}]:</span>
            <div className="outbody">{children}</div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

const Table = ({ head, rows }) => (
  <div className="tscroll"><table className="tbl">
    <thead><tr><th />{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}><th>{i}</th>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
  </table></div>
);

/* Hero 3D: a scatter of points that k-means into three clusters */
const N = 480;
function Cloud({ clustered }) {
  const ref = useRef();
  const d = useMemo(() => {
    const centers = [[-1.7, 0.5, 0], [1.6, 0.9, -0.6], [0, -1.6, 0.7]];
    const pal = [[0.14, 0.35, 0.78], [0.94, 0.5, 0.12], [0.11, 0.6, 0.36]];
    const start = new Float32Array(N * 3), target = new Float32Array(N * 3), cur = new Float32Array(N * 3);
    const col = new Float32Array(N * 3).fill(0.6), tcol = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const c = i % 3;
      for (let k = 0; k < 3; k++) {
        start[i * 3 + k] = cur[i * 3 + k] = (Math.random() - 0.5) * 5.2;
        target[i * 3 + k] = centers[c][k] + (Math.random() - 0.5) * 1.2;
        tcol[i * 3 + k] = pal[c][k];
      }
    }
    return { start, target, cur, col, tcol };
  }, []);
  useFrame((s, dt) => {
    const a = Math.min(1, dt * 2), g = ref.current.geometry;
    for (let i = 0; i < N * 3; i++) {
      d.cur[i] += ((clustered ? d.target[i] : d.start[i]) - d.cur[i]) * a;
      d.col[i] += ((clustered ? d.tcol[i] : 0.6) - d.col[i]) * a;
    }
    g.attributes.position.needsUpdate = true;
    g.attributes.color.needsUpdate = true;
    ref.current.rotation.y += dt * 0.12;
    ref.current.rotation.x += (s.pointer.y * 0.4 - ref.current.rotation.x) * 0.04;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[d.cur, 3]} />
        <bufferAttribute attach="attributes-color" args={[d.col, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.085} vertexColors sizeAttenuation transparent opacity={0.95} />
    </points>
  );
}

export default function Home() {
  const [clustered, setClustered] = useState(false);
  const [signal, setSignal] = useState(0);
  const [open, setOpen] = useState(0);
  useEffect(() => { const t = setTimeout(() => setClustered(true), 1400); return () => clearTimeout(t); }, []);

  return (
    <div className="nb">
      <header className="bar">
        <span className="file">shreyansh_yadav.ipynb</span>
        <nav><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#education">Education</a><a href="#contact">Contact</a></nav>
        <span className="kernel"><i /> Kernel: open to internships</span>
        <button className="runall" onClick={() => setSignal((s) => s + 1)}><Play size={13} /> Run all</button>
      </header>

      <main className="wrap">
        <section className="hero">
          <div className="hero-copy">
            <h1>Shreyansh Yadav</h1>
            <p className="lead">Computer Science student who builds web apps and looks for patterns in data.</p>
            <p className="sub">Currently studying Data Science at GL Bajaj, Greater Noida, and looking for a full stack internship.</p>
            <div className="actions">
              <a className="btn solid" href="#projects">See projects <ArrowUpRight size={16} /></a>
              <a className="btn" href="/resume.pdf" target="_blank" rel="noreferrer">Resume <Download size={15} /></a>
            </div>
          </div>
          <div className="hero-3d">
            <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }} dpr={[1, 1.5]}><Cloud clustered={clustered} /></Canvas>
            <button className="kmeans" onClick={() => setClustered((c) => !c)}>
              {clustered ? <><RotateCcw size={13} /> Scatter again</> : <><Play size={13} /> kmeans(k=3)</>}
            </button>
          </div>
        </section>

        <div id="about" />
        <Cell n={1} signal={signal} code={'# who is behind this notebook\nshreyansh.about()'}>
          <pre className="dict">{"{\n"}{about.map(([k, v]) => (
            <span key={k}>{"  "}<b className="s">"{k}"</b>: {v.startsWith("[") ? v : <b className="s">"{v}"</b>},{"\n"}</span>
          ))}{"}"}</pre>
        </Cell>

        <div id="skills" />
        <Cell n={2} signal={signal} code={'# what I work with\nskills = pd.DataFrame(toolbox)\nskills'}>
          <Table head={["area", "tools"]} rows={toolbox} />
        </Cell>

        <div id="projects" />
        <Cell n={3} signal={signal} code={'# things I have built (click a row to read more)\nprojects.head()'}>
          <div className="tscroll"><table className="tbl proj">
            <thead><tr><th /><th>name</th><th>type</th><th>stack</th><th>links</th></tr></thead>
            <tbody>
              {projects.map((p, i) => (
                <React.Fragment key={p.name}>
                  <tr className={open === i ? "on" : ""} onClick={() => setOpen(open === i ? -1 : i)}>
                    <th>{i}</th><td className="strong">{p.name}</td><td>{p.type}</td><td>{p.stack}</td>
                    <td className="links" onClick={(e) => e.stopPropagation()}>
                      <a href={p.github} target="_blank" rel="noreferrer">source</a>
                      {p.live && <a href={p.live} target="_blank" rel="noreferrer">live</a>}
                    </td>
                  </tr>
                  {open === i && <tr className="desc"><td /><td colSpan={4}><motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>{p.desc}</motion.p></td></tr>}
                </React.Fragment>
              ))}
            </tbody>
          </table></div>
        </Cell>

        <div id="education" />
        <Cell n={4} signal={signal} code={'education\ncerts'}>
          <Table head={["level", "details", "period", "score"]} rows={education} />
          <div className="certs">{certs.map((c) => <span key={c}>{c}</span>)}</div>
        </Cell>

        <div id="contact" />
        <Cell n={5} signal={signal} code={'shreyansh.send_message()  # replies within a day or two'}>
          <p className="ready">Ready when you are.</p>
          <div className="actions">
            <a className="btn solid" href={`mailto:${EMAIL}`}><Mail size={15} /> {EMAIL}</a>
            <a className="btn" href={GITHUB} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
            <a className="btn" href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
          </div>
        </Cell>
      </main>
      <footer className="foot">Kernel idle. Built by Shreyansh Yadav, 2026.</footer>
    </div>
  );
}
