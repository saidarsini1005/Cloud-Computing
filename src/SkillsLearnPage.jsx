import { useEffect, useMemo, useState } from "react";
import {
  BookOpenCheck,
  Check,
  Cloud,
  CloudCog,
  Database,
  GraduationCap,
  MonitorPlay,
  Network,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { PageFrame } from "./StrangerProps.jsx";
import { cloudProviderServices, cloudSkillTracks } from "./cloudExtrasData.js";

const curriculumTracks = [
  { title: "VI Semester · Core subjects", icon: <GraduationCap />, items: ["Cloud Computing · 22IT102003", "Data Science elective coursework", "Department seminars and experiential learning"] },
  { title: "MOOCs · Skill development", icon: <MonitorPlay />, items: ["Web Analytics", "Introduction to Ethical Hacking", "AI for Robotics"] },
  { title: "Coursera · Computer science", icon: <BookOpenCheck />, items: ["Cloud Computing Concepts: Part 1", "Cloud Computing Concepts: Part 2", "Distributed Programming in Java"] },
  { title: "Career prep · Certifications", icon: <Check />, items: ["ServiceNow learning and certification prep", "Guidewire learning path", "Generative AI foundations and interview preparation"] },
];

const progressKey = "mbu-skills-learning-progress";
const masteryKey = "mbu-cloud-skills-mastery-v1";
const allCurriculumItems = curriculumTracks.flatMap((track) => track.items);
const cloudSkillIds = cloudSkillTracks.map((track) => track.id);
const skillIcons = [Cloud, Server, Terminal, Network, CloudCog, Database, Cloud, ShieldCheck, BookOpenCheck, Check];
const totalLearningItems = allCurriculumItems.length + cloudSkillTracks.length;

function readProgress(key, allowedValues) {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || "[]");
    if (!Array.isArray(stored)) return new Set();
    return new Set(stored.filter((value) => typeof value === "string" && allowedValues.includes(value)));
  } catch (error) {
    console.error(`Could not read saved progress for ${key}.`, error);
    return new Set();
  }
}

export default function SkillsLearnPage() {
  const [done, setDone] = useState(() => readProgress(progressKey, allCurriculumItems));
  const [mastered, setMastered] = useState(() => readProgress(masteryKey, cloudSkillIds));
  const completedCount = done.size + mastered.size;
  const progressPercent = useMemo(() => (completedCount / totalLearningItems) * 100, [completedCount]);

  useEffect(() => {
    try {
      localStorage.setItem(progressKey, JSON.stringify([...done]));
    } catch (error) {
      console.error("Could not save curriculum progress.", error);
    }
  }, [done]);

  useEffect(() => {
    try {
      localStorage.setItem(masteryKey, JSON.stringify([...mastered]));
    } catch (error) {
      console.error("Could not save cloud skill mastery progress.", error);
    }
  }, [mastered]);

  const toggleCurriculumItem = (item) => {
    setDone((current) => {
      const next = new Set(current);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      return next;
    });
  };

  const toggleMastery = (id) => {
    setMastered((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <PageFrame eyebrow="CURRICULUM · CLOUD ENGINEERING · CERTIFICATIONS" title="Build cloud fluency." subtitle="A structured map from cloud fundamentals to production architecture, with a service comparator and persistent mastery tracking.">
      <div className="learning-progress">
        <span>LEARNING &amp; MASTERY</span>
        <strong>{completedCount} / {totalLearningItems} items complete</strong>
        <div className="progress-track"><i style={{ width: `${progressPercent}%` }} /></div>
      </div>

      <section className="content-card" style={{ marginBottom: 25 }}>
        <div className="section-heading-row" style={{ alignItems: "center", marginBottom: 14 }}>
          <div><p className="eyebrow">AWS · AZURE · GOOGLE CLOUD</p><h2 className="section-title">Cloud Provider Service Comparator</h2></div>
          <Cloud size={20} color="#f87171" />
        </div>
        <p style={{ margin: "0 0 15px", color: "#a79b9d", fontSize: 10, lineHeight: 1.65 }}>Comparable managed services have different limits, pricing, and configuration models. Use this map to orient your study, then verify the current provider documentation.</p>
        <div className="table-wrap" style={{ marginTop: 0 }}>
          <table>
            <thead><tr><th>Service area</th><th>AWS</th><th>Microsoft Azure</th><th>Google Cloud</th></tr></thead>
            <tbody>{cloudProviderServices.map((service) => <tr key={service.area}><td>{service.area}</td><td>{service.aws}</td><td>{service.azure}</td><td>{service.gcp}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="cloud-skill-tracks-title" style={{ marginBottom: 45 }}>
        <div className="section-heading-row" style={{ marginBottom: 17 }}>
          <div><p className="eyebrow">10 TRACKS · FOUNDATIONS TO FINOPS</p><h2 id="cloud-skill-tracks-title" className="section-title">Core Cloud Skills Matrix</h2></div>
          <span className="section-aside">{mastered.size} / {cloudSkillTracks.length} MASTERED</span>
        </div>
        <div className="learning-grid">
          {cloudSkillTracks.map((track, index) => {
            const Icon = skillIcons[index];
            const isMastered = mastered.has(track.id);
            return (
              <article className="content-card learning-card" key={track.id} style={{ display: "flex", flexDirection: "column" }}>
                <div className="learning-card-head">
                  <span className="learning-icon"><Icon size={18} /></span>
                  <div style={{ flex: 1 }}><p className="eyebrow">CLOUD SKILL {String(index + 1).padStart(2, "0")}</p><h2>{track.title}</h2></div>
                </div>
                <ul style={{ display: "grid", gap: 9, marginBottom: 17 }}>
                  {track.concepts.map((concept) => <li key={concept} style={{ color: "#b4a9a9", fontSize: 10, lineHeight: 1.6, paddingLeft: 2 }}>{concept}</li>)}
                </ul>
                <button type="button" className={`button ${isMastered ? "button-primary" : "button-quiet"}`} aria-pressed={isMastered} onClick={() => toggleMastery(track.id)} style={{ minHeight: 34, width: "100%", marginTop: "auto", fontSize: 9 }}>
                  <Check size={14} /> {isMastered ? "Mastered · click to revisit" : "Mark track mastered"}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="semester-learning-title">
        <div className="section-heading-row" style={{ marginBottom: 17 }}>
          <div><p className="eyebrow">SEMESTER · ONLINE COURSES · PREPARATION</p><h2 id="semester-learning-title" className="section-title">Coursework &amp; certifications</h2></div>
        </div>
        <div className="learning-grid">
          {curriculumTracks.map((track) => <section className="content-card learning-card" key={track.title}><div className="learning-card-head"><span className="learning-icon">{track.icon}</span><div><p className="eyebrow">LEARNING PATH</p><h2>{track.title}</h2></div></div><ul>{track.items.map((item) => <li key={item}><label><input type="checkbox" checked={done.has(item)} onChange={() => toggleCurriculumItem(item)} /><span className="custom-check"><Check size={12} /></span><span>{item}</span></label></li>)}</ul></section>)}
        </div>
      </section>
    </PageFrame>
  );
}
