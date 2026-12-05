import { achievements, certifications, experience } from "../data/credentials";
import { external, links } from "../data/links";

function Credential({ item }) {
  return (
    <article className="editorial-card liquid-glass">
      <p className="meta">{item.meta}</p>
      <h3>{item.title}</h3>
      {item.summary && <p>{item.summary}</p>}
      {item.url && <a className="text-link" href={item.url} {...external}>View supporting document<span className="sr-only"> for {item.title}</span></a>}
    </article>
  );
}

export default function Experience() {
  const [internship, training] = experience;
  const [workshop, ...recognitions] = achievements;
  return (
    <>
      <section id="experience" className="section">
        <div className="container about-editorial">
          <header className="section-heading"><h2>Professional Experience</h2></header>
          <article>
            <p className="meta">{internship.dates} · {internship.mode}</p>
            <h3>{internship.role} · {internship.organization}</h3>
            <p>{internship.summary}</p>
          </article>
        </div>
      </section>
      <section id="training" className="section">
        <div className="container">
          <header className="section-heading"><h2>Certifications &amp; Training</h2></header>
          <div className="credentials-grid">
            <Credential item={{ ...workshop, meta: "Workshop participation · 2–6 Feb 2026" }} />
            <Credential item={{ title: training.role, meta: `${training.organization} · ${training.dates} · ${training.mode}`, summary: training.summary }} />
            {certifications.map(({ name, url }) => (
              <Credential key={name} item={{ title: name, meta: name.includes("Internship") ? "Internship certificate" : "Certification", url }} />
            ))}
          </div>
        </div>
      </section>
      <section id="achievements" className="section">
        <div className="container">
          <header className="section-heading"><h2>Achievements</h2></header>
          <div className="credentials-grid">
            {recognitions.map((item, index) => <Credential key={item.title} item={index === 0 ? { ...item, url: links.leetcode } : item} />)}
          </div>
        </div>
      </section>
    </>
  );
}
