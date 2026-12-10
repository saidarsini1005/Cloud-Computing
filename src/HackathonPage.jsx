import { useState } from "react";
import { CalendarDays, Check, Copy, MapPin, Trophy } from "lucide-react";
import { PageFrame } from "./StrangerProps.jsx";
import { hackathonThemes } from "./cloudExtrasData.js";

const events = [
  { name: "Flipkart GRiD 8.0", track: "AI Track", focus: "Applied AI challenges for real-world commerce and customer experiences.", status: "TRACK SELECTED", icon: "FG" },
  { name: "Adobe University Hackathon 2026", track: "Creative technology", focus: "Prototype meaningful experiences at the intersection of creativity and technology.", status: "2026 EDITION", icon: "AD" },
  { name: "IBM Z Datathon 2026", track: "Data + IBM Z", focus: "Explore enterprise data engineering, analytics, and resilient mainframe systems.", status: "2026 EDITION", icon: "Z" },
  { name: "iQOO City Battles", track: "Team Stack Overloads", focus: "Team Stack Overloads takes on city-based product and technology challenges.", status: "TEAM ENTRY", icon: "IQ" },
  { name: "TECHgium 10th Edition", track: "Innovation challenge", focus: "Develop an industry-ready solution through a structured innovation program.", status: "10TH EDITION", icon: "TG" },
];

