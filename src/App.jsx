import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Projects, { ProjectDialog } from "./pages/Projects";
import { projects } from "./data/projects";
import Footer from "./components/Footer";
import Skills from "./pages/Skills";
import Contact, { ContactDrawer } from "./pages/Contact";
import Experience from "./pages/Experience";
import Hero from "./pages/Hero";
import Academics from "./pages/Academics";
import { DocumentPreview } from "./components/DocumentActions";
import useTheme from "./hooks/useTheme";

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [selectedDocument, viewDocument] = useState(null);
  const [projectDialog, setProjectDialog] = useState({ project: null, open: false });
  const theme = useTheme();
  const openContact = () => setContactOpen(true);
  const openProject = (id) => {
    const project = projects.find((item) => item.id === id);
    if (project) setProjectDialog({ project, open: true });
  };

  useEffect(() => {
    const enabled = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    function reflect(event) {
      if (!enabled.matches || event.pointerType === "touch") return;
      const card = event.target.closest?.(".liquid-glass");
      if (!card) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--pointer-x", `${event.clientX - box.left}px`);
        card.style.setProperty("--pointer-y", `${event.clientY - box.top}px`);
      });
    }
    document.addEventListener("pointermove", reflect, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", reflect);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar openContact={openContact} {...theme} />
        <main id="main-content" tabIndex={-1}>
          <Hero openContact={openContact} viewDocument={viewDocument} openProject={openProject} />
          <About />
          <Projects openProject={openProject} />
          <Skills />
          <Academics openProject={openProject} />
          <Academics educationOnly />
          <Experience />
          <Contact />
        </main>
        <Footer viewDocument={viewDocument} />
        <ProjectDialog {...projectDialog} onClose={() => setProjectDialog((previous) => ({ ...previous, open: false }))} />
        <DocumentPreview document={selectedDocument} onClose={() => viewDocument(null)} />
        <ContactDrawer open={contactOpen} onClose={() => setContactOpen(false)} />
      </div>
    </MotionConfig>
  );
}
