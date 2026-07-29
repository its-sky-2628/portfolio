const education = [
  {
    degree: "B.Tech - Computer Science (Data Science)",
    institute: "GL Bajaj Institute of Technology & Management",
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    duration: "2024 - Present",
    score: "Current Student",
  },
  {
    degree: "Intermediate (Class XII)",
    institute: "P.N National Public School",
    university: "CBSE Board",
    duration: "2023 - 2024",
    score: "90%",
  },
  {
    degree: "Secondary School (Class X)",
    institute: "P.N National Public School",
    university: "CBSE Board",
    duration: "2021 - 2022",
    score: "88%",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      style={{
        padding: "100px 8%",
        color: "#fff",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "42px",
          marginBottom: "15px",
        }}
      >
        Education
      </h2>

      <p
        style={{
          textAlign: "center",
          color: "#94a3b8",
          maxWidth: "650px",
          margin: "0 auto 60px",
          lineHeight: "28px",
        }}
      >
        My academic journey has helped me build a strong foundation in
        computer science, problem solving and software development.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
          gap: "30px",
        }}
      >
        {education.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#111827",
              border: "1px solid rgba(255,255,255,.08)",
              borderRadius: "18px",
              padding: "28px",
              transition: ".3s",
              boxShadow: "0 10px 30px rgba(0,0,0,.2)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.borderColor = "#8b5cf6";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.borderColor =
                "rgba(255,255,255,.08)";
            }}
          >
            <div
              style={{
                display: "inline-block",
                background: "#8b5cf6",
                color: "#fff",
                padding: "6px 14px",
                borderRadius: "30px",
                fontSize: "13px",
                marginBottom: "18px",
                fontWeight: "600",
              }}
            >
              {item.duration}
            </div>

            <h3
              style={{
                fontSize: "22px",
                marginBottom: "15px",
              }}
            >
              {item.degree}
            </h3>

            <p
              style={{
                color: "#cbd5e1",
                marginBottom: "10px",
              }}
            >
              <strong>Institute:</strong> {item.institute}
            </p>

            <p
              style={{
                color: "#94a3b8",
                marginBottom: "18px",
              }}
            >
              {item.university}
            </p>

            <div
              style={{
                display: "inline-block",
                padding: "8px 16px",
                background: "#1e293b",
                borderRadius: "10px",
                color: "#8b5cf6",
                fontWeight: "600",
              }}
            >
              {item.score}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;