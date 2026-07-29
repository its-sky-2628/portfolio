import "./Hero.css";
import React from "react";
import profile from "../assets/profile.png";
import resume from "../assets/resume.pdf";
import { FaGithub, FaLinkedin, FaFolderOpen, FaCode, FaGraduationCap, FaReact, FaNodeJs, FaJava, FaBrain } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { HiDownload, HiArrowRight, HiSparkles } from "react-icons/hi";
import { SiPython } from "react-icons/si";

const Hero = () => {
  // Updated Skills Array
  const skills = [
    "React.js",
    "Node.js",
    "MongoDB",
    "Express.js",
    "JavaScript",
    "Java",
    "Python",
    "Machine Learning",
    "Data Structures",
  ];

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 8% 80px",
        overflow: "hidden",
        color: "#ffffff",
        background: "#090d16", // Rich deep background
      }}
    >
      {/* Background Tech Grid Pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          pointerEvents: "none",
        }}
      />

      {/* Dynamic Ambient Glows */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: "450px",
          height: "450px",
          background: "radial-gradient(circle, rgba(139, 92, 246, 0.25) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "1250px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "60px",
          flexWrap: "wrap-reverse",
        }}
      >
        {/* Left Content Side */}
        <div style={{ flex: "1 1 520px", maxWidth: "700px" }}>
          
          {/* Availability Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 18px",
              background: "rgba(30, 41, 59, 0.5)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              borderRadius: "999px",
              border: "1px solid rgba(139, 92, 246, 0.3)",
              marginBottom: "28px",
              fontSize: "14px",
              fontWeight: "500",
              color: "#e2e8f0",
              boxShadow: "0 4px 20px rgba(139, 92, 246, 0.15)",
            }}
          >
            <span
              style={{
                height: "8px",
                width: "8px",
                backgroundColor: "#22c55e",
                borderRadius: "50%",
                display: "inline-block",
                boxShadow: "0 0 10px #22c55e",
              }}
            ></span>
            <span>Open to New Opportunities</span>
          </div>

          {/* Greeting */}
          <p
            style={{
              fontSize: "18px",
              color: "#38bdf8",
              fontWeight: "600",
              marginBottom: "8px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <HiSparkles color="#38bdf8" /> Hello, I'm
          </p>

          {/* Name with Gradient */}
          <h1
            style={{
              fontSize: "clamp(42px, 6vw, 68px)",
              fontWeight: "800",
              lineHeight: "1.08",
              letterSpacing: "-1.5px",
              marginBottom: "16px",
              background: "linear-gradient(135deg, #ffffff 40%, #c7d2fe 70%, #8b5cf6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Shreyansh Yadav
          </h1>

          {/* Updated Designation Title */}
          <h2
            style={{
              fontSize: "clamp(16px, 2.2vw, 22px)",
              color: "#cbd5e1",
              fontWeight: "600",
              marginBottom: "22px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <span style={{ color: "#a855f7", fontWeight: "700" }}>Full Stack Developer</span>
            <span style={{ color: "#475569" }}>•</span>
            <span style={{ color: "#eab308", fontWeight: "700" }}>Java Developer</span>
            <span style={{ color: "#475569" }}>•</span>
            <span style={{ color: "#38bdf8", fontWeight: "700" }}>ML Engineer</span>
          </h2>

          {/* Professional Bio */}
          <p
            style={{
              color: "#94a3b8",
              fontSize: "16px",
              lineHeight: "1.8",
              marginBottom: "32px",
              maxWidth: "620px",
            }}
          >
            B.Tech Computer Science (Data Science) student passionate about building 
            scalable web applications and Machine Learning models. Experienced in Java, 
            Python, and full-stack development with a strong focus on clean code and algorithmic problem solving.
          </p>

          {/* Tech Skill Chips */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              marginBottom: "40px",
            }}
          >
            {skills.map((skill) => (
              <span
                key={skill}
                style={{
                  padding: "8px 16px",
                  borderRadius: "12px",
                  background: "rgba(15, 23, 42, 0.7)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  color: "#cbd5e1",
                  fontSize: "13px",
                  fontWeight: "500",
                  transition: "all 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#8b5cf6";
                  e.currentTarget.style.color = "#ffffff";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 4px 15px rgba(139, 92, 246, 0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
                  e.currentTarget.style.color = "#cbd5e1";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {skill}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div
            style={{
              display: "flex",
              gap: "18px",
              alignItems: "center",
              marginBottom: "45px",
              flexWrap: "wrap",
            }}
          >
            <a href="#projects" style={{ textDecoration: "none" }}>
              <button
                style={{
                  padding: "14px 32px",
                  borderRadius: "14px",
                  border: "none",
                  background: "linear-gradient(135deg, #8b5cf6, #6366f1)",
                  color: "#fff",
                  fontWeight: "600",
                  fontSize: "15px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  boxShadow: "0 10px 30px rgba(139, 92, 246, 0.4)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 15px 35px rgba(139, 92, 246, 0.6)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(139, 92, 246, 0.4)";
                }}
              >
                <span>View Projects</span>
                <HiArrowRight size={18} />
              </button>
            </a>

            <a
              href={resume}
              download
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "none" }}
            >
              <button
                style={{
                  padding: "14px 28px",
                  borderRadius: "14px",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  background: "rgba(15, 23, 42, 0.6)",
                  backdropFilter: "blur(12px)",
                  color: "#fff",
                  fontWeight: "600",
                  fontSize: "15px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(139, 92, 246, 0.15)";
                  e.currentTarget.style.borderColor = "#8b5cf6";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(15, 23, 42, 0.6)";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <HiDownload size={18} />
                <span>Resume</span>
              </button>
            </a>
          </div>

          {/* Glassmorphism Stats Card */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "20px",
              padding: "22px 28px",
              background: "rgba(15, 23, 42, 0.6)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              borderRadius: "22px",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.35)",
              marginBottom: "35px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div style={{ background: "rgba(139, 92, 246, 0.15)", borderRadius: "14px", padding: "12px", color: "#a855f7" }}>
                <FaFolderOpen size={20} />
              </div>
              <div>
                <h3 style={{ color: "#ffffff", fontSize: "22px", margin: 0, fontWeight: "800" }}>5+</h3>
                <p style={{ color: "#94a3b8", fontSize: "13px", margin: "2px 0 0", fontWeight: "500" }}>Projects</p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div style={{ background: "rgba(56, 189, 248, 0.15)", borderRadius: "14px", padding: "12px", color: "#38bdf8" }}>
                <FaCode size={20} />
              </div>
              <div>
                <h3 style={{ color: "#ffffff", fontSize: "22px", margin: 0, fontWeight: "800" }}>300+</h3>
                <p style={{ color: "#94a3b8", fontSize: "13px", margin: "2px 0 0", fontWeight: "500" }}>DSA Solved</p>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div style={{ background: "rgba(34, 197, 94, 0.15)", borderRadius: "14px", padding: "12px", color: "#22c55e" }}>
                <FaGraduationCap size={20} />
              </div>
              <div>
                <h3 style={{ color: "#ffffff", fontSize: "22px", margin: 0, fontWeight: "800" }}>2028</h3>
                <p style={{ color: "#94a3b8", fontSize: "13px", margin: "2px 0 0", fontWeight: "500" }}>Graduation</p>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <span style={{ fontSize: "13px", color: "#64748b", fontWeight: "600", letterSpacing: "1px" }}>
              CONNECT:
            </span>
            {[
              { icon: <FaGithub size={20} />, link: "https://github.com/its-sky-2628", label: "GitHub" },
              { icon: <FaLinkedin size={20} />, link: "https://www.linkedin.com/in/shreyansh-yadav-2b7856351/", label: "LinkedIn" },
              { icon: <MdEmail size={22} />, link: "mailto:your.email@example.com", label: "Email" },
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.link}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "44px",
                  height: "44px",
                  borderRadius: "14px",
                  background: "rgba(15, 23, 42, 0.6)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  color: "#cbd5e1",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#8b5cf6";
                  e.currentTarget.style.borderColor = "#8b5cf6";
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.background = "rgba(139, 92, 246, 0.15)";
                  e.currentTarget.style.boxShadow = "0 8px 20px rgba(139, 92, 246, 0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#cbd5e1";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.background = "rgba(15, 23, 42, 0.6)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {social.icon}
              </a>
            ))}
          </div>

        </div>

        {/* Right Side: Avatar with Glow & Floating Badges */}
        <div
          style={{
            flex: "1 1 360px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
          }}
        >
          {/* Main Avatar Container */}
          <div style={{ position: "relative" }}>
            
            {/* Floating Glassmorphism Badge 1 - Top Left */}
            <div
              style={{
                position: "absolute",
                top: "-10px",
                left: "-20px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 14px",
                background: "rgba(15, 23, 42, 0.85)",
                backdropFilter: "blur(12px)",
                borderRadius: "14px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
                zIndex: 2,
              }}
            >
              <FaJava color="#f89820" size={20} />
              <span style={{ fontSize: "12px", fontWeight: "600", color: "#e2e8f0" }}>Java Dev</span>
            </div>

            {/* Floating Glassmorphism Badge 2 - Bottom Right */}
            <div
              style={{
                position: "absolute",
                bottom: "10px",
                right: "-20px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 14px",
                background: "rgba(15, 23, 42, 0.85)",
                backdropFilter: "blur(12px)",
                borderRadius: "14px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
                zIndex: 2,
              }}
            >
              <FaBrain color="#a855f7" size={20} />
              <span style={{ fontSize: "12px", fontWeight: "600", color: "#e2e8f0" }}>ML & AI</span>
            </div>

            {/* Floating Glassmorphism Badge 3 - Top Right */}
            <div
              style={{
                position: "absolute",
                top: "30%",
                right: "-35px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 14px",
                background: "rgba(15, 23, 42, 0.85)",
                backdropFilter: "blur(12px)",
                borderRadius: "14px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
                zIndex: 2,
              }}
            >
              <SiPython color="#38bdf8" size={18} />
              <span style={{ fontSize: "12px", fontWeight: "600", color: "#e2e8f0" }}>Python</span>
            </div>

            {/* Gradient Outline Frame */}
            <div
              style={{
                position: "relative",
                width: "320px",
                height: "320px",
                borderRadius: "50%",
                padding: "6px",
                background: "linear-gradient(135deg, #8b5cf6, #38bdf8, #eab308)",
                boxShadow: "0 0 50px rgba(139, 92, 246, 0.4)",
              }}
            >
              <img
                src={profile}
                alt="Shreyansh Yadav"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  objectFit: "cover",
                  objectPosition: "center 12%",
                  background: "#0f172a",
                  border: "4px solid #090d16",
                  transition: "transform 0.4s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;