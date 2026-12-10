import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  FileText,
  Plus,
  RotateCcw,
  Send,
  Trash2,
} from "lucide-react";
import { PageFrame } from "./StrangerProps.jsx";
import { cloudCareerPaths, cloudVivaCards } from "./cloudExtrasData.js";

const seedRoles = [
  { id: "servicenow-internship", role: "ServiceNow 6-Month Internship", type: "INTERNSHIP", status: "Preparing", season: "6 months" },
  { id: "summer-2027-swe", role: "Software Engineering Intern", type: "SUMMER 2027", status: "Researching", season: "Summer 2027" },
  { id: "summer-2027-ai", role: "AI Research Intern", type: "SUMMER 2027", status: "Researching", season: "Summer 2027" },
  { id: "summer-2027-consulting", role: "Technology Consulting Intern", type: "SUMMER 2027", status: "Researching", season: "Summer 2027" },
];

const trackerKey = "mbu-career-applications";
const documentsKey = "mbu-career-documents";
const vivaReadyKey = "mbu-cloud-viva-ready-v1";
const documentTypes = [
  { key: "resume", label: "Resume" },
  { key: "coverLetter", label: "Cover letter" },
];

function loadRoles() {
  try {
    const saved = JSON.parse(localStorage.getItem(trackerKey) || "null");
    return Array.isArray(saved) ? saved : seedRoles;
  } catch (error) {
    console.error("Could not read career tracker.", error);
    return seedRoles;
  }
}

