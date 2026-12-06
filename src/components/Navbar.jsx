import { useState } from "react";
import resume from "../assets/resume.pdf";

const links = [
  ["About", "#about"], ["Work", "#projects"], ["Skills", "#skills"],
  ["Education", "#education"], ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav-shell">
        <a className="brand" href="#home">SHREYANS<span>.</span></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          <span /><span />
        </button>
        <div className={`nav-links ${open ? "is-open" : ""}`}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
        <a className="nav-resume" href={resume} download>Download CV ↗</a>
      </nav>
    </header>
  );
}
