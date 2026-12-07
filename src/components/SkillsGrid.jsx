import { useState } from "react";
import "./SkillsGrid.css";

const labels = {
  "Frontend": "FRONTEND",
  "Backend": "BACKEND",
  "AI / Data": "AI / ML",
  "Data stores": "DATABASE",
  "Core": "LANGUAGES",
  "Tools": "TOOLS"
};

const symbols = {
  "JavaScript": "JS", "TypeScript": "TS", "Python": "Py",
  "React": "⚛", "Node.js": "N", "Express": "Ex",
  "MongoDB": "DB", "PostgreSQL": "PG", "SQLite": "SQL",
  "TensorFlow": "TF", "OpenCV": "CV", "Scikit-learn": "ML",
  "Pandas": "Pd", "NumPy": "Np", "Tailwind CSS": "TW",
  "HTML": "5", "CSS": "3", "GitHub": "GH"
};

export default function SkillsGrid({ skills }) {
  const groups = skills.map(([category, list]) => ({
    category,
    items: list.split(",").map(item => item.trim()).filter(Boolean)
  }));

  const allItems = groups.flatMap(group =>
    group.items.map(name => ({ name, category: group.category }))
  );

  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(allItems[0]);

  const visibleItems = active === "All"
    ? allItems
    : allItems.filter(item => item.category === active);

  function chooseCategory(category) {
    setActive(category);
    if (category !== "All") {
      const first = allItems.find(item => item.category === category);
      if (first) setSelected(first);
    }
  }

  return (
    <section id="skills" className="section skills-showcase">
      <div className="section-head">
        <h2>My Skills</h2>
        <p className="section-hint">Technologies and tools I work with.</p>
      </div>

      <div className="skills-filter" aria-label="Filter skills">
        <button className={active === "All" ? "active" : ""} onClick={() => chooseCategory("All")}>
          ALL <span>{allItems.length}</span>
        </button>
        {groups.map(group => (
          <button
            key={group.category}
            className={active === group.category ? "active" : ""}
            onClick={() => chooseCategory(group.category)}
          >
            {labels[group.category] || group.category.toUpperCase()}
            <span>{group.items.length}</span>
          </button>
        ))}
      </div>

      <div className="skills-tech-grid">
        {visibleItems.map(item => (
          <button
            type="button"
            key={item.category + item.name}
            className={`tech-card ${selected.name === item.name && selected.category === item.category ? "selected" : ""}`}
            onClick={() => setSelected(item)}
            aria-pressed={selected.name === item.name && selected.category === item.category}
          >
            <span className="tech-symbol">{symbols[item.name] || item.name.slice(0, 2).toUpperCase()}</span>
            <span className="tech-name">{item.name}</span>
          </button>
        ))}
      </div>

      <div className="selected-skill">
        <div className="selected-skill-icon">
          {symbols[selected.name] || selected.name.slice(0, 2).toUpperCase()}
        </div>
        <div className="selected-skill-info">
          <span>SELECTED TECHNOLOGY · {labels[selected.category] || selected.category.toUpperCase()}</span>
          <h3>{selected.name}</h3>
          <p>{selected.name} is part of my {selected.category} toolkit.</p>
        </div>
      </div>
    </section>
  );
}
