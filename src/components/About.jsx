import profile from "../assets/profile.png";

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-index">01 / ABOUT ME</div>
      <div className="about-layout">
        <div className="about-heading">
          <p className="eyebrow">A LITTLE INTRODUCTION</p>
          <h2>Not just code.<br /><span>A way to create.</span></h2>
          <img className="about-photo" src={profile} alt="Shreyansh Yadav" />
        </div>
        <div className="about-content">
          <p className="about-lead">
            I'm Shreyansh — a developer who likes making ideas useful, intuitive
            and real.
          </p>
          <p>
            I'm pursuing B.Tech in Computer Science (Data Science) at GL Bajaj
            Institute of Technology & Management. My interests lie in Full Stack
            Development, problem solving and building applications that solve
            practical problems.
          </p>
          <p>
            I work with React.js, Node.js, Express.js and MongoDB, and enjoy
            exploring Python, Artificial Intelligence and Machine Learning.
            Projects like ExperienceHub and Student Performance Analyser have
            helped me turn concepts into working products.
          </p>
          <div className="about-facts">
            <div><strong>01</strong><span>Build with purpose</span></div>
            <div><strong>02</strong><span>Learn continuously</span></div>
            <div><strong>03</strong><span>Think through problems</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
