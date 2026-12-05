import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "../data/profile";

const primary = [["home", "Home"], ["about", "About"], ["projects", "Projects"], ["skills", "Skills"]];
const secondary = [["education", "Education"], ["research", "Research"], ["experience", "Experience"], ["achievements", "Achievements"], ["training", "Certifications & Training"]];
const destinations = new Set([...primary, ...secondary].map(([id]) => id));

function Selection() {
  return <motion.span layoutId="navigation-selection" className="nav-selection" transition={{ type: "spring", stiffness: 410, damping: 34 }} />;
}

export default function Navbar({ openContact, theme, toggleTheme }) {
  const [active, setActive] = useState("home");
  const [panel, setPanel] = useState(null);
  const more = useRef(null);
  const mobile = useRef(null);
  const shell = useRef(null);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main > section[id]"))
      .filter((section) => destinations.has(section.id));
    let frame = 0;

    function measure() {
      const bottom = shell.current.getBoundingClientRect().bottom;
      document.documentElement.style.setProperty("--anchor-offset", `${Math.ceil(bottom + 16)}px`);
      return bottom;
    }

    function track() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bottom = measure();
        if (window.scrollY < 16) {
          setActive("home");
          return;
        }
        const current = sections.findLast((section) => section.getBoundingClientRect().top <= bottom + 28);
        setActive(current?.id ?? "home");
      });
    }

    measure();
    track();
    const observer = new ResizeObserver(track);
    observer.observe(shell.current);
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);

  useEffect(() => {
    if (!panel) return;
    const dismiss = (event) => {
      if (!shell.current?.contains(event.target)) setPanel(null);
    };
    const escape = (event) => {
      if (event.key !== "Escape") return;
      setPanel(null);
      (panel === "more" ? more : mobile).current?.focus({ preventScroll: true });
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [panel]);

  function navigate(event, id) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    setPanel(null);
    if (id !== "documents") setActive(id);
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
    if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
    section.scrollIntoView();
  }

  function navLinks(items, animate = false) {
    return items.map(([id, label]) => (
      <a key={id} href={`#${id}`} className={`nav-link ${active === id ? "active" : ""}`}
        aria-current={active === id ? "location" : undefined} onClick={(event) => navigate(event, id)}>
        {animate && active === id && <Selection />}
        <span>{label}</span>
      </a>
    ));
  }

  const moreActive = secondary.some(([id]) => id === active);
  return (
    <header className="nav-wrap">
      <nav className="nav-shell liquid-glass" ref={shell} aria-label="Main navigation">
        <a className="brand" href="#home" onClick={(event) => navigate(event, "home")}><span className="brand-mark" aria-hidden="true">R</span>{profile.brand}</a>
        <div className="desktop-nav">
          {navLinks(primary, true)}
          <button ref={more} className={`nav-link ${moreActive ? "active" : ""}`} type="button" aria-controls="more-nav" aria-expanded={panel === "more"} onClick={() => setPanel(panel === "more" ? null : "more")}>
            {moreActive && <Selection />}
            <span>More</span><ChevronDown size={15} aria-hidden="true" />
          </button>
          <div id="more-nav" className="nav-popover liquid-glass" hidden={panel !== "more"}>
            {navLinks(secondary)}
          </div>
        </div>
        <button className="icon-button theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>
        <button className="button button-primary nav-cta" type="button" aria-haspopup="dialog" onClick={() => { setPanel(null); openContact(); }}>Let’s Connect</button>
        <button ref={mobile} className="icon-button mobile-menu-button" type="button" aria-label={panel === "mobile" ? "Close menu" : "Open menu"} aria-expanded={panel === "mobile"} aria-controls="mobile-nav" onClick={() => setPanel(panel === "mobile" ? null : "mobile")}>
          {panel === "mobile" ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div id="mobile-nav" className={`mobile-nav liquid-glass ${panel === "mobile" ? "open" : ""}`}>
          {navLinks([...primary, ...secondary, ["documents", "Resume & CV"]])}
          <button className="button button-primary" type="button" aria-haspopup="dialog" onClick={() => {
            mobile.current?.focus({ preventScroll: true });
            setPanel(null);
            openContact();
          }}>Let’s Connect</button>
        </div>
      </nav>
    </header>
  );
}
