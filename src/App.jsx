import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./Navbar.jsx";
import UnifiedHome from "./UnifiedHome.jsx";
import CloudComputingLab from "./CloudComputingLab.jsx";
import HackathonPage from "./HackathonPage.jsx";
import ProjectsPage from "./ProjectsPage.jsx";
import SkillsLearnPage from "./SkillsLearnPage.jsx";
import CareersPage from "./CareersPage.jsx";
import { PageFrame } from "./StrangerProps.jsx";

function NotFound() {
  return (
    <PageFrame eyebrow="SIGNAL LOST" title="This path leads nowhere." subtitle="The page you're looking for is outside the known map.">
      <a className="button button-primary" href="/">Return to the portal</a>
    </PageFrame>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <div className="app-shell">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<UnifiedHome />} />
          <Route path="/cloud-computing" element={<CloudComputingLab />} />
          <Route path="/hackathon" element={<HackathonPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/skills-learn" element={<SkillsLearnPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <footer className="site-footer">
        <span>MOHAN BABU UNIVERSITY · SCHOOL OF COMPUTING</span>
        <span>DATA SCIENCE · SECTION DS-2 · TIRUPATI</span>
      </footer>
    </div>
  );
}
