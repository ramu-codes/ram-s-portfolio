import { ArrowUp, Code2, Github, Linkedin, Mail } from "lucide-react";
import { DocumentSelector } from "./DocumentActions";
import { links, external } from "../data/links";
import { profile } from "../data/profile";

const socials = [
  { Icon: Github, label: "GitHub", url: links.github },
  { Icon: Linkedin, label: "LinkedIn", url: links.linkedin },
  { Icon: Code2, label: "LeetCode", url: links.leetcode },
  { Icon: Mail, label: "Email", url: `mailto:${links.email}` },
];

export default function Footer({ viewDocument }) {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-identity">
          <a className="brand" href="#home"><span className="brand-mark" aria-hidden="true">R</span>{profile.brand}</a>
          <p><strong>{profile.name}</strong></p>
          <p>{profile.headline}</p>
        </div>
        <div className="footer-actions">
          <div id="documents"><DocumentSelector onView={viewDocument} placement="above" /></div>
          <div className="footer-socials" aria-label="Social and email links">
            {socials.map(({ Icon, label, url }) => (
              <a key={label} className="icon-button social-icon" href={url} {...(label === "Email" ? {} : external)} title={label} aria-label={label}><Icon size={18} aria-hidden="true" /></a>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} RAM</p>
        <a href="#home" className="footer-top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
