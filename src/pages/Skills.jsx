import { Binary, Box, BrainCircuit, Braces, Code2, Coffee, Database, GitBranch, Layers3, PanelsTopLeft, Terminal } from "lucide-react";
import { skills } from "../data/skills";

const categoryIcons = [Code2, BrainCircuit, Layers3, Database, PanelsTopLeft, Terminal, Box, Binary];
// Pair smaller and larger groups so each track stays compact without fixed row heights.
const skillTracks = [[1, 4], [0, 2], [6, 3], [5, 7]];
const brandIcons = {
  Python: ["python", "#3776ab"],
  "JavaScript (ES6+)": ["javascript", "#a87705"],
  React: ["react", "#168cab"],
  "Node.js": ["nodedotjs", "#43853d"],
  "Express.js": ["express", "#727f9a"],
  PostgreSQL: ["postgresql", "#336791"],
  MySQL: ["mysql", "#15719a"],
  MongoDB: ["mongodb", "#27984c"],
  SQLite: ["sqlite", "#1175a8"],
  Redis: ["redis", "#d74136"],
  Docker: ["docker", "#1887dc"],
  Git: ["git", "#d94331"],
  GitHub: ["github", "#767ac4"],
  FastAPI: ["fastapi", "#008d7b"],
  Streamlit: ["streamlit", "#e34b58"],
  Postman: ["postman", "#bd561b"],
  Vercel: ["vercel", "#767f8e"],
  NumPy: ["numpy", "#4d77cf"],
  Pandas: ["pandas", "#6450aa"],
};
const conceptIcons = {
  Java: Coffee,
  SQL: Database,
  "Spark SQL": Database,
  "REST APIs": Braces,
  PySpark: Layers3,
  "Object-Oriented Programming": Code2,
  "VS Code": Code2,
  Render: GitBranch,
};

function Technology({ name, fallback: Fallback }) {
  const brand = brandIcons[name];
  if (brand) {
    const [file, color] = brand;
    return <span className="technology-logo" aria-hidden="true" style={{
      "--logo": `url("${import.meta.env.BASE_URL}tech/${file}.svg")`,
      "--brand-color": color,
    }} />;
  }
  const Icon = conceptIcons[name] ?? Fallback;
  return <Icon size={15} aria-hidden="true" />;
}

export default function Skills() {
  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <div className="container">
        <header className="section-heading"><h2 id="skills-title">Technical Skills</h2></header>
        <div className="skills-grid">
          {skillTracks.map((track) => (
            <div className="skill-track" key={track[0]}>
              {track.map((index) => {
                const [category, items] = skills[index];
                const Icon = categoryIcons[index];
                return (
                  <article className="skill-card liquid-glass" key={category}>
                    <h3><span className="skill-category-icon"><Icon size={17} aria-hidden="true" /></span>{category}</h3>
                    <ul className="tag-list">
                      {items.split("|").map((item) => (
                        <li className="tag technology-tag" key={item}><Technology name={item} fallback={Icon} />{item}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
