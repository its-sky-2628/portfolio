import React, { useState } from "react";
import "./SkillsShowcase.css";

const categories = ["All", "Frontend", "Backend", "Database", "AI / ML", "Tools", "Core"];

const skills = [
  { name: "React", icon: "⚛", category: "Frontend", desc: "Building interactive and reusable interfaces.", projects: "Portfolio, CineBook" },
  { name: "TypeScript", icon: "TS", category: "Frontend", desc: "Writing scalable and type-safe applications.", projects: "Web applications" },
  { name: "JavaScript", icon: "JS", category: "Frontend", desc: "Creating dynamic web experiences.", projects: "Portfolio, Web projects" },
  { name: "Tailwind CSS", icon: "〰", category: "Frontend", desc: "Crafting responsive and modern interfaces.", projects: "Portfolio" },
  { name: "HTML & CSS", icon: "5", category: "Frontend", desc: "Building accessible and responsive layouts.", projects: "Web projects" },
  { name: "Node.js", icon: "⬡", category: "Backend", desc: "Developing server-side applications.", projects: "Backend APIs" },
  { name: "Express.js", icon: "EX", category: "Backend", desc: "Creating RESTful backend services.", projects: "API projects" },
  { name: "PHP", icon: "PHP", category: "Backend", desc: "Developing dynamic web applications.", projects: "Web projects" },
  { name: "Laravel", icon: "L", category: "Backend", desc: "Building structured backend applications.", projects: "Web projects" },
  { name: "Flask", icon: "F", category: "Backend", desc: "Creating lightweight Python applications.", projects: "AI projects" },
  { name: "MongoDB", icon: "◉", category: "Database", desc: "Working with flexible NoSQL databases.", projects: "CineBook, AI Assistant" },
  { name: "PostgreSQL", icon: "PG", category: "Database", desc: "Managing relational application data.", projects: "Database projects" },
  { name: "SQLite", icon: "SQL", category: "Database", desc: "Using lightweight relational storage.", projects: "Application projects" },
  { name: "TensorFlow", icon: "TF", category: "AI / ML", desc: "Exploring machine learning workflows.", projects: "ML projects" },
  { name: "OpenCV", icon: "CV", category: "AI / ML", desc: "Working with computer vision.", projects: "Vision projects" },
  { name: "Scikit-learn", icon: "SK", category: "AI / ML", desc: "Building machine learning models.", projects: "Data science projects" },
  { name: "Pandas", icon: "PD", category: "AI / ML", desc: "Analyzing and processing datasets.", projects: "Data science projects" },
  { name: "NumPy", icon: "NP", category: "AI / ML", desc: "Numerical computing with Python.", projects: "Data science projects" },
  { name: "Gemini & Groq APIs", icon: "✦", category: "AI / ML", desc: "Integrating AI capabilities into applications.", projects: "AI Assistant" },
  { name: "Git & GitHub", icon: "⌘", category: "Tools", desc: "Version control and collaborative development.", projects: "All projects" },
  { name: "Docker", icon: "◈", category: "Tools", desc: "Working with containerized environments.", projects: "Development workflows" },
  { name: "Postman", icon: "↗", category: "Tools", desc: "Testing and exploring APIs.", projects: "Backend APIs" },
  { name: "Java", icon: "Ja", category: "Core", desc: "Object-oriented programming and problem solving.", projects: "DSA practice" },
  { name: "Python", icon: "Py", category: "Core", desc: "Programming, automation and data science.", projects: "ML projects" },
  { name: "SQL & DSA", icon: "DS", category: "Core", desc: "Problem solving and database fundamentals.", projects: "Practice projects" },
];

const colors = ["cyan", "purple", "blue", "gold"];

export default function SkillsShowcase() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState("React");

  const visible = skills.filter(
    (skill) => active === "All" || skill.category === active
  );

  const current = skills.find((skill) => skill.name === selected) || skills[0];

  return (
    <section className="skill-universe" id="skills">
      <div className="skill-glow glow-one" />
      <div className="skill-glow glow-two" />

      <div className="skill-heading">
        <span className="skill-eyebrow">✦ MY TECH UNIVERSE</span>
        <h2>Turning Ideas Into <span>Reality.</span></h2>
        <p>Technologies I explore, build with, and use to bring ideas to life.</p>
      </div>

      <div className="skill-layout">
        <div className="skill-visual">
          <div className="hex-orbit orbit-one" />
          <div className="hex-orbit orbit-two" />
          <div className="hex-core">
            <span>⌘</span>
            <small>BUILD • CREATE • INNOVATE</small>
          </div>

          {[
            ["⚛", "hex-one"],
            ["JS", "hex-two"],
            ["Py", "hex-three"],
            ["⬡", "hex-four"],
            ["TS", "hex-five"],
            ["✦", "hex-six"],
          ].map(([icon, cls]) => (
            <div className={`floating-hex ${cls}`} key={cls}>
              {icon}
            </div>
          ))}
        </div>

        <div className="skill-info">
          <span className="skill-mini-label">MY TOOLBOX</span>
          <h3>My Technical <span>Arsenal</span></h3>
          <p>
            A collection of technologies and tools I use to create
            meaningful digital experiences.
          </p>

          <div className="skill-stats">
            <div><strong>24+</strong><span>Technologies</span></div>
            <div><strong>06</strong><span>Categories</span></div>
            <div><strong>∞</strong><span>Curiosity</span></div>
          </div>

          <div className="selected-skill">
            <div className="selected-icon">{current.icon}</div>
            <div>
              <small>SELECTED TECHNOLOGY</small>
              <h4>{current.name}</h4>
              <p>{current.desc}</p>
              <span className="related-projects">↳ {current.projects}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="toolbox">
        <div className="toolbox-heading">
          <div>
            <span className="skill-mini-label">EXPLORE MY STACK</span>
            <h3>The <span>Tech Toolbox</span></h3>
          </div>
          <span className="tool-count">{visible.length} SKILLS</span>
        </div>

        <div className="skill-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={active === category ? "active" : ""}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="skill-grid">
          {visible.map((skill, index) => (
            <button
              key={skill.name}
              className={`skill-card ${selected === skill.name ? "chosen" : ""}`}
              onClick={() => setSelected(skill.name)}
              style={{ "--delay": `${index * 35}ms` }}
            >
              <span className={`skill-card-icon ${colors[index % colors.length]}`}>
                {skill.icon}
              </span>
              <strong>{skill.name}</strong>
              <small>{skill.category}</small>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
