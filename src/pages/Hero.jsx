import { ArrowDown, ArrowUpRight, Code2, Github, Linkedin, Mail, ScanEye } from "lucide-react";
import { DocumentSelector } from "../components/DocumentActions";
import { profile, education } from "../data/profile";
import { dsaCount } from "../data/credentials";
import { external, links } from "../data/links";

export default function Hero({ openContact, viewDocument, openProject }) {
  return (
    <section id="home" className="hero section" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{profile.status} · {education.graduationYear}</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-role">{profile.headline}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore Projects <ArrowDown size={16} aria-hidden="true" /></a>
            <DocumentSelector onView={viewDocument} />
            <button className="button button-secondary" type="button" onClick={openContact} aria-haspopup="dialog"><Mail size={17} /> Contact Me</button>
          </div>
          <div className="hero-meta">
            <div className="hero-stats liquid-glass">
              <div><strong>{education.cgpa}</strong><span>CGPA</span></div>
              <div><strong>{dsaCount}</strong><span>LeetCode problems</span></div>
            </div>
            <div className="social-row">
              {[[Github, "GitHub", links.github], [Linkedin, "LinkedIn", links.linkedin], [Code2, "LeetCode", links.leetcode]].map(([Icon, label, href]) => (
                <a className="icon-button social-icon" key={label} href={href} {...external} aria-label={label} title={label}><Icon size={18} /></a>
              ))}
            </div>
          </div>
        </div>
        {profile.headshot ? <img className="hero-headshot" src={profile.headshot} alt={profile.name} /> : (
          <aside className="hero-study liquid-glass" aria-label="Current academic work">
            <div className="study-emblem" aria-hidden="true"><ScanEye size={34} strokeWidth={1.4} /></div>
            <p className="eyebrow">Final-year project</p>
            <h2>AgriVision AI</h2>
            <p>Computer vision for crop health monitoring.</p>
            <button className="study-link project-details" type="button" onClick={() => openProject("agrivision-ai")} aria-haspopup="dialog">
              View current work <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </aside>
        )}
      </div>
    </section>
  );
}