function loadDocuments() {
  try {
    const saved = JSON.parse(localStorage.getItem(documentsKey) || "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch (error) {
    console.error("Could not read saved application documents.", error);
    return {};
  }
}

function loadVivaReady() {
  try {
    const saved = JSON.parse(localStorage.getItem(vivaReadyKey) || "[]");
    if (!Array.isArray(saved)) return new Set();
    const validIds = new Set(cloudVivaCards.map((card) => card.id));
    return new Set(saved.filter((id) => typeof id === "string" && validIds.has(id)));
  } catch (error) {
    console.error("Could not read cloud viva readiness.", error);
    return new Set();
  }
}

function CareerPathCard({ path, index }) {
  return (
    <article className="feature-card" style={{ minHeight: 370, padding: 21, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10 }}>
        <span className="feature-monogram" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <span className="status-tag">{path.experience}</span>
      </div>
      <h3 style={{ margin: "15px 0 12px", color: "#f5ebe0", font: "600 16px 'Playfair Display', Georgia, serif", lineHeight: 1.4 }}>{path.role}</h3>
      {[
        ["Core responsibilities", path.responsibilities],
        ["Required cloud skills", path.skills],
        ["Target certifications", path.certifications],
        ["Key tools", path.tools],
      ].map(([label, items]) => (
        <div key={label} style={{ marginBottom: 10 }}>
          <p className="eyebrow" style={{ marginBottom: 5, fontSize: 7 }}>{label}</p>
          <ul style={{ display: "grid", gap: 4, paddingLeft: 15, margin: 0, color: "#b1a6a6", fontSize: 9, lineHeight: 1.55 }}>
            {items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      ))}
    </article>
  );
}

export default function CareersPage() {
  const [roles, setRoles] = useState(loadRoles);
  const [documents, setDocuments] = useState(loadDocuments);
  const [documentError, setDocumentError] = useState("");
  const [activeVivaIndex, setActiveVivaIndex] = useState(0);
  const [vivaRevealed, setVivaRevealed] = useState(false);
  const [vivaReady, setVivaReady] = useState(loadVivaReady);
  const currentViva = cloudVivaCards[activeVivaIndex];
  const currentIsReady = vivaReady.has(currentViva.id);

  useEffect(() => {
    try {
      localStorage.setItem(vivaReadyKey, JSON.stringify([...vivaReady]));
    } catch (error) {
      console.error("Could not save cloud viva readiness.", error);
    }
  }, [vivaReady]);

  const persist = (next) => {
    setRoles(next);
    try {
      localStorage.setItem(trackerKey, JSON.stringify(next));
    } catch (error) {
      console.error("Could not save career tracker.", error);
    }
  };

  const addRole = () => {
    const role = window.prompt("Role or application to track:");
    if (!role?.trim()) return;
    persist([...roles, { id: `custom-${Date.now()}`, role: role.trim(), type: "CUSTOM", status: "Researching", season: "To be decided" }]);
  };

  const uploadDocument = (type, file) => {
    if (!file) return;
    if (file.size > 1024 * 1024) {
      setDocumentError("Choose a file smaller than 1 MB. Files are stored only in this browser.");
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => setDocumentError("The selected file could not be read.");
    reader.onload = () => {
      const next = { ...documents, [type]: { name: file.name, data: reader.result } };
      try {
        localStorage.setItem(documentsKey, JSON.stringify(next));
        setDocuments(next);
        setDocumentError("");
      } catch (error) {
        console.error("Could not save an application document.", error);
        setDocumentError("The file could not be saved in browser storage.");
      }
    };
    reader.readAsDataURL(file);
  };

  const removeDocument = (type) => {
    const next = { ...documents };
    delete next[type];
    try {
      localStorage.setItem(documentsKey, JSON.stringify(next));
      setDocuments(next);
      setDocumentError("");
    } catch (error) {
      console.error("Could not remove an application document.", error);
      setDocumentError("The file could not be removed from browser storage.");
    }
  };

  const moveViva = (step) => {
    setActiveVivaIndex((index) => (index + step + cloudVivaCards.length) % cloudVivaCards.length);
    setVivaRevealed(false);
  };

  const toggleCurrentVivaReady = () => {
    setVivaReady((current) => {
      const next = new Set(current);
      if (next.has(currentViva.id)) next.delete(currentViva.id);
      else next.add(currentViva.id);
      return next;
    });
  };

  return (
    <PageFrame eyebrow="INTERNSHIPS · PLACEMENTS · CLOUD CAREERS" title="The next chapter." subtitle="Explore cloud career paths, practice the fundamentals, and keep applications and materials organized.">
      <section aria-labelledby="cloud-career-paths-title">
        <div className="section-heading-row" style={{ marginBottom: 18 }}>
          <div><p className="eyebrow">10 DISTINCT CLOUD COMPUTING ROLES</p><h2 id="cloud-career-paths-title" className="section-title">Cloud Career Paths</h2></div>
          <BriefcaseBusiness size={19} color="#f87171" />
        </div>
        <div className="feature-grid">
          {cloudCareerPaths.map((path, index) => <CareerPathCard key={path.id} path={path} index={index} />)}
        </div>
      </section>

      <section className="content-card" aria-labelledby="cloud-viva-title" style={{ marginTop: 44 }}>
        <div className="section-heading-row" style={{ alignItems: "center", marginBottom: 18 }}>
          <div><p className="eyebrow">PRACTICE · RECALL · READINESS</p><h2 id="cloud-viva-title" className="section-title">Cloud Viva &amp; Interview Deck</h2></div>
          <span className="section-aside">{vivaReady.size} / {cloudVivaCards.length} READY</span>
        </div>
        <div className="progress-track" aria-label={`${vivaReady.size} of ${cloudVivaCards.length} questions ready`}><i style={{ width: `${(vivaReady.size / cloudVivaCards.length) * 100}%` }} /></div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, margin: "14px 0" }}>
          <span style={{ color: "#a79b9d", fontSize: 9 }}>CARD {String(activeVivaIndex + 1).padStart(2, "0")} / {String(cloudVivaCards.length).padStart(2, "0")}</span>
          <button type="button" className="button button-quiet" onClick={toggleCurrentVivaReady} aria-pressed={currentIsReady} style={{ minHeight: 33, color: currentIsReady ? "#a3e635" : undefined, borderColor: currentIsReady ? "rgba(163,230,53,.4)" : undefined, fontSize: 9 }}>
            <CheckCircle2 size={14} /> {currentIsReady ? "Ready · review again" : "Mark ready"}
          </button>
        </div>
        <button type="button" className="feature-card" onClick={() => setVivaRevealed((revealed) => !revealed)} aria-pressed={vivaRevealed} aria-label={vivaRevealed ? "Show interview question" : "Reveal interview answer"} style={{ display: "block", width: "100%", minHeight: 190, padding: 24, textAlign: "left", cursor: "pointer", background: "linear-gradient(145deg, #1a1318, #100e11)", borderColor: "rgba(220,38,38,.36)" }}>
          <span className="eyebrow">{vivaRevealed ? "MODEL ANSWER · CLICK TO RETURN" : "INTERVIEW QUESTION · CLICK TO REVEAL"}</span>
          <span style={{ display: "block", marginTop: 13, color: "#f5ebe0", font: "600 clamp(17px, 2.4vw, 23px)/1.5 'Playfair Display', Georgia, serif" }}>{vivaRevealed ? currentViva.answer : currentViva.question}</span>
        </button>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginTop: 14 }}>
          <button type="button" className="button button-quiet" onClick={() => moveViva(-1)}><ArrowLeft size={14} /> Previous</button>
          <button type="button" className="button button-quiet" onClick={() => { setVivaReady(new Set()); setActiveVivaIndex(0); setVivaRevealed(false); }}><RotateCcw size={13} /> Reset deck</button>
          <button type="button" className="button button-primary" onClick={() => moveViva(1)}>Next <ArrowRight size={14} /></button>
        </div>
      </section>

      <section style={{ marginTop: 48 }}>
        <div className="career-banner"><BriefcaseBusiness size={26} /><div><p className="eyebrow">APPLICATION BOARD</p><h2>{roles.length} opportunities on your radar</h2></div><button className="button button-primary" type="button" onClick={addRole}><Plus size={16} /> Add opportunity</button></div>
        <div className="career-layout">
          <section className="content-card applications-card"><div className="section-heading-row"><div><p className="eyebrow">PLACEMENT TRACKER</p><h2 className="section-title">Applications</h2></div><Send size={17} className="muted-icon" /></div>
            <div className="application-list">{roles.map((item) => <article className="application-row" key={item.id}><span className="company-mark">{item.type === "INTERNSHIP" ? "SN" : item.type === "CUSTOM" ? "+" : "27"}</span><div className="application-info"><small>{item.type} · {item.season}</small><strong>{item.role}</strong></div><label className="status-select-label"><span className="sr-only">Application status</span><select value={item.status} onChange={(event) => persist(roles.map((role) => role.id === item.id ? { ...role, status: event.target.value } : role))}><option>Researching</option><option>Preparing</option><option>Applied</option><option>Interviewing</option><option>Offer</option><option>Closed</option></select></label><button type="button" className="icon-action" onClick={() => persist(roles.filter((role) => role.id !== item.id))} aria-label={`Remove ${item.role}`}><Trash2 size={15} /></button></article>)}</div>
          </section>
          <aside className="content-card materials-card"><div className="learning-icon"><FileText /></div><p className="eyebrow">APPLICATION TOOLKIT</p><h2>Resume &amp; cover letters</h2><p>Store working copies in this browser and download them when you need to tailor an application. Files are local to this browser and limited to 1 MB each.</p>
            {documentTypes.map(({ key, label }) => <div className="material-check" key={key}><span>{label}</span><div className="material-file-actions">{documents[key] && <><a href={documents[key].data} download={documents[key].name}>{documents[key].name}</a><button type="button" className="icon-action" onClick={() => removeDocument(key)} aria-label={`Remove ${label}`}><Trash2 size={13} /></button></>}<label className="upload-link">{documents[key] ? "Replace" : "Upload"}<input type="file" accept=".pdf,.doc,.docx,.txt" onChange={(event) => uploadDocument(key, event.target.files?.[0])} /></label></div></div>)}
            {documentError && <p className="document-error" role="alert">{documentError}</p>}
            <a href="mailto:bosubabu.s@mbu.asia?subject=Career%20guidance" className="text-button">Ask for career guidance ↗</a>
          </aside>
        </div>
      </section>
    </PageFrame>
  );
}
