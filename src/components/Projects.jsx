import React from "react";

// Improved Data Structure with Category, Featured Status, Tech Array, Features, and Placeholders for Images
const projects = [
  {
    title: "ExperienceHub",
    category: "Full Stack",
    featured: true,
    // Add your image path here
    description:
      "A modern platform where students share interview experiences, placement journeys and career insights with authentication and responsive UI.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    features: [
      "Authentication",
      "Responsive Design",
      "REST APIs",
      "Career Posts",
    ],
    live: "https://experiencehub-ptcf.onrender.com",
    github: "https://github.com/its-sky-2628/-ExperienceHub",
  },
  {
    title: "Student Performance Analyser",
    category: "Python",
    featured: false,
     // Add your image path here
    description:
      "Python application that analyses student mistakes, identifies weak topics and visualises academic performance.",
    tech: ["Python", "Streamlit", "Pandas", "Matplotlib"],
    features: [
      "Charts",
      "CSV Upload",
      "Performance Report",
      "Topic Analysis",
    ],
    live: "",
    github:
      "https://github.com/its-sky-2628/Shreyansh/blob/main/Student_Performance_Analyser.py",
  },
  {
    title: "Expense Tracker",
    category: "Python",
    featured: false,
  // Add your image path here
    description:
      "Finance application for managing income, expenses and analysing spending behaviour.",
    tech: ["Python", "NumPy"],
    features: ["Income Tracking", "Expense Tracking", "Reports", "Analytics"],
    live: "",
    github: "https://github.com/its-sky-2628/Expense-Tracker",
  },
  {
    title: "Log File Analysis Tool",
    category: "Python",
    featured: false,
  
    description:
      "Analyses large log files, extracts useful insights and helps monitor system activities efficiently.",
    tech: ["Python", "File Handling"],
    features: [
      "Large File Processing",
      "Pattern Detection",
      "Error Logs",
      "Reports",
    ],
    live: "",
    github: "https://github.com/its-sky-2628/Log-File-Analysis",
  },
  {
    title: "Portfolio Website",
    category: "Frontend",
    featured: false,
     // Add your image path here
    description:
      "Responsive personal portfolio built with React showcasing projects, technical skills and achievements.",
    tech: ["React", "CSS"],
    features: ["Responsive", "Animations", "Dark Theme", "Fast Loading"],
    live: "https://shreyansh-nmoy.onrender.com/",
    github: "https://github.com/its-sky-2628/portfolio",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      style={{
        padding: "100px 10%",
        color: "white",
      }}
    >
      {/* ===== UNIQUE HEADING SECTION ===== */}
      <div style={{ textAlign: "center", marginBottom: "50px" }}>


        <h2
          style={{
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: "800",
            letterSpacing: "-1px",
            background: "linear-gradient(135deg, #ffffff 30%, #c7d2fe 70%, #8b5cf6 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            margin: "0 0 16px 0",
          }}
        >
          Featured Work & Projects
        </h2>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "16px",
            maxWidth: "650px",
            marginInline: "auto",
            lineHeight: "28px",
          }}
        >
          A collection of projects that reflect my learning journey and interest
          in building practical software solutions.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "30px",
        }}
      >
        {projects.map((project, index) => (
          <div
            key={index}
            style={{
              background: "linear-gradient(180deg, #111827, #0f172a)",
              border: "1px solid rgba(255, 255, 255, .08)",
              borderRadius: "22px",
              padding: "28px",
              transition: ".35s",
              boxShadow: "0 10px 30px rgba(0, 0, 0, .25)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.border = "1px solid #8b5cf6";
              e.currentTarget.style.boxShadow =
                "0 20px 50px rgba(139, 92, 246, .25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.border =
                "1px solid rgba(255, 255, 255, .08)";
              e.currentTarget.style.boxShadow =
                "0 10px 30px rgba(0, 0, 0, .25)";
            }}
          >
            <div>
              {/* Featured Badge */}
              {project.featured && (
                <div
                  style={{
                    display: "inline-block",
                    padding: "6px 12px",
                    background: "#8b5cf6",
                    color: "white",
                    borderRadius: "30px",
                    fontSize: "13px",
                    marginBottom: "18px",
                    fontWeight: "600",
                  }}
                >
                  🚀 Featured Project
                </div>
              )}

              {/* Project Image */}
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: "100%",
                    height: "210px",
                    objectFit: "cover",
                    borderRadius: "16px",
                    marginBottom: "22px",
                  }}
                />
              )}

              {/* Category */}
              <p
                style={{
                  color: "#8b5cf6",
                  fontWeight: "600",
                  marginBottom: "8px",
                }}
              >
                {project.category}
              </p>

              {/* Title */}
              <h3
                style={{
                  marginBottom: "15px",
                  fontSize: "24px",
                }}
              >
                {project.title}
              </h3>

              {/* Description */}
              <p
                style={{
                  color: "#94a3b8",
                  lineHeight: "28px",
                }}
              >
                {project.description}
              </p>

              {/* Tech Stack Chips */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                  marginTop: "20px",
                }}
              >
                {project.tech.map((item) => (
                  <span
                    key={item}
                    style={{
                      padding: "8px 12px",
                      background: "#1e293b",
                      borderRadius: "30px",
                      fontSize: "13px",
                      color: "#e2e8f0",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Features List */}
              <ul
                style={{
                  marginTop: "25px",
                  paddingLeft: "18px",
                  color: "#cbd5e1",
                  lineHeight: "30px",
                }}
              >
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div
              style={{
                display: "flex",
                gap: "15px",
                marginTop: "30px",
              }}
            >
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <button
                    style={{
                      padding: "12px 22px",
                      background: "#8b5cf6",
                      color: "white",
                      border: "none",
                      borderRadius: "10px",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    Live Demo
                  </button>
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <button
                    style={{
                      padding: "12px 22px",
                      background: "transparent",
                      color: "white",
                      border: "1px solid #475569",
                      borderRadius: "10px",
                      cursor: "pointer",
                    }}
                  >
                    GitHub
                  </button>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;