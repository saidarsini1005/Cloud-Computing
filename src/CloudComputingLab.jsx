import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, CircleCheck, Cloud, Database, Network, Server, ShieldCheck } from "lucide-react";
import { PageFrame } from "./StrangerProps.jsx";
import { course, evaluations, experiments, modules, outcomes } from "./cloudComputingData.js";
import DualPdfReader from "./DualPdfReader.jsx";
import MultiLangCompiler from "./MultiLangCompiler.jsx";

const completionKey = "mbu-cloud-completed-experiments";
const icons = [Cloud, Network, ShieldCheck, Server, Database];

function readCompleted() {
  try {
    const stored = JSON.parse(localStorage.getItem(completionKey) || "[]");
    return new Set(Array.isArray(stored) ? stored : []);
  } catch (error) {
    console.error("Could not read cloud experiment progress.", error);
    return new Set();
  }
}

export default function CloudComputingLab() {
  const [openModules, setOpenModules] = useState(() => new Set([1]));
  const [completed, setCompleted] = useState(readCompleted);

  useEffect(() => {
    try {
      localStorage.setItem(completionKey, JSON.stringify([...completed]));
      window.dispatchEvent(new Event("cloud-progress-change"));
    } catch (error) {
      console.error("Could not save cloud experiment progress.", error);
    }
  }, [completed]);

  const toggleCompleted = (id) => {
    setCompleted((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const toggleModule = (id) => setOpenModules((current) => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  });

  return (
    <PageFrame eyebrow="SCHOOL OF COMPUTING · VI SEMESTER" title="Cloud Computing" subtitle="Course hand out, learning modules, course material, and experiential learning.">
      <section className="course-hero">
        <div><span className="course-code">{course.code}</span><h2>Cloud Computing <span>· Digital Lab</span></h2><p>{course.yearSemester}</p></div>
        <div className="course-progress"><strong>{completed.size}<span> / 12</span></strong><small>EXPERIMENTS COMPLETE</small><div className="progress-track"><i style={{ width: `${(completed.size / experiments.length) * 100}%` }} /></div></div>
      </section>

      <section className="content-card handout">
        <div className="section-heading-row"><div><p className="eyebrow">CHO · COURSE HAND OUT</p><h2 className="section-title">Course at a glance</h2></div><span className="course-year">{course.academicYear}</span></div>
        <div className="course-facts">
          {[
            ["Course code", course.code], ["Course title", course.title], ["Credits", course.credits], ["Year & semester", course.yearSemester],
            ["Contact hours", course.contactHours], ["Instructor", course.instructor], ["Email", course.email], ["Date of issue", course.dateOfIssue],
          ].map(([label, value]) => <div className="course-fact" key={label}><span>{label}</span><strong>{label === "Email" ? <a href={`mailto:${value}`}>{value}</a> : value}</strong></div>)}
        </div>
        <div className="course-detail-columns">
          <div><h3>Course outcomes</h3><ol className="outcome-list">{outcomes.map((outcome, index) => <li key={outcome}><b>CO{index + 1}</b><span>{outcome}</span></li>)}</ol></div>
          <div><h3>Evaluation breakdown</h3><div className="evaluation-list">{evaluations.map(({ item, marks }) => <div key={item}><span>{item}</span><strong>{marks}</strong></div>)}</div></div>
        </div>
      </section>

      <section className="modules-section">
        <div className="section-heading-row"><div><p className="eyebrow">COURSE MAP · 45 CONTACT HOURS</p><h2 className="section-title">Five modules</h2></div><span className="section-aside">CO1 — CO5</span></div>
        <div className="module-list">
          {modules.map((module, index) => {
            const Icon = icons[index];
            const isOpen = openModules.has(module.id);
            return (
              <article className={`module-card${isOpen ? " expanded" : ""}`} key={module.id}>
                <button type="button" className="module-trigger" onClick={() => toggleModule(module.id)} aria-expanded={isOpen}>
                  <span className="module-number">{String(module.id).padStart(2, "0")}</span><span className="module-icon"><Icon size={20} /></span>
                  <span className="module-heading"><small>{module.outcome} · {module.periods} PERIODS · PAGES {module.pages[0]}–{module.pages[1]}</small><strong>{module.title}</strong></span>
                  <ChevronDown className={`module-chevron${isOpen ? " rotated" : ""}`} size={18} />
                </button>
                {isOpen && <motion.div className="module-content" initial={{ opacity: 0, rotateX: -7, y: -5 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} transition={{ duration: 0.24, ease: "easeOut" }}><p>{module.summary}</p><ul>{module.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul><a href="#course-reader" className="text-button">Open reader · pages {module.pages[0]}–{module.pages[1]} ↗</a></motion.div>}
              </article>
            );
          })}
        </div>
      </section>

      <DualPdfReader />

      <section className="experiments-section" id="experiments">
        <div className="section-heading-row"><div><p className="eyebrow">HANDS-ON · EXPERIENTIAL LEARNING</p><h2 className="section-title">12 cloud experiments</h2></div><span className="section-aside">{completed.size} / 12 COMPLETE</span></div>
        <div className="experiment-list">
          {experiments.map((experiment) => (
            <details className="experiment-card" key={experiment.id}>
              <summary><span className="experiment-number">{String(experiment.id).padStart(2, "0")}</span><span className="experiment-summary"><small>{experiment.category}</small><strong>{experiment.title}</strong></span>{completed.has(experiment.id) && <CircleCheck className="complete-icon" size={19} />}<ChevronDown className="experiment-chevron" size={18} /></summary>
              <div className="experiment-content">
                <div className="experiment-brief"><div><h3>Overview</h3><p>{experiment.overview}</p></div><div className="architecture"><h3>Architecture flow</h3><ol>{experiment.architecture.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>)}</ol></div></div>
                <label className="completion-control"><input type="checkbox" checked={completed.has(experiment.id)} onChange={() => toggleCompleted(experiment.id)} /><span>Mark completed</span></label>
                <MultiLangCompiler experiment={experiment} />
              </div>
            </details>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}
