import { ArrowUpRight, ChevronDown, FlaskConical, GraduationCap, ShieldCheck } from "lucide-react";
import { education, interests } from "../data/profile";

function CourseGroup({ title, subjects }) {
  return (
    <details className="course-group">
      <summary>{title}<ChevronDown size={17} aria-hidden="true" /></summary>
      <ul className="tag-list">{subjects.map((subject) => <li className="tag" key={subject}>{subject}</li>)}</ul>
    </details>
  );
}

export default function Academics({ educationOnly = false, openProject }) {
  if (educationOnly) return (
    <section className="section" id="education" aria-labelledby="education-title">
      <div className="container">
        <header className="section-heading"><h2 id="education-title">Education</h2></header>
        <div className="education-layout">
          <div className="education-track">
            <article>
              <GraduationCap size={22} aria-hidden="true" />
              <p className="meta">{education.dates} · Expected {education.graduationYear}</p>
              <h3>{education.degree}</h3>
              <p>{education.college}</p>
              <p className="education-grade"><strong>{education.cgpa}</strong> CGPA</p>
            </article>
            <article>
              <ShieldCheck size={21} aria-hidden="true" />
              <p className="meta">Additional academic track · Pursuing</p>
              <h3>{education.honours}</h3>
            </article>
          </div>
          <div className="education-courses liquid-glass">
            <h3>Relevant coursework</h3>
            <CourseGroup title="Data Science &amp; Computing" subjects={education.coursework} />
            <CourseGroup title="Cyber Security Honours" subjects={education.honoursCoursework} />
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <section className="section research-section" id="research" aria-labelledby="research-title">
      <div className="container">
        <header className="section-heading"><h2 id="research-title">Research &amp; Academic Work</h2></header>
        <div className="research-grid">
          <article className="research-current liquid-glass">
            <span className="focus-icon"><FlaskConical size={22} aria-hidden="true" /></span>
            <p className="eyebrow">Final-year project · In development</p>
            <h3>AgriVision AI</h3>
            <p>My research asks how preprocessing and model choice affect plant disease identification from leaf images. Training and evaluation are ongoing.</p>
            <button type="button" className="button button-secondary project-details" onClick={() => openProject("agrivision-ai")} aria-haspopup="dialog">View AgriVision AI details <ArrowUpRight size={16} aria-hidden="true" /></button>
          </article>
          <div className="research-topics">
            <div>
              <h3>Research interests</h3>
              <ul className="tag-list">{interests.focus.map((topic) => <li className="tag" key={topic}>{topic}</li>)}</ul>
            </div>
            <div>
              <h3>Areas I’m exploring</h3>
              <ul className="tag-list">{interests.exploring.map((topic) => <li className="tag" key={topic}>{topic}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
