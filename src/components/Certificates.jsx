const certificates = [
  ["01", "Oracle Foundations Associate", "ORACLE", "Cloud and technology fundamentals."],
  ["02", "AI Engineer Certification", "AI / ML", "Artificial Intelligence, Machine Learning and AI workflows."],
  ["03", "Data Science Certification", "DATA SCIENCE", "Data analysis, statistics and visualisation."],
  ["04", "Python Bootcamp", "PYTHON", "Python programming, OOP, NumPy and Pandas."],
  ["05", "Frontend Web Development", "WEB DEVELOPMENT", "HTML, CSS, JavaScript and frontend fundamentals."],
];

export default function Certificates() {
  return (
    <section className="section certificates-section" id="certificates">
      <div className="section-index">05 / CONTINUOUS LEARNING</div>
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">MILESTONES</p>
          <h2>Proof of <span>curiosity.</span></h2>
        </div>
        <p className="heading-aside">A few milestones from my<br />ongoing learning journey.</p>
      </div>
      <div className="certificate-list">
        {certificates.map(([number, title, issuer, description]) => (
          <article className="certificate-item" key={number}>
            <span>{number}</span>
            <div><small>{issuer}</small><h3>{title}</h3><p>{description}</p></div>
            <span className="certificate-mark">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}
