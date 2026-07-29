import { useState } from "react";
import resume from "../assets/resume.pdf";

const Navbar = () => {
  const [hovered, setHovered] = useState("");

  const navLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Education", link: "#education" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <div
      style={{
        position: "fixed",
        top: "18px",
        left: "50%",
        transform: "translateX(-50%)",
        width: "92%",
        maxWidth: "1300px",
        zIndex: 999,
      }}
    >
      <nav
        style={{
          height: "74px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 35px",
          borderRadius: "18px",
          background: "rgba(15,23,42,.65)",
          backdropFilter: "blur(22px)",
          WebkitBackdropFilter: "blur(22px)",
          border: "1px solid rgba(255,255,255,.08)",
          boxShadow: "0 12px 40px rgba(0,0,0,.35)",
        }}
      >
        {/* Logo */}
        <h1
          style={{
            fontSize: "30px",
            fontWeight: "800",
            background:
              "linear-gradient(90deg,#8b5cf6,#3b82f6,#06b6d4)",
            WebkitBackgroundClip: "text",
            color: "transparent",
            cursor: "pointer",
            letterSpacing: "2px",
            margin: 0,
          }}
        >
          SY
        </h1>

        {/* Links */}
        <div
          style={{
            display: "flex",
            gap: "30px",
            alignItems: "center",
          }}
        >
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.link}
              onMouseEnter={() => setHovered(item.name)}
              onMouseLeave={() => setHovered("")}
              style={{
                textDecoration: "none",
                color:
                  hovered === item.name
                    ? "#8b5cf6"
                    : "#e2e8f0",
                fontWeight: 500,
                position: "relative",
                transition: ".3s",
                paddingBottom: "5px",
              }}
            >
              {item.name}

              <span
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  height: "2px",
                  width:
                    hovered === item.name
                      ? "100%"
                      : "0%",
                  background:
                    "linear-gradient(90deg,#8b5cf6,#3b82f6)",
                  transition: ".35s",
                }}
              />
            </a>
          ))}
        </div>

        {/* Resume Button */}
        <a
          href={resume}
          target="_blank"
          rel="noreferrer"
          download
          style={{ textDecoration: "none" }}
        >
          <button
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-3px)";
              e.currentTarget.style.boxShadow =
                "0 15px 40px rgba(139,92,246,.45)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 8px 25px rgba(139,92,246,.25)";
            }}
            style={{
              padding: "12px 24px",
              border: "none",
              borderRadius: "999px",
              cursor: "pointer",
              background:
                "linear-gradient(135deg,#8b5cf6,#2563eb)",
              color: "#fff",
              fontWeight: "600",
              transition: ".35s",
              boxShadow:
                "0 8px 25px rgba(139,92,246,.25)",
            }}
          >
            Resume →
          </button>
        </a>
      </nav>
    </div>
  );
};

export default Navbar;