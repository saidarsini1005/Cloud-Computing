import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Bookmark, Check, Code2, Database, FlaskConical, ShieldCheck } from "lucide-react";
import { PageFrame } from "./StrangerProps.jsx";
import { cloudProjects } from "./cloudExtrasData.js";

const projectStatesKey = "mbu-cloud-build-project-states-v1";
const tiers = [
  { id: "beginner", title: "🌱 Beginner", detail: "Start with the building blocks · 3 projects" },
  { id: "intermediate", title: "⚙️ Intermediate", detail: "Connect services and automate workflows · 5 projects" },
  { id: "advanced", title: "🚀 Advanced", detail: "Design for scale, resilience, and trust · 4 projects" },
];

const portfolioProjects = [
  { title: "PuraLang", category: "DATA ENGINEERING · FASTAPI", icon: <Code2 />, description: "A data-cleaning domain-specific language paired with a FastAPI cloud engine, designed to turn repeatable preparation steps into readable pipelines.", tags: ["DSL", "Python", "FastAPI", "Cloud"], url: "https://github.com/saidarsini1005" },
  { title: "VeriSpire AI", category: "AI · VERIFICATION", icon: <ShieldCheck />, description: "A multi-agent verification sandbox for examining claims, comparing evidence, and surfacing the reasoning trail behind a result.", tags: ["Multi-agent", "Verification", "AI"], url: "https://github.com/saidarsini1005" },
  { title: "iQOO PREDICT", category: "HACKATHON · MACHINE LEARNING", icon: <FlaskConical />, description: "A predictive analytics build created for the iQOO City Battles challenge by Team Stack Overloads.", tags: ["Prediction", "Analytics", "Team Stack Overloads"], url: "https://github.com/saidarsini1005" },
  { title: "PyJget", category: "PYTHON · OPEN SOURCE", icon: <Database />, description: "A PyPI JSON extraction library for getting structured values from nested JSON data with concise Python workflows.", tags: ["PyPI", "Python", "JSON"], url: "https://pypi.org/search/?q=PyJget" },
  { title: "MBU Data Science Portal", category: "EDUCATION · WEB", icon: <Code2 />, description: "A student-focused lab experience for Data Science coursework, experiments, notes, and practical learning resources.", tags: ["React", "Education", "Data Science"], url: "https://github.com/saidarsini1005/Data-Science" },
];

function readProjectStates() {
  try {
    const saved = JSON.parse(localStorage.getItem(projectStatesKey) || "{}");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
    return Object.fromEntries(
      Object.entries(saved).filter(([, value]) => value === "bookmarked" || value === "built"),
    );
  } catch (error) {
    console.error("Could not read cloud project bookmarks.", error);
    return {};
  }
}

