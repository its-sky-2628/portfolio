import profile from "../assets/profile.png";

const About = () => {
  return (
    <section
      id="about"
      style={{
        padding: "100px 8%",
        color: "#fff",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "42px",
          marginBottom: "60px",
        }}
      >
        About Me
      </h2>

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          gap: "50px",
          background: "#111827",
          border: "1px solid rgba(255,255,255,.08)",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 10px 30px rgba(0,0,0,.25)",
          flexWrap: "wrap",
        }}
      >
        {/* Left Image */}

        <div
          style={{
            flex: "0 0 280px",
          }}
        >
          <img
            src={profile}
            alt="Shreyansh Yadav"
            style={{
              width: "280px",
              height: "320px",
              objectFit: "cover",
              objectPosition: "center top",
              borderRadius: "18px",
              border: "2px solid rgba(255,255,255,.08)",
              boxShadow: "0 15px 35px rgba(0,0,0,.3)",
            }}
          />
        </div>

        {/* Right Content */}

        <div
          style={{
            flex: 1,
            minWidth: "300px",
          }}
        >
          <h3
            style={{
              fontSize: "30px",
              marginBottom: "20px",
            }}
          >
            Hi, I'm Shreyansh 👋
          </h3>

          <p
            style={{
              color: "#cbd5e1",
              lineHeight: "34px",
              fontSize: "18px",
            }}
          >
            I'm a <strong>B.Tech Computer Science (Data Science)</strong>
            student at <strong>GL Bajaj Institute of Technology &
            Management</strong> with a strong interest in Full Stack
            Development.

            <br />
            <br />

            I enjoy building modern web applications using React.js,
            Node.js, Express.js and MongoDB. Through projects like
            <strong> ExperienceHub</strong> and
            <strong> Student Performance Analyser</strong>, I've improved
            my development and problem-solving skills.

            <br />
            <br />

            Currently, I'm strengthening my knowledge of Data Structures &
            Algorithms while exploring Artificial Intelligence and Machine
            Learning to build impactful software solutions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;