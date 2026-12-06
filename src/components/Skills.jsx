const groups = [
  { name: "FRONTEND", number: "01", skills: ["HTML", "CSS", "JavaScript", "React.js"] },
  { name: "BACKEND", number: "02", skills: ["Node.js", "Express.js", "REST APIs"] },
  { name: "DATABASE", number: "03", skills: ["MongoDB", "MySQL"] },
  { name: "LANGUAGES & TOOLS", number: "04", skills: ["Java", "Python", "Git", "GitHub", "DSA"] },
  { name: "DATA & AI", number: "05", skills: ["Pandas", "NumPy", "Matplotlib", "Streamlit"] },
];

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="section-index">03 / WHAT I WORK WITH</div>
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">MY TOOLKIT</p>
          <h2>Skills & <span>stack.</span></h2>
        </div>
        <p className="heading-aside">The tools I use to turn<br />ideas into working products.</p>
      </div>
      <div className="skills-grid">
        {groups.map(group => (
          <div className="skill-group" key={group.number}>
            <div className="skill-group-top"><span>{group.number}</span><span>{group.name}</span></div>
            <div className="skill-items">
              {group.skills.map(skill => <span key={skill}>{skill}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
