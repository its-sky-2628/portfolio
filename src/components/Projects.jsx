const projects = [
  {
    number: "01", title: "ExperienceHub", category: "FULL STACK DEVELOPMENT",
    description: "A platform where students share interview experiences, placement journeys and career insights, supported by authentication and a responsive interface.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    features: ["Authentication", "REST APIs", "Career posts"],
    live: "https://experiencehub-ptcf.onrender.com",
    github: "https://github.com/its-sky-2628/-ExperienceHub",
    featured: true,
  },
  {
    number: "02", title: "Student Performance Analyser", category: "PYTHON · DATA ANALYSIS",
    description: "A Python application that analyses student mistakes, identifies weak topics and visualises academic performance.",
    tech: ["Python", "Streamlit", "Pandas", "Matplotlib"],
    features: ["Charts", "CSV upload", "Topic analysis"],
    github: "https://github.com/its-sky-2628/Shreyansh/blob/main/Student_Performance_Analyser.py",
  },
  {
    number: "03", title: "Expense Tracker", category: "PYTHON · FINANCE",
    description: "A finance application for managing income, expenses and analysing spending behaviour.",
    tech: ["Python", "NumPy"],
    features: ["Income tracking", "Expense tracking", "Reports"],
    github: "https://github.com/its-sky-2628/Expense-Tracker",
  },
  {
    number: "04", title: "Log File Analysis Tool", category: "PYTHON · UTILITIES",
    description: "Analyses large log files, extracts useful insights and helps monitor system activities efficiently.",
    tech: ["Python", "File Handling"],
    features: ["Large file processing", "Pattern detection", "Error logs"],
    github: "https://github.com/its-sky-2628/Log-File-Analysis",
  },
  {
    number: "05", title: "Portfolio Website", category: "FRONTEND DEVELOPMENT",
    description: "A responsive personal portfolio built with React to showcase projects, technical skills and achievements.",
    tech: ["React", "CSS"],
    features: ["Responsive", "Animations", "Dark theme"],
    live: "https://shreyansh-nmoy.onrender.com/",
    github: "https://github.com/its-sky-2628/portfolio",
  },
];

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-index">02 / SELECTED WORK</div>
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">THINGS I'VE MADE</p>
          <h2>Selected <span>projects.</span></h2>
        </div>
        <p className="heading-aside">A collection of experiments, ideas<br />and practical solutions.</p>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <article className={`project-card ${project.featured ? "project-featured" : ""}`} key={project.number}>
            <div className="project-number">{project.number}</div>
            <div className="project-main">
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map(item => <span key={item}>{item}</span>)}
              </div>
              <div className="project-features">
                {project.features.map(item => <span key={item}>↗ {item}</span>)}
              </div>
            </div>
            <div className="project-links">
              {project.live && <a href={project.live} target="_blank" rel="noreferrer">LIVE DEMO ↗</a>}
              <a href={project.github} target="_blank" rel="noreferrer">SOURCE CODE ↗</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