function ProjectCard({ project, state, onToggle }) {
  const isBookmarked = state === "bookmarked";
  const isBuilt = state === "built";
  return (
    <article className="feature-card cloud-project-card" style={{ minHeight: 370, display: "flex", flexDirection: "column", padding: 22 }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
        <span className="status-tag">{project.level} · {project.buildTime}</span>
        <span aria-label={`${project.stack.length} technologies`} style={{ color: "#8f8285", fontSize: 9 }}>{project.stack.length} STACK ITEMS</span>
      </div>
      <h2 style={{ marginTop: 18, fontSize: 18, lineHeight: 1.35 }}>{project.title}</h2>
      <p style={{ minHeight: 58 }}>{project.summary}</p>
      <ul style={{ display: "grid", gap: 8, listStyle: "none", padding: 0, margin: "15px 0", color: "#b9adad", fontSize: 10, lineHeight: 1.55 }}>
        {project.checklist.map((task) => <li key={task} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}><Check size={13} color="#eab308" style={{ flex: "0 0 auto", marginTop: 1 }} />{task}</li>)}
      </ul>
      <div className="tag-list" style={{ marginTop: "auto", paddingTop: 8 }}>{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
      <div style={{ display: "flex", gap: 8, borderTop: "1px solid rgba(245,235,224,.11)", marginTop: 15, paddingTop: 13 }}>
        <button type="button" className="button button-quiet" style={{ minHeight: 33, padding: "0 10px", fontSize: 9, borderColor: isBookmarked ? "rgba(234,179,8,.6)" : undefined, color: isBookmarked ? "#eab308" : undefined }} aria-pressed={isBookmarked} onClick={() => onToggle(project.id, isBookmarked ? null : "bookmarked")}>
          <Bookmark size={13} fill={isBookmarked ? "currentColor" : "none"} /> {isBookmarked ? "Bookmarked" : "Bookmark"}
        </button>
        <button type="button" className="button button-quiet" style={{ minHeight: 33, padding: "0 10px", fontSize: 9, borderColor: isBuilt ? "rgba(74,222,128,.5)" : undefined, color: isBuilt ? "#86efac" : undefined }} aria-pressed={isBuilt} onClick={() => onToggle(project.id, isBuilt ? null : "built")}>
          <Check size={13} /> {isBuilt ? "Built" : "Mark built"}
        </button>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [projectStates, setProjectStates] = useState(readProjectStates);
  const [saveError, setSaveError] = useState("");

  const filters = useMemo(() => ["All", ...new Set(cloudProjects.flatMap((project) => project.stack))], []);
  const visibleProjects = useMemo(
    () => cloudProjects.filter((project) => activeFilter === "All" || project.stack.includes(activeFilter)),
    [activeFilter],
  );

  useEffect(() => {
    try {
      localStorage.setItem(projectStatesKey, JSON.stringify(projectStates));
      setSaveError("");
    } catch (error) {
      console.error("Could not save cloud project bookmarks.", error);
      setSaveError("Your project status could not be saved in this browser.");
    }
  }, [projectStates]);

  const setProjectState = (id, value) => {
    setProjectStates((current) => {
      const next = { ...current };
      if (value) next[id] = value;
      else delete next[id];
      return next;
    });
  };
  const builtCount = Object.values(projectStates).filter((value) => value === "built").length;

  return (
    <PageFrame eyebrow="SELECTED WORK · CLOUD PROJECT STUDIO" title="Build your cloud skills." subtitle="Twelve practical builds, tiered from first bucket to multi-region architecture. Pick a stack, follow the checklist, and keep your progress close.">
      <section className="content-card" style={{ marginBottom: 22, padding: "18px 22px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <div><p className="eyebrow" style={{ marginBottom: 5 }}>PROJECT TRACKER</p><strong style={{ font: "600 16px 'Playfair Display', Georgia, serif" }}>{builtCount} / 12 builds marked complete</strong></div>
          <span style={{ color: "#9b8e91", fontSize: 10 }}>Bookmarks and built status save in this browser.</span>
        </div>
      </section>

      <section aria-label="Filter cloud projects" style={{ marginBottom: 30 }}>
        <p className="eyebrow" style={{ marginBottom: 10 }}>FILTER BY TECHNOLOGY</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
          {filters.map((filter) => <button key={filter} type="button" className="button button-quiet" aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)} style={{ minHeight: 31, padding: "0 10px", fontSize: 9, borderColor: activeFilter === filter ? "rgba(234,179,8,.55)" : undefined, color: activeFilter === filter ? "#fcd34d" : undefined }}>{filter}</button>)}
        </div>
      </section>

      {tiers.map((tier) => {
        const tierProjects = visibleProjects.filter((project) => project.tier === tier.id);
        if (!tierProjects.length) return null;
        return (
          <section key={tier.id} style={{ marginBottom: 38 }}>
            <div style={{ borderBottom: "1px solid rgba(220,38,38,.3)", paddingBottom: 12, marginBottom: 15 }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                <h2 style={{ margin: 0, color: "#f5ebe0", font: "600 23px 'Playfair Display', Georgia, serif" }}>{tier.title}</h2>
                <span style={{ color: "#94878b", font: "700 8px Cinzel, Georgia, serif", letterSpacing: 1 }}>{tier.detail}</span>
              </div>
            </div>
            <div className="feature-grid">{tierProjects.map((project) => <ProjectCard key={project.id} project={project} state={projectStates[project.id]} onToggle={setProjectState} />)}</div>
          </section>
        );
      })}
      {saveError && <p role="alert" style={{ color: "#fca5a5", fontSize: 11 }}>{saveError}</p>}

      <section style={{ marginTop: 48 }}>
        <div style={{ borderBottom: "1px solid rgba(220,38,38,.3)", paddingBottom: 12, marginBottom: 15 }}>
          <p className="eyebrow">PORTFOLIO WORK</p>
          <h2 style={{ margin: 0, color: "#f5ebe0", font: "600 23px 'Playfair Display', Georgia, serif" }}>Selected work</h2>
        </div>
        <div className="feature-grid project-grid">
          {portfolioProjects.map((project, index) => <article className="feature-card project-card" key={project.title}><div className="project-icon">{project.icon}</div><p className="eyebrow">{project.category}</p><h2>{project.title}</h2><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a className="project-link" href={project.url} target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={15} /></a><span className="feature-index">0{index + 1}</span></article>)}
        </div>
      </section>
    </PageFrame>
  );
}
