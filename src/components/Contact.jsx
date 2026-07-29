import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      style={{
        padding: "100px 8%",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "42px",
          marginBottom: "15px",
        }}
      >
        Let's Connect
      </h2>

      <p
        style={{
          color: "#94a3b8",
          maxWidth: "650px",
          margin: "0 auto 50px",
          lineHeight: "28px",
        }}
      >
        I'm always open to internship opportunities, collaborations and
        interesting software development projects. Feel free to reach out.
      </p>

      <div
        style={{
          maxWidth: "650px",
          margin: "0 auto",
          background: "#111827",
          border: "1px solid rgba(255,255,255,.08)",
          borderRadius: "20px",
          padding: "40px",
          transition: ".3s",
          boxShadow: "0 10px 30px rgba(0,0,0,.25)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            textAlign: "left",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
            }}
          >
            <FaEnvelope color="#8b5cf6" size={22} />
            <span style={{ color: "#cbd5e1" }}>
              shreyanshyadav9672@gmail.com
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
            }}
          >
            <FaPhoneAlt color="#8b5cf6" size={20} />
            <span style={{ color: "#cbd5e1" }}>
              +91 9672925810
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
            }}
          >
            <FaMapMarkerAlt color="#8b5cf6" size={21} />
            <span style={{ color: "#cbd5e1" }}>
              Greater Noida, Uttar Pradesh, India
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "18px",
            marginTop: "40px",
          }}
        >
          <a
            href="https://github.com/its-sky-2628"
            target="_blank"
            rel="noreferrer"
          >
            <button
              style={{
                padding: "12px 24px",
                border: "none",
                borderRadius: "10px",
                background: "#8b5cf6",
                color: "#fff",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              <FaGithub
                style={{
                  marginRight: "8px",
                  verticalAlign: "middle",
                }}
              />
              GitHub
            </button>
          </a>

          <a
            href="https://www.linkedin.com/in/shreyansh-yadav-2b7856351/"
            target="_blank"
            rel="noreferrer"
          >
            <button
              style={{
                padding: "12px 24px",
                borderRadius: "10px",
                border: "1px solid #475569",
                background: "transparent",
                color: "#fff",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              <FaLinkedin
                style={{
                  marginRight: "8px",
                  verticalAlign: "middle",
                }}
              />
              LinkedIn
            </button>
          </a>
        </div>

        <p
          style={{
            marginTop: "35px",
            color: "#94a3b8",
            fontSize: "14px",
          }}
        >
          Currently looking for Full Stack Development Internship
          opportunities.
        </p>
      </div>
    </section>
  );
};

export default Contact;