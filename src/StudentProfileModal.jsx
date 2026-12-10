import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, X } from "lucide-react";

const profileKey = "mbu_ds_student_profile_v2";
const ownerModeKey = "mbu_ds_profile_owner_mode";
const defaultProfile = {
  name: "Sai Darsini S",
  program: "III B.Tech CSE - Data Science",
  section: "DS-2",
  university: "Mohan Babu University, Tirupati",
  github: "saidarsini1005",
};

function readProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(profileKey) || "null");
    return saved && typeof saved === "object" ? { ...defaultProfile, ...saved } : defaultProfile;
  } catch (error) {
    console.error("Could not read the saved student profile.", error);
    return defaultProfile;
  }
}

function readOwnerMode() {
  try {
    return localStorage.getItem(ownerModeKey) === "true";
  } catch (error) {
    console.error("Could not read profile edit permission.", error);
    return false;
  }
}

export default function StudentProfileModal({ isOpen, onClose }) {
  const [profile, setProfile] = useState(readProfile);
  const [editing, setEditing] = useState(false);
  const [ownerMode, setOwnerMode] = useState(readOwnerMode);
  const [draft, setDraft] = useState(profile);

  useEffect(() => {
    if (isOpen) {
      setProfile(readProfile());
      setDraft(readProfile());
    } else {
      setEditing(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const save = (event) => {
    event.preventDefault();
    const normalized = Object.fromEntries(Object.entries(draft).map(([key, value]) => [key, value.trim()]));
    try {
      localStorage.setItem(profileKey, JSON.stringify(normalized));
      setProfile(normalized);
      setDraft(normalized);
      setEditing(false);
    } catch (error) {
      console.error("Could not save the student profile.", error);
      window.alert("The profile could not be saved in this browser. Check storage permissions and try again.");
    }
  };

  const update = (key, value) => setDraft((current) => ({ ...current, [key]: value }));
  const toggleOwnerMode = () => {
    const next = !ownerMode;
    try {
      localStorage.setItem(ownerModeKey, String(next));
      setOwnerMode(next);
    } catch (error) {
      console.error("Could not save profile edit permission.", error);
      window.alert("The profile edit permission could not be saved in this browser.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
          <motion.section className="profile-modal" role="dialog" aria-modal="true" aria-labelledby="student-profile-title" initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.2 }}>
            <button type="button" className="modal-close" onClick={onClose} aria-label="Close profile"><X size={18} /></button>
            <div className="profile-avatar">SD</div>
            <p className="eyebrow">HAWKINS LABS · STUDENT FILE</p>
            <h2 id="student-profile-title">{profile.name}</h2>
            {editing ? (
              <form className="profile-edit-form" onSubmit={save}>
                {[
                  ["name", "Student name"],
                  ["program", "Program"],
                  ["section", "Section"],
                  ["university", "University"],
                  ["github", "GitHub username"],
                ].map(([key, label]) => <label key={key}>{label}<input required value={draft[key] || ""} onChange={(event) => update(key, event.target.value)} /></label>)}
                <div className="modal-actions"><button type="button" className="button button-quiet" onClick={() => setEditing(false)}>Cancel</button><button type="submit" className="button button-primary">Save profile</button></div>
              </form>
            ) : (
              <>
                <p className="profile-program">{profile.program}</p>
                <dl className="profile-details">
                  <div><dt>Section</dt><dd>{profile.section}</dd></div>
                  <div><dt>Campus</dt><dd>{profile.university}</dd></div>
                </dl>
                <a className="profile-github" href={`https://github.com/${encodeURIComponent(profile.github)}`} target="_blank" rel="noreferrer"><Github size={17} /> @{profile.github}</a>
                <div className="owner-tools">
                  <button type="button" className="text-button" onClick={toggleOwnerMode}>{ownerMode ? "Lock profile editor" : "Owner access"}</button>
                  {ownerMode && <p className="owner-note">This static portal stores profile edits in this browser. Owner mode is a local UI gate, not secure authentication.</p>}
                  {ownerMode && <button type="button" className="button button-quiet" onClick={() => { setDraft(profile); setEditing(true); }}>Edit profile</button>}
                </div>
              </>
            )}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
