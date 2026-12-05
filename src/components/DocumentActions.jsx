import { useEffect, useRef } from "react";
import { FileText } from "lucide-react";
import { documents } from "../data/documents";
import { external } from "../data/links";
import Dialog from "./Dialog";

function DocumentLinks({ onView }) {
  return documents.map((document) => (
    <div className="document-option" key={document.id}>
      <p><strong>{document.title}</strong></p>
      <div className="inline-actions">
        <button type="button" className="text-link document-link" onClick={() => onView(document)} aria-haspopup="dialog">View {document.label}</button>
        <a className="text-link document-link" href={document.file} download>Download {document.label}</a>
      </div>
    </div>
  ));
}

export function DocumentSelector({ onView, placement = "below" }) {
  const selector = useRef(null);
  useEffect(() => {
    const details = selector.current;
    function dismiss(event) {
      if (details.open && !details.contains(event.target)) details.open = false;
    }
    window.document.addEventListener("pointerdown", dismiss);
    return () => window.document.removeEventListener("pointerdown", dismiss);
  }, []);
  return (
    <details ref={selector} className={`document-selector ${placement === "above" ? "document-selector-above" : ""}`} onKeyDown={(event) => {
      if (event.key === "Escape" && event.currentTarget.open) {
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary").focus();
      }
    }}>
      <summary className="button button-secondary"><FileText size={17} /> Resume &amp; CV</summary>
      <div className="document-popover liquid-glass">
        <DocumentLinks onView={(document) => {
          selector.current.open = false;
          selector.current.querySelector("summary").focus({ preventScroll: true });
          onView(document);
        }} />
      </div>
    </details>
  );
}

export function DocumentPreview({ document, onClose }) {
  return (
    <Dialog open={Boolean(document)} title={document?.title ?? "Document preview"} onClose={onClose}>
      {document && <>
        <div className="inline-actions document-toolbar">
          <a className="button button-primary" href={document.file} download>Download {document.label}</a>
          <a className="button button-secondary" href={document.file} {...external}>Open PDF in new tab</a>
        </div>
        <object className="pdf-preview" data={document.file} type="application/pdf" aria-label={document.title} tabIndex={-1}>
          <p>Use the download or open-in-new-tab action to read this PDF.</p>
        </object>
      </>}
    </Dialog>
  );
}
