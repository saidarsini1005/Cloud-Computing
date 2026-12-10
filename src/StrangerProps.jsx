import { motion } from "framer-motion";

export function ChristmasLights({ className = "" }) {
  const colors = ["#ef4444", "#eab308", "#22c55e", "#60a5fa", "#fb923c", "#e879f9"];
  return (
    <svg className={className} viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 10C160 65 270 3 430 35S700 76 835 31 1045 3 1200 41" fill="none" stroke="#77717a" strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => {
        const x = 35 + i * 102;
        const y = 18 + (i % 3) * 13;
        return <g key={x} className="light-string"><path d={`M${x} ${y}v12`} stroke="#9b929b" /><ellipse cx={x} cy={y + 22} rx="5" ry="8" fill={colors[i % colors.length]} /></g>;
      })}
    </svg>
  );
}

export function UpsideDownVines({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 500 500" fill="none" aria-hidden="true">
      <g stroke="#7f1d2d" strokeWidth="3" strokeLinecap="round">
        <path d="M10 0c52 55-20 84 30 134s-13 82 24 126-8 91 33 130-4 74 28 110" />
        <path d="M490 0c-52 55 20 84-30 134s13 82-24 126 8 91-33 130 4 74-28 110" />
        <path d="M40 134c45-4 42-38 62-59m-38 185c44-26 57-3 81 20m-48 110c45-25 64-7 86 13m307-269c-45-4-42-38-62-59m38 185c-44-26-57-3-81 20m48 110c-45-25-64-7-86 13" />
      </g>
      <g fill="#dc2626" opacity=".8"><circle cx="42" cy="138" r="4" /><circle cx="458" cy="138" r="4" /><circle cx="115" cy="379" r="3" /><circle cx="385" cy="379" r="3" /></g>
    </svg>
  );
}

export function WalkieTalkie({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 100 150" fill="none" aria-hidden="true">
      <path d="m49 35 19-30" stroke="#c4b5a5" strokeWidth="3" strokeLinecap="round" />
      <rect x="17" y="34" width="65" height="104" rx="9" fill="#17161a" stroke="#a8a29e" strokeWidth="2" />
      <rect x="26" y="47" width="33" height="24" rx="3" fill="#102c31" stroke="#67e8f9" />
      <path d="M30 65v-7h4v7m4 0V53h4v12m4 0v-6h4v6m4 0v-9h3v9" stroke="#86efac" strokeWidth="2" />
      <circle cx="69" cy="54" r="6" fill="#292524" stroke="#eab308" />
      {[82, 91, 100, 109].map((y) => <path key={y} d={`M28 ${y}h42`} stroke="#78716c" strokeWidth="2" />)}
      <circle cx="36" cy="123" r="4" fill="#ef4444" /><circle cx="50" cy="123" r="4" fill="#eab308" /><circle cx="64" cy="123" r="4" fill="#60a5fa" />
    </svg>
  );
}

export function CassetteTape({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 150 100" fill="none" aria-hidden="true">
      <g transform="rotate(-8 75 50)">
        <rect x="7" y="13" width="136" height="74" rx="8" fill="#28252b" stroke="#c4b5a5" strokeWidth="2" />
        <rect x="17" y="20" width="116" height="14" rx="3" fill="#8b6a36" />
        <circle cx="48" cy="55" r="16" fill="#111" stroke="#a8a29e" strokeWidth="2" /><circle cx="48" cy="55" r="5" fill="#78716c" />
        <circle cx="102" cy="55" r="16" fill="#111" stroke="#a8a29e" strokeWidth="2" /><circle cx="102" cy="55" r="5" fill="#78716c" />
        <path d="M59 73h32l-7 9H66Z" fill="#09090b" stroke="#c4b5a5" />
      </g>
    </svg>
  );
}

export function Flashlight({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 260 170" fill="none" aria-hidden="true">
      <defs><radialGradient id="beam"><stop stopColor="#fef3c7" stopOpacity=".5" /><stop offset="1" stopColor="#f59e0b" stopOpacity="0" /></radialGradient></defs>
      <path d="m91 50 165 27-85 91-97-89Z" fill="url(#beam)" />
      <g transform="rotate(32 76 49)">
        <rect x="24" y="34" width="110" height="27" rx="11" fill="#292524" stroke="#a8a29e" strokeWidth="2" />
        <path d="M30 37v21m8-21v21m62-21v21m8-21v21" stroke="#57534e" strokeWidth="3" />
        <path d="M12 30h18v36H12L5 59V38Z" fill="#44403c" stroke="#d6d3d1" strokeWidth="2" />
        <ellipse cx="9" cy="48" rx="5" ry="13" fill="#fde68a" stroke="#f59e0b" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function PortalCard({ to, icon, eyebrow, title, description, meta }) {
  return (
    <motion.a className="portal-card" href={to} whileHover={{ y: -7, scale: 1.015 }} whileTap={{ scale: 0.985 }}>
      <span className="portal-card-icon">{icon}</span>
      <span className="portal-card-eyebrow">{eyebrow}</span>
      <span className="portal-card-title">{title}</span>
      <span className="portal-card-description">{description}</span>
      <span className="portal-card-meta">{meta}<span aria-hidden="true"> ↗</span></span>
    </motion.a>
  );
}

export function PageFrame({ eyebrow, title, subtitle, children }) {
  return (
    <motion.main className="page-wrap relative z-0" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
      <header className="page-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </header>
      {children}
    </motion.main>
  );
}
