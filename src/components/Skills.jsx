import React from "react";

const skillCategories = [
  {
    title: "Frontend",
    
    skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend",
    
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
  
    skills: ["MongoDB", "Mongoose"],
  },
  {
    title: "Programming",
    
    skills: ["Java", "Python", "C++", "DSA"],
  },
  {
    title: "Tools & Platforms",
    
    skills: ["Git", "GitHub", "VS Code", "Postman", "Render"],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      style={{
        padding: "100px 8%",
        color: "#fff",
        position: "relative",
      }}
    >
      {/* Background Ambient Lights */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "5%",
          width: "300px",
          height: "300px",
          background: "rgba(139, 92, 246, 0.12)",
          filter: "blur(120px)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <h2
          style={{
            fontSize: "42px",
            fontWeight: "800",
            marginBottom: "15px",
            background: "linear-gradient(90deg, #ffffff, #a5b4fc)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "-0.5px",
          }}
        >
          Technical Skills
        </h2>

        <p
          style={{
            color: "#94a3b8",
            maxWidth: "650px",
            margin: "0 auto",
            fontSize: "16px",
            lineHeight: "28px",
          }}
        >
          Technologies and tools I use to build modern, scalable, and responsive
          web applications.
        </p>
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "28px",
        }}
      >
        {skillCategories.map((category) => (
          <div
            key={category.title}
            style={{
              background: "rgba(15, 23, 42, 0.65)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "22px",
              padding: "28px",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)",
              transition: "all 0.35s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.6)";
              e.currentTarget.style.boxShadow =
                "0 20px 40px rgba(139, 92, 246, 0.18)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.borderColor =
                "rgba(255, 255, 255, 0.08)";
              e.currentTarget.style.boxShadow =
                "0 10px 30px rgba(0, 0, 0, 0.25)";
            }}
          >
            {/* Category Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "22px",
                paddingBottom: "14px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
              }}
            >
              <span style={{ fontSize: "22px" }}>{category.icon}</span>
              <h3
                style={{
                  color: "#a7f3d0",
                  fontSize: "20px",
                  fontWeight: "700",
                  margin: 0,
                }}
              >
                {category.title}
              </h3>
            </div>

            {/* Skill Chips */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    padding: "9px 18px",
                    background: "rgba(30, 41, 59, 0.7)",
                    borderRadius: "12px",
                    fontSize: "14px",
                    fontWeight: "500",
                    color: "#e2e8f0",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    transition: "all 0.25s ease",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(139, 92, 246, 0.2)";
                    e.currentTarget.style.borderColor = "#8b5cf6";
                    e.currentTarget.style.color = "#ffffff";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(30, 41, 59, 0.7)";
                    e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
                    e.currentTarget.style.color = "#e2e8f0";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;