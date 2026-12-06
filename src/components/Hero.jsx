import profile from "../assets/profile.png";
import resume from "../assets/resume.pdf";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-topline">
        <span>PORTFOLIO — 2026</span>
        <span>BASED IN INDIA · OPEN TO OPPORTUNITIES</span>
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> HELLO, I'M SHREYANSH YADAV</p>
          <h1>Building<br />digital <span>things.</span></h1>
          <div className="hero-intro">
            <span className="intro-line" />
            <div>
              <h2>Full Stack Developer <span> / </span> Problem Solver</h2>
              <p>
                Computer Science student focused on creating useful, thoughtful
                and scalable digital experiences. I enjoy turning complex ideas
                into clean, functional products.
              </p>
            </div>
          </div>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">Explore my work <span>↗</span></a>
            <a className="button-ghost" href={resume} download>Download résumé ↓</a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/its-sky-2628" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
            <a href="https://www.linkedin.com/in/shreyansh-yadav-2b7856351/" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
            <a href="mailto:shreyanshyadav9672@gmail.com">Email ↗</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-frame">
            <div className="portrait-label"><span>01 / THE DEVELOPER</span><span>✳</span></div>
            <img src={profile} alt="Shreyansh Yadav" />
            <div className="portrait-caption">
              <span>CURIOUS BY NATURE.</span>
              <strong>Driven by code.</strong>
            </div>
          </div>
          <div className="hero-sticker">AVAILABLE<br />FOR WORK <span>↗</span></div>
          <div className="hero-side-note">DESIGN · DEVELOP · REPEAT</div>
        </div>
      </div>

      <div className="hero-bottom">
        <span>SCROLL TO DISCOVER</span>
        <span>01 — 06</span>
      </div>
    </section>
  );
}
