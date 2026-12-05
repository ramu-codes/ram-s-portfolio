import { useState } from "react";
import { Copy, Github, Linkedin, Mail, MapPin } from "lucide-react";
import Dialog from "../components/Dialog";
import { links, external } from "../data/links";
import { profile } from "../data/profile";

function ContactDetails() {
  const [feedback, setFeedback] = useState(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email);
      setFeedback({ type: "success", message: "Email address copied." });
    } catch {
      setFeedback({ type: "error", message: "Select the email address to copy it." });
    }
  }

  return (
    <div className="contact-aside">
      <p className="contact-address">{links.email}</p>
      <p className="contact-location"><MapPin size={16} aria-hidden="true" /> {profile.location}</p>
      <div className="inline-actions">
        <a className="button button-primary" href={`mailto:${links.email}`}><Mail size={17} /> Email Me</a>
        <button className="button button-secondary" type="button" onClick={copyEmail}><Copy size={17} /> Copy Email</button>
      </div>
      <div role="status" className={`copy-feedback ${feedback?.type ?? ""}`}>{feedback?.message}</div>
      <div className="contact-socials">
        <a href={links.linkedin} {...external}><Linkedin size={16} aria-hidden="true" /> LinkedIn</a>
        <a href={links.github} {...external}><Github size={16} aria-hidden="true" /> GitHub</a>
      </div>
    </div>
  );
}

export function ContactDrawer({ open, onClose }) {
  return <Dialog open={open} onClose={onClose} title="Let’s Connect" drawer><ContactDetails /></Dialog>;
}

export default function Contact() {
  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel liquid-glass">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Let’s connect.</h2>
          <ContactDetails />
        </div>
      </div>
    </section>
  );
}
