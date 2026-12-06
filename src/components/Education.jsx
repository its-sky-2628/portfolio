const education = [
  {
    degree: "B.Tech — Computer Science (Data Science)",
    institute: "GL Bajaj Institute of Technology & Management",
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    duration: "2024 — PRESENT", score: "CURRENT STUDENT",
  },
  {
    degree: "Intermediate · Class XII",
    institute: "P.N National Public School",
    university: "CBSE Board",
    duration: "2023 — 2024", score: "90%",
  },
  {
    degree: "Secondary School · Class X",
    institute: "P.N National Public School",
    university: "CBSE Board",
    duration: "2021 — 2022", score: "88%",
  },
];

export default function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="section-index">04 / THE FOUNDATION</div>
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">WHERE IT STARTED</p>
          <h2>Learning <span>journey.</span></h2>
        </div>
        <p className="heading-aside">Every step adds a new layer<br />to the way I think and build.</p>
      </div>
      <div className="education-list">
        {education.map((item, index) => (
          <article className="education-item" key={item.degree}>
            <span className="education-count">0{index + 1}</span>
            <div className="education-details">
              <span className="education-date">{item.duration}</span>
              <h3>{item.degree}</h3>
              <p>{item.institute}</p>
              <small>{item.university}</small>
            </div>
            <span className="education-score">{item.score}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