export default function HackathonPage() {
  const [activeId, setActiveId] = useState(hackathonThemes[0].id);
  const [checked, setChecked] = useState({});
  const [copyStatus, setCopyStatus] = useState("");
  const activeTheme = hackathonThemes.find((theme) => theme.id === activeId) || hackathonThemes[0];
  const activeChecks = checked[activeTheme.id] || [];

  const chooseTheme = (id) => {
    setActiveId(id);
    setCopyStatus("");
  };
  const toggleChecklistItem = (item) => {
    setChecked((current) => {
      const selected = new Set(current[activeTheme.id] || []);
      if (selected.has(item)) selected.delete(item);
      else selected.add(item);
      return { ...current, [activeTheme.id]: [...selected] };
    });
  };
  const copyBlueprint = async () => {
    const blueprintText = [
      `${activeTheme.code} · ${activeTheme.title}`,
      activeTheme.description,
      "",
      "Architecture blueprint",
      ...activeTheme.blueprint.map((step, index) => `${index + 1}. ${step}`),
      "",
      "Free-tier checklist",
      ...activeTheme.checklist.map((item) => `- ${item}`),
    ].join("\n");
    if (!navigator.clipboard?.writeText) {
      setCopyStatus("Clipboard access is unavailable here. Select the blueprint text below to copy it.");
      return;
    }
    try {
      await navigator.clipboard.writeText(blueprintText);
      setCopyStatus("Blueprint copied to clipboard.");
    } catch (error) {
      console.error("Could not copy the hackathon blueprint.", error);
      setCopyStatus("Copy failed. Select the blueprint text below to copy it.");
    }
  };

  return (
    <PageFrame eyebrow="COMPETITIONS · BUILDS · TEAMWORK" title="Hackathon archive" subtitle="A growing record of the tracks, teams, and ambitious problems worth solving.">
      <div className="hackathon-banner"><Trophy size={28} /><div><span>TEAM LOG · 2026</span><h2>Think fast. Build together. Ship boldly.</h2></div><CalendarDays className="banner-calendar" size={22} /></div>
      <div className="feature-grid">
        {events.map((event, index) => <article className="feature-card hackathon-card" key={event.name}><div className="feature-card-top"><span className="feature-monogram">{event.icon}</span><span className="status-tag">{event.status}</span></div><p className="eyebrow">{event.track}</p><h2>{event.name}</h2><p>{event.focus}</p><div className="feature-meta"><MapPin size={14} /> MBU · DATA SCIENCE</div><span className="feature-index">0{index + 1}</span></article>)}
      </div>

      <section aria-labelledby="theme-picker-title" style={{ marginTop: 50 }}>
        <div style={{ borderBottom: "1px solid rgba(220,38,38,.3)", paddingBottom: 13, marginBottom: 18 }}>
          <p className="eyebrow">CLOUD HACKATHON · IDEA TO DEPLOYMENT</p>
          <h2 id="theme-picker-title" style={{ margin: 0, color: "#f5ebe0", font: "600 25px 'Playfair Display', Georgia, serif" }}>Themes &amp; Architecture Blueprint Picker</h2>
          <p style={{ maxWidth: 680, color: "#a79b9d", fontSize: 11, lineHeight: 1.7, margin: "8px 0 0" }}>Choose a challenge to load its starter architecture and a practical free-tier checklist. Provider limits and pricing change; verify current terms before deploying.</p>
        </div>

        <div className="feature-grid" role="group" aria-label="Cloud hackathon themes" style={{ marginBottom: 20 }}>
          {hackathonThemes.map((theme) => {
            const selected = theme.id === activeTheme.id;
            return (
              <button key={theme.id} type="button" aria-pressed={selected} onClick={() => chooseTheme(theme.id)} style={{ textAlign: "left", cursor: "pointer", color: "#f5ebe0", minHeight: 168, padding: 17, background: selected ? "linear-gradient(145deg, #281116, #151014)" : "linear-gradient(145deg, #171317, #100e11)", border: `1px solid ${selected ? "rgba(234,179,8,.65)" : "rgba(220,38,38,.26)"}`, borderRadius: 7, boxShadow: selected ? "0 0 20px rgba(220,38,38,.12)" : "none" }}>
                <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <span style={{ color: "#eab308", font: "700 9px Cinzel, Georgia, serif", letterSpacing: 1.4 }}>{theme.code} · CLOUD THEME</span>
                  {selected && <Check size={15} color="#eab308" />}
                </span>
                <strong style={{ display: "block", marginTop: 12, font: "600 15px 'Playfair Display', Georgia, serif" }}>{theme.title}</strong>
                <span style={{ display: "block", color: "#a99d9d", marginTop: 7, fontSize: 9, lineHeight: 1.6 }}>{theme.description}</span>
                <span className="tag-list" style={{ display: "flex", marginTop: 11 }}>{theme.tags.map((tag) => <span key={tag}>{tag}</span>)}</span>
              </button>
            );
          })}
        </div>

        <div className="career-layout" style={{ alignItems: "start" }}>
          <section className="content-card" aria-labelledby="blueprint-title">
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 14, flexWrap: "wrap" }}>
              <div><p className="eyebrow">THEME {activeTheme.code} · STACK BLUEPRINT</p><h3 id="blueprint-title" style={{ margin: 0, color: "#f5ebe0", font: "600 19px 'Playfair Display', Georgia, serif" }}>{activeTheme.title}</h3></div>
              <button type="button" className="button button-primary" onClick={copyBlueprint} style={{ minHeight: 34, padding: "0 11px", fontSize: 9 }}><Copy size={14} /> Copy Blueprint</button>
            </div>
            <ol style={{ display: "grid", gap: 9, listStyle: "none", padding: 0, margin: "20px 0 15px" }}>
              {activeTheme.blueprint.map((step, index) => <li key={step} style={{ display: "flex", alignItems: "flex-start", gap: 11, color: "#c5b9b7", fontSize: 10, lineHeight: 1.65 }}><span style={{ flex: "0 0 23px", width: 23, height: 23, display: "grid", placeItems: "center", border: "1px solid rgba(220,38,38,.43)", borderRadius: "50%", color: "#fca5a5", font: "700 8px Cinzel, Georgia, serif" }}>{String(index + 1).padStart(2, "0")}</span>{step}</li>)}
            </ol>
            <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", margin: 0, padding: 12, border: "1px solid rgba(245,235,224,.1)", borderRadius: 5, background: "#0b0a0c", color: "#968b8d", font: "8px/1.7 Consolas, monospace", userSelect: "all" }}>{activeTheme.blueprint.join("\n")}</pre>
            <p role="status" aria-live="polite" style={{ minHeight: 15, color: copyStatus.includes("copied") ? "#a3e635" : "#fca5a5", fontSize: 9, marginBottom: 0 }}>{copyStatus}</p>
          </section>

          <aside className="content-card" aria-labelledby="free-tier-title">
            <p className="eyebrow">COST-AWARE BUILD</p>
            <h3 id="free-tier-title" style={{ margin: 0, color: "#f5ebe0", font: "600 19px 'Playfair Display', Georgia, serif" }}>Free-Tier Checklist</h3>
            <p style={{ color: "#a79b9d", fontSize: 9, lineHeight: 1.65, margin: "8px 0 15px" }}>Free-tier eligibility varies by provider, account age, region, and service. Check current pricing and set a budget alert before creating resources.</p>
            <ul style={{ display: "grid", gap: 12, listStyle: "none", padding: 0, margin: 0 }}>
              {activeTheme.checklist.map((item) => {
                const isChecked = activeChecks.includes(item);
                return <li key={item}><label style={{ display: "flex", alignItems: "flex-start", gap: 9, color: isChecked ? "#877b7e" : "#c2b7b5", fontSize: 9, lineHeight: 1.6, cursor: "pointer" }}><input type="checkbox" checked={isChecked} onChange={() => toggleChecklistItem(item)} style={{ accentColor: "#dc2626", marginTop: 1 }} />{item}</label></li>;
              })}
            </ul>
            <div style={{ marginTop: 18, padding: 10, borderLeft: "2px solid #eab308", background: "rgba(234,179,8,.055)", color: "#a89b90", fontSize: 8, lineHeight: 1.65 }}>Never place cloud credentials in frontend code or public repositories. Use scoped roles and remove demo resources when the event ends.</div>
          </aside>
        </div>
      </section>
    </PageFrame>
  );
}
