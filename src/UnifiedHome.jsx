import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BookOpen, Cloud, Code2, Flame, GraduationCap, Trophy } from "lucide-react";
import { PageFrame, PortalCard, ChristmasLights, UpsideDownVines, WalkieTalkie, CassetteTape, Flashlight } from "./StrangerProps.jsx";

const trackedStats = [
  { label: "Cloud modules", value: "5", key: "cloud-module-completions" },
  { label: "Cloud experiments", value: "12", key: "cloud-experiment-completions" },
  { label: "Language compiler", value: "4", key: "cloud-compiler-languages" },
  { label: "PDF reader pages", value: "77", key: "cloud-reader-pages" },
];

export default function UnifiedHome() {
  const [completed, setCompleted] = useState(0);

  useEffect(() => {
    const refresh = () => {
      try {
        const done = JSON.parse(localStorage.getItem("mbu-cloud-completed-experiments") || "[]");
        setCompleted(Array.isArray(done) ? done.length : 0);
      } catch (error) {
        console.error("Could not read experiment progress.", error);
      }
    };
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);

  return (
    <PageFrame eyebrow="MOHAN BABU UNIVERSITY · DEPT. OF DATA SCIENCE" title="The Upside Down awaits." subtitle="A unified field station for code, cloud systems, research, and everything you're building.">
      <section className="home-hero">
        <div className="hero-art" aria-hidden="true">
          <UpsideDownVines className="hero-vines" />
          <ChristmasLights className="hero-lights" />
          <Flashlight className="hero-flashlight" />
          <WalkieTalkie className="hero-radio" />
          <CassetteTape className="hero-cassette" />
          <span className="hero-orb orb-one" /><span className="hero-orb orb-two" /><span className="hero-orb orb-three" />
        </div>
        <div className="hero-copy">
          <span className="live-tag"><i /> FIELD STATION · DS-2</span>
          <h2>Explore the <em>unknown.</em><br />Build what comes next.</h2>
          <p>Cloud computing, data science, and the projects in between — your semester lives here.</p>
          <a className="button button-primary inline-flex items-center gap-2" href="/cloud-computing"><Cloud size={16} /> Enter Cloud Lab <ArrowUpRight size={16} /></a>
        </div>
        <div className="hero-index">HAWKINS FIELD NOTES <span>NO. 011 / MBU</span></div>
        <a className="scroll-cue" href="#portal"><ArrowDown size={14} /> SCROLL TO EXPLORE</a>
      </section>

      <section className="stats-strip" aria-label="Cloud Computing lab statistics">
        {trackedStats.map((item, index) => (
          <motion.div className="stat-card" key={item.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}>
            <strong>{item.value}</strong><span>{item.label}</span>
            <small>{item.key === "cloud-experiment-completions" ? `${completed} completed` : item.key === "cloud-module-completions" ? "VI semester" : item.key === "cloud-compiler-languages" ? "Python · Java · C++ · Bash" : "Dual-view reader"}</small>
          </motion.div>
        ))}
      </section>

      <section id="portal" className="portal-section">
        <div className="section-heading-row"><div><p className="eyebrow">CHOOSE YOUR TRANSMISSION</p><h2 className="section-title">Portal directory</h2></div><span className="section-aside"><Flame size={15} /> 1986 · HAWKINS, IN</span></div>
        <div className="portal-grid">
          <PortalCard to="/cloud-computing" icon={<Cloud />} eyebrow="VI SEM · 22IT102003" title="Cloud Computing Lab" description="Five modules, twelve hands-on experiments, and a dual-view course reader." meta="OPEN CLOUD LAB" />
          <PortalCard to="https://saidarsini1005.github.io/Data-Science" icon={<BookOpen />} eyebrow="V SEM · DS3L01" title="Data Science Lab" description="Return to the existing Data Science laboratory and its experiment library." meta="OPEN DATA SCIENCE" />
          <PortalCard to="/hackathon" icon={<Trophy />} eyebrow="BUILDS · TRACKS · TEAMS" title="Hackathon" description="Competition tracks, team entries, and a running record of the builds." meta="VIEW HACKATHONS" />
          <PortalCard to="/projects" icon={<Code2 />} eyebrow="SELECTED WORK" title="Projects" description="A portfolio of tools, experiments, and products under construction." meta="EXPLORE PROJECTS" />
          <PortalCard to="/skills-learn" icon={<GraduationCap />} eyebrow="CURRICULUM · CERTIFICATES" title="Skills Learn" description="Track semester coursework, MOOCs, certifications, and prep goals." meta="VIEW LEARNING PATH" />
          <PortalCard to="/careers" icon={<ArrowUpRight />} eyebrow="INTERNSHIPS · PLACEMENTS" title="Careers" description="Application tracker and a home for resumes, cover letters, and next steps." meta="OPEN CAREER BOARD" />
        </div>
      </section>
      <div className="home-progress"><span className="progress-signal" /><span>EXPERIMENTS MARKED COMPLETE</span><strong>{completed} / 12</strong></div>
    </PageFrame>
  );
}
