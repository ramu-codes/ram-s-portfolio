import { Braces, Database, ScanEye } from "lucide-react";

const focus = [
  { icon: Braces, label: "Software engineering", detail: "Authenticated web applications and REST APIs" },
  { icon: Database, label: "Data engineering", detail: "Data pipelines, warehousing and analytical SQL" },
  { icon: ScanEye, label: "Applied AI", detail: "Computer vision and model evaluation" },
];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about-layout">
        <div className="about-narrative">
          <p className="eyebrow">About me</p>
          <h2 id="about-title">From application logic to the data behind it.</h2>
          <p>I’m finishing a B.Tech in Computer Science and Engineering with a Data Science specialization. My project work spans authenticated web apps, analytical data models and the pipelines that connect them.</p>
          <p>I’m pursuing Cyber Security Honours alongside my final-year work comparing computer vision models for plant disease identification.</p>
        </div>
        <ul className="about-focus" aria-label="Engineering interests">
          {focus.map(({ icon: Icon, label, detail }) => (
            <li key={label} className="liquid-glass">
              <span className="focus-icon"><Icon size={21} aria-hidden="true" /></span>
              <div><h3>{label}</h3><p>{detail}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
