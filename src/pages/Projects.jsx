import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Boxes, ChartNoAxesColumn,
  Database, Leaf, Layers3, MapPin, Route, ScanLine, ScanEye, SearchCheck,
  Server, ShieldCheck, Sparkles, ReceiptText,
} from "lucide-react";
import { categories, projects } from "../data/projects";
import { external } from "../data/links";
import { resolveProjectLinks } from "../utils/projectLinks";
import Dialog from "../components/Dialog";

const previewIcons = {
  "agrivision-ai": [Leaf, ScanLine, BrainCircuit, SearchCheck],
  agrilake: [Database, Layers3, Layers3, Layers3, ChartNoAxesColumn],
  travai: [MapPin, Sparkles, Route],
  shopone: [ShieldCheck, Boxes, ReceiptText],
};

const projectIcons = { "agrivision-ai": ScanEye, agrilake: Database, travai: Route, shopone: Boxes };

function Preview({ project }) {
  if (project.image) {
    return (
      <figure className="project-screenshot">
        <img src={project.image.src} alt={project.image.alt} loading="lazy" decoding="async" />
      </figure>
    );
  }

  const icons = previewIcons[project.id];
  return (
    <figure className={`project-preview preview-${project.id}`}>
      <figcaption>{project.id === "agrilake" ? "Proposed architecture" : "Conceptual workflow"}</figcaption>
      <ol className="preview-flow">
        {project.pipeline.map((step, index) => {
          const Icon = icons?.[index] ?? Server;
          return (
            <li key={step}>
              <span className="preview-node"><Icon size={20} aria-hidden="true" /></span>
              <span className="preview-label">{step}</span>
              {index < project.pipeline.length - 1 && <span className="preview-connector" aria-hidden="true"><ArrowRight size={13} /><ArrowDown size={13} /></span>}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

function Tags({ items }) {
  return <ul className="tag-list" aria-label="Technology stack">{items.map((item) => <li className="tag" key={item}>{item}</li>)}</ul>;
}

function ProjectLinks({ project, detailed = false }) {
  const { repository, demo, documentation } = resolveProjectLinks(project);
  return (
    <>
      {repository && <a className="button button-secondary" href={repository} {...external} aria-label={`${project.title} repository (new tab)`}>Repository</a>}
      {demo && <a className="button button-secondary" href={demo} {...external} aria-label={`${project.title} live demo (new tab)`}>Live Demo</a>}
      {detailed && documentation && <a className="button button-secondary" href={documentation} {...external}>Documentation</a>}
    </>
  );
}

export function ProjectDialog({ project, open, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} title={project?.title ?? "Project details"}>
      {project && (
        <div className={`project-dialog project-${project.id}`}>
          <p className="meta">{project.status} · {project.date}</p>
          <p>{project.description}</p>
          <Preview project={project} />
          <h3>Problem</h3>
          <p>{project.problem}</p>
          <h3>Technical approach</h3>
          <p>{project.approach}</p>
          <Tags items={project.stack} />
          <div className="project-links"><ProjectLinks project={project} detailed /></div>
        </div>
      )}
    </Dialog>
  );
}

export default function Projects({ openProject }) {
  const [filter, setFilter] = useState(categories[0]);
  const visible = projects.filter((project) => filter === categories[0] || project.category.includes(filter));

  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-title">
      <div className="container">
        <header className="section-heading projects-heading">
          <h2 id="projects-title">Selected Projects</h2>
          <div className="filters" role="group" aria-label="Filter projects">
            {categories.map((category) => (
              <button key={category} type="button" className="button button-secondary" aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>
            ))}
          </div>
        </header>
        <p className="sr-only" role="status">{visible.length} {visible.length === 1 ? "project" : "projects"} shown</p>
        <div className="projects-grid">
          {visible.map((project) => {
            const Icon = projectIcons[project.id] ?? Server;
            return (
              <motion.article id={project.id} layout="position" key={project.id} className={`project-card liquid-glass project-${project.id}`}>
                <div className="project-content">
                  <div className="project-topline">
                    <span className="project-category"><Icon size={16} aria-hidden="true" />{project.discipline}</span>
                    <span className="project-status">{project.status}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <Preview project={project} />
                  <ul className="project-highlights" aria-label="Engineering highlights">
                    {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                  <Tags items={project.stack} />
                  <div className="project-links">
                    <button className="button button-secondary project-details" type="button" onClick={() => openProject(project.id)} aria-haspopup="dialog">
                      View Details<span className="sr-only"> for {project.title}</span><ArrowUpRight size={16} aria-hidden="true" />
                    </button>
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
