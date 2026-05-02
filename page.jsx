'use client';

import { useState, useEffect, useRef } from "react";

// ── DESIGN TOKENS ─────────────────────────────────────────────────────────────
const C = {
  primary:        "#6760f9",
  primaryHover:   "#5a53e0",
  primarySurface: "#eff2fe",
  textBase:       "#040711",
  textSecondary:  "#656975",
  textDisabled:   "#9fa2ab",
  white:          "#ffffff",
  bg0:            "#ffffff",
  bg05:           "#fbfbfb",
  bg1:            "#f6f6f7",
  bg2:            "#f2f2f2",
  bg3:            "#ebebed",
  borderT0:       "rgba(0,0,0,0.05)",
  borderT1:       "rgba(0,0,0,0.10)",
  borderT2:       "rgba(0,0,0,0.20)",
  solidBorder1:   "#d6d8db",
  quoted:         "#ef9536",
  newClient:      "#49a08a",
  imported:       "#3382f4",
  sold:           "#5353f0",
  followUpBg:     "#f8d2e0",
  lost:           "#b7b5b5",
  errorRed:       "#ef4444",
  successGreen:   "#10b981",
  infoBlue:       "#3b82f6",
};

const FONT = { fontFamily: "Inter, -apple-system, sans-serif" };

// ── NAV ICONS ─────────────────────────────────────────────────────────────────
const NavIcons = {
  search: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M12.976 12.976L16.606 16.606M8.957 14.642C12.096 14.642 14.641 12.096 14.641 8.957C14.641 5.818 12.096 3.272 8.957 3.272C5.817 3.272 3.272 5.818 3.272 8.957C3.272 12.096 5.817 14.642 8.957 14.642Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  bell: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M5.333 14.167V8.333C5.333 5.572 7.239 3.25 10 3.25C12.761 3.25 14.667 5.572 14.667 8.333V14.167M3.333 14.167H16.667M11.667 14.167V14.833C11.667 15.6 10.92 16.25 10 16.25C9.08 16.25 8.333 15.6 8.333 14.833V14.167" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  globe: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2.5C5.858 2.5 2.5 5.858 2.5 10C2.5 14.142 5.858 17.5 10 17.5C14.142 17.5 17.5 14.142 17.5 10C17.5 5.858 14.142 2.5 10 2.5Z" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M10 2.5C7.929 4.833 6.667 7.292 6.667 10C6.667 12.708 7.929 15.167 10 17.5M10 2.5C12.071 4.833 13.333 7.292 13.333 10C13.333 12.708 12.071 15.167 10 17.5M2.5 10H17.5" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  ),
  clients: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="7.917" cy="7.083" r="2.917" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M13.587 5.583C14.433 6.094 15 7.023 15 8.083C15 9.144 14.433 10.073 13.587 10.583" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M1.667 18.333V17.833C1.667 15.533 3.7 13.667 7 13.667H9C12.3 13.667 14.333 15.533 14.333 17.833V18.333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M18.333 18.333V17.833C18.333 15.966 17.167 14.367 15.417 13.697" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  analytics: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M2.542 13.48L7.108 8.995L9.575 11.292L12.591 8.729L14.271 10.322" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M2.5 5.813V9.094M17.5 5.813V12.74C17.5 13.344 16.996 13.833 16.375 13.833H5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M17.5 3.26C17.5 2.656 16.996 2.167 16.375 2.167H3.625C3.004 2.167 2.5 2.656 2.5 3.26V6.542H17.5V3.26Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  forms: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M14.101 16.5V2.625C14.101 2.004 13.6 1.5 12.982 1.5H4.035C3.417 1.5 2.917 2.004 2.917 2.625V15.375C2.917 15.996 3.417 16.5 4.035 16.5H14.101Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M14.101 16.5H15.965C16.583 16.5 17.083 15.996 17.083 15.375V9C17.083 8.586 16.75 8.25 16.338 8.25H14.847C14.435 8.25 14.101 8.586 14.101 9V16.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5.154 4.5H8.136M5.154 7.125H9.627" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  integrations: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M15.598 14.25C17.031 12.837 17.917 10.884 17.917 8.727C17.917 4.414 14.372 0.917 10 0.917C5.628 0.917 2.083 4.414 2.083 8.727C2.083 10.884 2.969 12.837 4.402 14.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M10 1.289V2.776M15.597 3.945L14.425 4.881M16.983 9.929L15.513 9.595M3.017 9.929L4.486 9.595M4.404 3.945L5.575 4.881" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12.374 6.786C12.374 6.786 11.157 10.171 10.578 10.762C9.999 11.353 9.045 11.369 8.446 10.799C7.847 10.228 7.83 9.286 8.409 8.695C8.987 8.104 12.374 6.786 12.374 6.786Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  documents: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4.167 2.5H15.833C16.294 2.5 16.667 2.873 16.667 3.333V16.667C16.667 17.127 16.294 17.5 15.833 17.5H4.167C3.706 17.5 3.333 17.127 3.333 16.667V3.333C3.333 2.873 3.706 2.5 4.167 2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6.667 2.5H10.417V9.167L8.542 7.5L6.667 9.167V2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M6.667 12.5H10.833M6.667 15H13.333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  agreements: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M6.667 10L9.167 12.5L14.167 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 18.333C14.602 18.333 18.333 14.602 18.333 10C18.333 5.398 14.602 1.667 10 1.667C5.398 1.667 1.667 5.398 1.667 10C1.667 14.602 5.398 18.333 10 18.333Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  settings: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M7.618 17.988C6.222 17.572 4.979 16.801 3.995 15.778C4.362 15.343 4.583 14.781 4.583 14.167C4.583 12.786 3.464 11.667 2.083 11.667C1.999 11.667 1.917 11.671 1.836 11.679C1.725 11.137 1.667 10.575 1.667 10C1.667 9.129 1.8 8.289 2.048 7.5C2.06 7.5 2.071 7.5 2.083 7.5C3.464 7.5 4.583 6.381 4.583 5C4.583 4.604 4.491 4.229 4.327 3.896C5.291 3 6.467 2.329 7.772 1.968C8.185 2.778 9.028 3.333 10 3.333C10.972 3.333 11.815 2.778 12.228 1.968C13.533 2.329 14.709 3 15.673 3.896C15.509 4.229 15.417 4.604 15.417 5C15.417 6.381 16.536 7.5 17.917 7.5C17.928 7.5 17.94 7.5 17.952 7.5C18.2 8.289 18.333 9.129 18.333 10C18.333 10.575 18.275 11.137 18.164 11.679C18.083 11.671 18 11.667 17.917 11.667C16.536 11.667 15.417 12.786 15.417 14.167C15.417 14.781 15.638 15.343 16.005 15.778C15.021 16.801 13.778 17.572 12.382 17.988C12.059 16.98 11.115 16.25 10 16.25C8.885 16.25 7.94 16.98 7.618 17.988Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M10 12.917C11.611 12.917 12.917 11.611 12.917 10C12.917 8.389 11.611 7.083 10 7.083C8.389 7.083 7.083 8.389 7.083 10C7.083 11.611 8.389 12.917 10 12.917Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
};

const STATUS_STYLE = {
  "New Client": { bg: C.newClient, color: C.white },
};

// ── FORM SECTIONS DATA ────────────────────────────────────────────────────────
const INITIAL_SECTIONS = [
  {
    id: "s1",
    name: "Personal Information",
    order: 1,
    fields: [
      { id: "f1", label: "Full Name", placeholder: "John Smith", type: "text" },
      { id: "f2", label: "Date of Birth", placeholder: "MM/DD/YYYY", type: "date" },
      { id: "f3", label: "Email Address", placeholder: "john@example.com", type: "email" },
      { id: "f4", label: "Phone Number", placeholder: "(555) 123-4567", type: "tel" },
      { id: "f5", label: "Current Address", placeholder: "123 Main St, City, State, ZIP", type: "text" },
    ]
  },
  {
    id: "s2",
    name: "Vehicle Information",
    order: 2,
    fields: [
      { id: "f6", label: "Vehicle Year", placeholder: "2020", type: "number" },
      { id: "f7", label: "Vehicle Make", placeholder: "Toyota", type: "text" },
      { id: "f8", label: "Vehicle Model", placeholder: "Camry", type: "text" },
      { id: "f9", label: "VIN", placeholder: "1HGBH41JXMN109186", type: "text" },
      { id: "f10", label: "Annual Mileage", placeholder: "12,000", type: "number" },
      { id: "f11", label: "Primary Use", placeholder: "Select", type: "select", options: ["Commute", "Business", "Pleasure"] },
    ]
  },
  {
    id: "s3",
    name: "Coverage Details",
    order: 3,
    fields: [
      { id: "f12", label: "Current Insurance Provider", placeholder: "State Farm", type: "text" },
      { id: "f13", label: "Current Policy Expiration", placeholder: "MM/DD/YYYY", type: "date" },
      { id: "f14", label: "Desired Coverage Level", placeholder: "Select", type: "select", options: ["Basic", "Standard", "Premium"] },
      { id: "f15", label: "Additional Drivers", placeholder: "Names and relationships", type: "textarea" },
    ]
  },
];

// ── AVATAR ────────────────────────────────────────────────────────────────────
const PALETTE = [
  { bg: "#eff2fe", fg: "#6760f9" },
  { bg: "#e4fbe8", fg: "#3c7f3f" },
  { bg: "#cefafe", fg: "#007595" },
  { bg: "#f8e4e2", fg: "#cc311a" },
  { bg: "#fbf4cb", fg: "#a85701" },
  { bg: "#f2f2f2", fg: "#656975" },
];
const initials = (n) => n.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase();
const Avatar = ({ name, size = 24 }) => {
  const { bg, fg } = PALETTE[name.charCodeAt(0) % PALETTE.length];
  return (
    <span style={{ width: size, height: size, borderRadius: "50%", background: bg, color: fg, fontSize: size * 0.38, fontWeight: 600, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, ...FONT }}>
      {initials(name)}
    </span>
  );
};

// ── COMPONENTS ────────────────────────────────────────────────────────────────
const Toast = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 2000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div style={{ position: "fixed", top: 24, right: 24, zIndex: 2000, background: C.white, borderRadius: 10, boxShadow: "0 10px 40px rgba(0,0,0,0.15)", border: `1px solid ${C.borderT1}`, padding: "16px 20px", display: "flex", alignItems: "center", gap: 12, animation: "slideIn 0.3s ease" }}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="9" fill={C.successGreen + "20"} stroke={C.successGreen} strokeWidth="1.5"/>
        <path d="M6 10l2.5 2.5L14 7" stroke={C.successGreen} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <span style={{ fontSize: 15, fontWeight: 500, color: C.textBase, ...FONT }}>{message}</span>
    </div>
  );
};

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [modalOpen, setModalOpen] = useState(true);
  const [modalStep, setModalStep] = useState(1);
  
  // Form data
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [sections, setSections] = useState(INITIAL_SECTIONS);
  const [primaryColor, setPrimaryColor] = useState("#6760f9");
  const [secondaryColor, setSecondaryColor] = useState("#f8fafc");
  const [welcomeMessage, setWelcomeMessage] = useState("Welcome! Please fill out this form to get your personal auto insurance quote.");
  const [poweredByXilo, setPoweredByXilo] = useState(true);
  const [clientEmail, setClientEmail] = useState("");
  const [sendCopyToMe, setSendCopyToMe] = useState(false);
  const [expandWhat, setExpandWhat] = useState(false);

  // Clients table
  const [clients, setClients] = useState([]);
  const [showBanner, setShowBanner] = useState(false);
  
  // Toast
  const [showToast, setShowToast] = useState(false);

  const handleSendForm = () => {
    const displayEmail = clientEmail || "client@example.com";
    const newClient = {
      id: Date.now(),
      name: "Mike Johnson",
      email: displayEmail,
      status: "New Client",
      date: new Date().toLocaleDateString()
    };
    
    setModalOpen(false);
    setShowToast(true);
    
    setTimeout(() => {
      setClients([newClient]);
      setShowBanner(true);
    }, 500);
  };

  const deleteField = (sectionId, fieldId) => {
    setSections(sections.map(s => 
      s.id === sectionId 
        ? { ...s, fields: s.fields.filter(f => f.id !== fieldId) }
        : s
    ));
  };

  const deleteSection = (sectionId) => {
    setSections(sections.filter(s => s.id !== sectionId));
  };

  // ── SIDEBAR ───────────────────────────────────────────────────────────────
  const Sidebar = () => (
    <aside style={{ width: 48, minWidth: 48, background: "#EBEBED", borderRight: `1px solid ${C.borderT1}`, display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0, zIndex: 20 }}>
      <div style={{ padding: "12px 0", display: "flex", justifyContent: "center", width: "100%" }}>
        <div style={{ width: 24, height: 24, borderRadius: 6, background: C.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: C.white, fontWeight: 700, fontSize: 14, ...FONT }}>X</span>
        </div>
      </div>

      <div style={{ width: "100%", padding: "4px 8px 8px", borderBottom: `1px solid ${C.borderT1}`, display: "flex", flexDirection: "column", gap: 2 }}>
        <button style={{ padding: "6px", borderRadius: 8, border: `1px solid ${C.borderT1}`, background: C.white, boxShadow: "0 2px 3px rgba(0,0,0,0.03)", display: "flex", justifyContent: "center", cursor: "pointer", color: C.textBase }}>
          {NavIcons.search}
        </button>
        <button style={{ padding: "6px", borderRadius: 8, border: "none", background: "transparent", display: "flex", justifyContent: "center", cursor: "pointer", color: C.textSecondary, position: "relative" }}>
          {NavIcons.bell}
        </button>
      </div>

      <div style={{ width: "100%", padding: "8px", borderBottom: `1px solid ${C.borderT1}` }}>
        <button style={{ padding: "6px", borderRadius: 8, border: "none", background: "transparent", display: "flex", justifyContent: "center", cursor: "pointer", color: C.textSecondary, width: "100%" }}>
          {NavIcons.globe}
        </button>
      </div>

      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2, padding: "8px 6px", width: "100%" }}>
        {[
          { id: "clients", icon: NavIcons.clients, active: true },
          { id: "analytics", icon: NavIcons.analytics },
          { id: "forms", icon: NavIcons.forms },
          { id: "integrations", icon: NavIcons.integrations },
          { id: "documents", icon: NavIcons.documents },
          { id: "agreements", icon: NavIcons.agreements },
        ].map(item => (
          <button key={item.id} style={{ padding: "7px", borderRadius: 8, border: "none", background: item.active ? C.primarySurface : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: item.active ? C.primary : C.textSecondary, width: "100%", flexShrink: 0 }}>
            {item.icon}
          </button>
        ))}
      </nav>

      <div style={{ padding: "8px 6px", width: "100%" }}>
        <button style={{ padding: "7px", borderRadius: 8, border: "none", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: C.textSecondary, width: "100%" }}>
          {NavIcons.settings}
        </button>
      </div>
    </aside>
  );

  // ── CLIENTS PAGE ──────────────────────────────────────────────────────────
  const ClientsPage = () => (
    <main style={{ flex: 1, display: "flex", flexDirection: "column", background: C.white, overflow: "hidden", minWidth: 0 }}>
      {/* Actions bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", background: C.white, borderBottom: `1px solid ${C.borderT0}` }}>
        <h1 style={{ fontSize: 18, fontWeight: 600, color: C.textBase, ...FONT }}>
          Clients
        </h1>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            onClick={() => setModalOpen(true)}
            style={{ display: "inline-flex", alignItems: "center", gap: 2, padding: "4px 4px", borderRadius: 8, border: `1px solid ${C.borderT1}`, background: C.primary, color: C.white, fontSize: 15, fontWeight: 500, cursor: "pointer", boxShadow: "0 2px 3px rgba(0,0,0,0.03)", ...FONT }}
          >
            <span style={{ width: 24, height: 24, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" strokeWidth={1.5}><path d="M10 4v12M4 10h12" stroke="currentColor" strokeLinecap="round"/></svg>
            </span>
            <span style={{ padding: "0 4px" }}>New Client</span>
          </button>
        </div>
      </div>

      {/* Empty State */}
      {clients.length === 0 ? (
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 24px" }}>
          <div style={{ textAlign: "center", maxWidth: 400 }}>
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style={{ margin: "0 auto 24px" }}>
              <circle cx="40" cy="40" r="38" stroke={C.borderT1} strokeWidth="2" fill={C.bg05}/>
              <path d="M35 32h10M35 40h10M35 48h6" stroke={C.textDisabled} strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <h2 style={{ fontSize: 20, fontWeight: 600, color: C.textBase, marginBottom: 8, ...FONT }}>
              No clients yet
            </h2>
            <p style={{ fontSize: 15, color: C.textSecondary, marginBottom: 24, ...FONT }}>
              Get started by adding your first client
            </p>
            <button
              onClick={() => setModalOpen(true)}
              style={{ padding: "10px 24px", borderRadius: 8, background: C.primary, color: C.white, border: "none", fontSize: 15, fontWeight: 600, cursor: "pointer", ...FONT }}
            >
              Add Your First Client
            </button>
          </div>
        </div>
      ) : (
        // Table with client + banner
        <div style={{ flex: 1, overflowY: "auto", padding: "12px" }}>
          {/* What's Next Banner */}
          {showBanner && (
            <div style={{ background: `linear-gradient(120deg, ${C.primarySurface} 0%, ${C.white} 50%, ${C.primarySurface} 100%)`, border: `1px solid ${C.primary}30`, borderRadius: 12, padding: "24px 28px", marginBottom: 16, position: "relative", overflow: "hidden" }}>
              {/* Decorative elements */}
              <div style={{ position: "absolute", top: -20, right: -20, width: 100, height: 100, borderRadius: "50%", background: `${C.primary}08` }} />
              <div style={{ position: "absolute", bottom: -30, left: -30, width: 120, height: 120, borderRadius: "50%", background: `${C.primary}05` }} />
              
              <div style={{ position: "relative", display: "flex", alignItems: "flex-start", gap: 20 }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: C.textBase, marginBottom: 8, ...FONT }}>
                    What's next?
                  </h3>
                  <p style={{ fontSize: 15, color: C.textSecondary, lineHeight: 1.6, marginBottom: 16, ...FONT }}>
                    Great job! Your client will receive the form via email. Once they complete it, you'll see their responses here.
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                    {[
                      { text: "Track form completion status in real-time" },
                      { text: "Review and approve submitted information" },
                      { text: "Send follow-up reminders if needed" },
                    ].map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 20, height: 20, borderRadius: 6, background: C.primary + "20", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M2 6l3 3 5-6" stroke={C.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                        <span style={{ fontSize: 14, color: C.textBase, fontWeight: 500, ...FONT }}>{item.text}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowBanner(false)}
                    style={{ padding: "10px 24px", borderRadius: 8, background: C.primary, color: C.white, border: "none", fontSize: 14, fontWeight: 600, cursor: "pointer", boxShadow: "0 2px 8px rgba(103,96,249,0.3)", transition: "all 0.2s", ...FONT }}
                    onMouseEnter={e => { e.target.style.background = C.primaryHover; e.target.style.transform = "translateY(-1px)"; e.target.style.boxShadow = "0 4px 12px rgba(103,96,249,0.4)"; }}
                    onMouseLeave={e => { e.target.style.background = C.primary; e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 2px 8px rgba(103,96,249,0.3)"; }}
                  >
                    Got it
                  </button>
                </div>
                <button
                  onClick={() => setShowBanner(false)}
                  style={{ padding: 6, background: C.white, border: `1px solid ${C.borderT1}`, borderRadius: 8, cursor: "pointer", color: C.textSecondary, flexShrink: 0, width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Table */}
          <div style={{ border: `1px solid ${C.borderT1}`, borderRadius: 10, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 900, ...FONT }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${C.borderT1}`, background: C.bg1 }}>
                  <th style={{ padding: "10px 12px", width: 40 }}>
                    <input type="checkbox" style={{ accentColor: C.primary, cursor: "pointer" }} />
                  </th>
                  <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: "normal", whiteSpace: "nowrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14, color: C.textSecondary, fontWeight: 500 }}>Client</div>
                  </th>
                  <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: "normal", whiteSpace: "nowrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14, color: C.textSecondary, fontWeight: 500 }}>Status</div>
                  </th>
                  <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: "normal", whiteSpace: "nowrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14, color: C.textSecondary, fontWeight: 500 }}>Email</div>
                  </th>
                  <th style={{ padding: "10px 12px", textAlign: "left", fontWeight: "normal", whiteSpace: "nowrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14, color: C.textSecondary, fontWeight: 500 }}>Date</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {clients.map(client => (
                  <tr key={client.id} style={{ borderBottom: `1px solid ${C.borderT0}` }}>
                    <td style={{ padding: "10px 12px" }}>
                      <input type="checkbox" style={{ accentColor: C.primary, cursor: "pointer" }} />
                    </td>
                    <td style={{ padding: "10px 12px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <Avatar name={client.name} />
                        <span style={{ fontSize: 14, fontWeight: 500, color: C.textBase }}>{client.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: "10px 12px" }}>
                      <span style={{ display: "inline-block", padding: "2px 8px", borderRadius: 8, fontSize: 14, fontWeight: 500, background: STATUS_STYLE[client.status]?.bg, color: STATUS_STYLE[client.status]?.color, border: "1px solid rgba(0,0,0,0.05)" }}>
                        {client.status}
                      </span>
                    </td>
                    <td style={{ padding: "10px 12px", fontSize: 14, color: C.textSecondary }}>{client.email}</td>
                    <td style={{ padding: "10px 12px", fontSize: 14, color: C.textSecondary }}>{client.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </main>
  );

  // ── MODAL CONTENT ─────────────────────────────────────────────────────────
  const ModalProgressBar = () => {
    const steps = ["Account", "Customize Form", "Customize Branding", "Share"];
    const progress = (modalStep / 4) * 100;

    return (
      <div style={{ background: C.white, borderBottom: `1px solid ${C.borderT1}`, padding: "12px 32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          {steps.map((label, i) => {
            const num = i + 1;
            const active = num <= modalStep;
            return (
              <div key={num} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: active ? C.primary : C.bg2, color: active ? C.white : C.textDisabled, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, ...FONT }}>
                  {num}
                </div>
                <span style={{ fontSize: 12, fontWeight: 500, color: active ? C.textBase : C.textDisabled, ...FONT }}>{label}</span>
              </div>
            );
          })}
        </div>
        <div style={{ height: 4, background: C.bg2, borderRadius: 2, overflow: "hidden" }}>
          <div style={{ height: "100%", background: C.primary, width: `${progress}%`, transition: "width 0.4s ease" }} />
        </div>
      </div>
    );
  };

  const ModalStep1 = () => (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ flex: 1, padding: "40px 32px", overflowY: "auto" }}>
        <div style={{ maxWidth: 480, margin: "0 auto" }}>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: C.textBase, marginBottom: 8, ...FONT }}>
            Get started with Personal Auto Quote
          </h1>
          <p style={{ fontSize: 15, color: C.textSecondary, marginBottom: 32, ...FONT }}>
            Step 1 of 4 · Create your account
          </p>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 500, color: C.textBase, marginBottom: 6, ...FONT }}>
              Email
              <span style={{ color: C.errorRed, marginLeft: 4 }}>*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              style={{ width: "100%", padding: "11px 14px", borderRadius: 8, border: `1px solid ${C.borderT1}`, fontSize: 15, color: C.textBase, outline: "none", ...FONT }}
            />
          </div>

          <div style={{ marginBottom: 32 }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 500, color: C.textBase, marginBottom: 6, ...FONT }}>
              Full Name
              <span style={{ color: C.errorRed, marginLeft: 4 }}>*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="John Smith"
              style={{ width: "100%", padding: "11px 14px", borderRadius: 8, border: `1px solid ${C.borderT1}`, fontSize: 15, color: C.textBase, outline: "none", ...FONT }}
            />
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div style={{ padding: "16px 32px", borderTop: `1px solid ${C.borderT1}`, background: C.white, display: "flex", justifyContent: "flex-end" }}>
        <button
          onClick={() => setModalStep(2)}
          style={{ padding: "10px 24px", borderRadius: 8, background: C.primary, color: C.white, border: "none", fontSize: 15, fontWeight: 600, cursor: "pointer", ...FONT }}
        >
          Continue →
        </button>
      </div>
    </div>
  );

  const ModalStep2 = () => (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ flex: 1, padding: "24px 32px", overflowY: "auto", background: C.bg1 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: C.textBase, marginBottom: 8, ...FONT }}>
            Customize Your Form
          </h1>
          <p style={{ fontSize: 15, color: C.textSecondary, marginBottom: 24, ...FONT }}>
            Step 2 of 4 · Configure form fields
          </p>

          {/* Grey wrapper for form sections */}
          <div style={{ background: C.bg2, borderRadius: 12, padding: "24px", border: `1px solid ${C.borderT1}` }}>
            <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 24 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, padding: "0 4px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: C.textBase, ...FONT }}>Sections</span>
                    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 20, height: 20, borderRadius: 10, background: C.white, fontSize: 12, fontWeight: 600, color: C.textSecondary, padding: "0 6px", border: `1px solid ${C.borderT1}`, ...FONT }}>
                      {sections.length}
                    </span>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  {sections.map(section => (
                    <div key={section.id} style={{ padding: "10px 12px", background: C.white, borderRadius: 8, cursor: "pointer", border: `1px solid ${C.borderT0}`, boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}>
                      <div style={{ fontSize: 14, fontWeight: 500, color: C.textBase, ...FONT }}>{section.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background: C.white, borderRadius: 12, padding: "28px 32px", border: `1px solid ${C.borderT1}`, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                {sections.map((section, sIdx) => (
                  <div key={section.id} style={{ marginBottom: sIdx < sections.length - 1 ? 32 : 0 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, paddingBottom: 12, borderBottom: `1px solid ${C.borderT0}` }}>
                      <h2 style={{ fontSize: 18, fontWeight: 600, color: C.textBase, ...FONT }}>{section.name}</h2>
                      <button onClick={() => deleteSection(section.id)} style={{ padding: 4, background: "transparent", border: "none", cursor: "pointer", color: C.textDisabled }}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                      </button>
                    </div>

                    {section.fields.map(field => (
                      <div key={field.id} style={{ marginBottom: 20 }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                          <label style={{ fontSize: 14, fontWeight: 500, color: C.textBase, ...FONT }}>{field.label}</label>
                          <button onClick={() => deleteField(section.id, field.id)} style={{ padding: 4, background: "transparent", border: "none", cursor: "pointer", color: C.textDisabled }}>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M3 4h10M6 4V3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1M5 7v5M8 7v5M11 7v5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                            </svg>
                          </button>
                        </div>
                        {field.type === "textarea" ? (
                          <textarea placeholder={field.placeholder} rows={3} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${C.borderT1}`, fontSize: 14, color: C.textSecondary, background: C.bg05, resize: "none", outline: "none", ...FONT }} />
                        ) : field.type === "select" ? (
                          <div style={{ position: "relative" }}>
                            <select style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${C.borderT1}`, fontSize: 14, color: C.textSecondary, background: C.bg05, outline: "none", appearance: "none", cursor: "pointer", ...FONT }}>
                              <option>{field.placeholder}</option>
                              {field.options?.map(opt => <option key={opt}>{opt}</option>)}
                            </select>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
                              <path d="M4 6l4 4 4-4" stroke={C.textDisabled} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                        ) : (
                          <input type={field.type} placeholder={field.placeholder} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${C.borderT1}`, fontSize: 14, color: C.textSecondary, background: C.bg05, outline: "none", ...FONT }} />
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div style={{ padding: "16px 32px", borderTop: `1px solid ${C.borderT1}`, background: C.white, display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => setModalStep(1)} style={{ padding: "10px 20px", borderRadius: 8, background: C.white, border: `1px solid ${C.borderT1}`, color: C.textBase, fontSize: 15, fontWeight: 500, cursor: "pointer", ...FONT }}>
          ← Back
        </button>
        <button onClick={() => setModalStep(3)} style={{ padding: "10px 24px", borderRadius: 8, background: C.primary, color: C.white, border: "none", fontSize: 15, fontWeight: 600, cursor: "pointer", ...FONT }}>
          Continue →
        </button>
      </div>
    </div>
  );

  const ModalStep3 = () => (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ flex: 1, padding: "32px", overflowY: "auto" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: C.textBase, marginBottom: 8, ...FONT }}>
            Customize Branding
          </h1>
          <p style={{ fontSize: 15, color: C.textSecondary, marginBottom: 28, ...FONT }}>
            Step 3 of 4 · Add your brand identity
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: 28 }}>
            {/* Left: Branding */}
            <div style={{ background: C.white, borderRadius: 10, padding: "28px", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", border: `1px solid ${C.borderT0}` }}>
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 14, fontWeight: 500, color: C.textBase, marginBottom: 8, ...FONT }}>Logo</label>
                <div style={{ width: "100%", height: 120, border: `2px dashed ${C.borderT1}`, borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", background: C.bg05 }}>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M16 8v16M8 16h16" stroke={C.textDisabled} strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <span style={{ fontSize: 14, color: C.textSecondary, marginTop: 8, ...FONT }}>Drag & drop or click to upload</span>
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 14, fontWeight: 500, color: C.textBase, marginBottom: 8, ...FONT }}>Primary Color</label>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <input type="color" value={primaryColor} onChange={e => setPrimaryColor(e.target.value)} style={{ width: 56, height: 40, border: `1px solid ${C.borderT1}`, borderRadius: 8, cursor: "pointer" }} />
                  <input type="text" value={primaryColor} onChange={e => setPrimaryColor(e.target.value)} style={{ flex: 1, padding: "9px 12px", border: `1px solid ${C.borderT1}`, borderRadius: 8, fontSize: 14, ...FONT }} />
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 14, fontWeight: 500, color: C.textBase, marginBottom: 8, ...FONT }}>Secondary Color</label>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <input type="color" value={secondaryColor} onChange={e => setSecondaryColor(e.target.value)} style={{ width: 56, height: 40, border: `1px solid ${C.borderT1}`, borderRadius: 8, cursor: "pointer" }} />
                  <input type="text" value={secondaryColor} onChange={e => setSecondaryColor(e.target.value)} style={{ flex: 1, padding: "9px 12px", border: `1px solid ${C.borderT1}`, borderRadius: 8, fontSize: 14, ...FONT }} />
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 14, fontWeight: 500, color: C.textBase, marginBottom: 8, ...FONT }}>Welcome Message</label>
                <textarea value={welcomeMessage} onChange={e => setWelcomeMessage(e.target.value)} rows={4} style={{ width: "100%", padding: "11px 14px", border: `1px solid ${C.borderT1}`, borderRadius: 8, fontSize: 14, color: C.textBase, resize: "vertical", outline: "none", ...FONT }} />
              </div>

              <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", ...FONT }}>
                <input type="checkbox" checked={poweredByXilo} onChange={e => setPoweredByXilo(e.target.checked)} style={{ width: 18, height: 18, accentColor: C.primary, cursor: "pointer" }} />
                <span style={{ fontSize: 14, color: C.textBase }}>Show "Powered by XILO" branding</span>
              </label>
            </div>

            {/* Right: Live Preview */}
            <div>
              <div style={{ background: C.white, borderRadius: 10, padding: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.04)", border: `1px solid ${C.borderT0}`, position: "sticky", top: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: C.textSecondary, marginBottom: 14, letterSpacing: "0.05em", ...FONT }}>LIVE PREVIEW</div>
                <div style={{ border: `1px solid ${C.borderT1}`, borderRadius: 10, padding: 28, background: secondaryColor }}>
                  <div style={{ width: 80, height: 44, background: primaryColor, borderRadius: 8, marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ color: C.white, fontWeight: 700, fontSize: 20, ...FONT }}>LOGO</span>
                  </div>
                  <p style={{ fontSize: 13, color: C.textSecondary, marginBottom: 20, lineHeight: 1.6, ...FONT }}>{welcomeMessage}</p>
                  
                  {sections[0]?.fields.slice(0, 3).map(field => (
                    <div key={field.id} style={{ marginBottom: 14 }}>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: C.textBase, marginBottom: 5, ...FONT }}>{field.label}</label>
                      <div style={{ width: "100%", height: 36, background: C.white, border: `1px solid ${C.borderT1}`, borderRadius: 6 }} />
                    </div>
                  ))}
                  
                  <div style={{ marginTop: 20, padding: "10px 20px", background: primaryColor, color: C.white, borderRadius: 8, textAlign: "center", fontSize: 14, fontWeight: 600, ...FONT }}>
                    Submit
                  </div>
                  
                  {poweredByXilo && (
                    <div style={{ textAlign: "center", marginTop: 16, fontSize: 11, color: C.textDisabled, ...FONT }}>
                      Powered by XILO
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div style={{ padding: "16px 32px", borderTop: `1px solid ${C.borderT1}`, background: C.white, display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => setModalStep(2)} style={{ padding: "10px 20px", borderRadius: 8, background: C.white, border: `1px solid ${C.borderT1}`, color: C.textBase, fontSize: 15, fontWeight: 500, cursor: "pointer", ...FONT }}>
          ← Back
        </button>
        <button onClick={() => setModalStep(4)} style={{ padding: "10px 24px", borderRadius: 8, background: C.primary, color: C.white, border: "none", fontSize: 15, fontWeight: 600, cursor: "pointer", ...FONT }}>
          Continue →
        </button>
      </div>
    </div>
  );

  const ModalStep4 = () => (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ flex: 1, padding: "40px 32px", overflowY: "auto" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: C.textBase, marginBottom: 8, ...FONT }}>
            Share Form with Client
          </h1>
          <p style={{ fontSize: 15, color: C.textSecondary, marginBottom: 32, ...FONT }}>
            Step 4 of 4 · Send the form to your client
          </p>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 14, fontWeight: 500, color: C.textBase, marginBottom: 6, ...FONT }}>Client Email</label>
            <input
              type="email"
              value={clientEmail}
              onChange={e => setClientEmail(e.target.value)}
              placeholder="client@example.com"
              style={{ width: "100%", padding: "11px 14px", borderRadius: 8, border: `1px solid ${C.borderT1}`, fontSize: 15, color: C.textBase, outline: "none", ...FONT }}
            />
          </div>

          <div style={{ background: C.bg05, borderRadius: 10, padding: 18, marginBottom: 20, border: `1px solid ${C.borderT0}` }}>
            <button onClick={() => setExpandWhat(!expandWhat)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: C.textBase, ...FONT }}>What client will receive</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ transform: expandWhat ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>
                <path d="M5 7.5l5 5 5-5" stroke={C.textSecondary} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {expandWhat && (
              <div style={{ marginTop: 14, fontSize: 14, color: C.textSecondary, lineHeight: 1.6, ...FONT }}>
                <p style={{ marginBottom: 6 }}>• Email with secure form link</p>
                <p style={{ marginBottom: 6 }}>• Personal Auto Quote form</p>
                <p>• {sections.reduce((sum, s) => sum + s.fields.length, 0)} fields to complete</p>
              </div>
            )}
          </div>

          <div style={{ marginBottom: 32 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", ...FONT }}>
              <input type="checkbox" checked={sendCopyToMe} onChange={e => setSendCopyToMe(e.target.checked)} style={{ width: 18, height: 18, accentColor: C.primary, cursor: "pointer" }} />
              <span style={{ fontSize: 14, color: C.textBase }}>Also send a copy to me</span>
            </label>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div style={{ padding: "16px 32px", borderTop: `1px solid ${C.borderT1}`, background: C.white, display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => setModalStep(3)} style={{ padding: "10px 20px", borderRadius: 8, background: C.white, border: `1px solid ${C.borderT1}`, color: C.textBase, fontSize: 15, fontWeight: 500, cursor: "pointer", ...FONT }}>
          ← Back
        </button>
        <button onClick={handleSendForm} style={{ padding: "10px 24px", borderRadius: 8, background: C.primary, color: C.white, border: "none", fontSize: 15, fontWeight: 600, cursor: "pointer", ...FONT }}>
          Send Form
        </button>
      </div>
    </div>
  );

  // ── RENDER ────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { margin: 0; padding: 0; }
      `}</style>
      
      <div style={{ display: "flex", height: "100vh", background: C.bg1, ...FONT, overflow: "hidden" }}>
        <Sidebar />
        <ClientsPage />
      </div>

      {/* Modal */}
      {modalOpen && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 24 }}>
          <div style={{ background: C.white, borderRadius: 16, boxShadow: "0 20px 60px rgba(0,0,0,0.3)", width: "90vw", height: "90vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 32px", borderBottom: `1px solid ${C.borderT1}`, flexShrink: 0 }}>
              <div style={{ fontSize: 15, color: C.textSecondary, ...FONT }}>Share your first form with the client</div>
              <button onClick={() => setModalOpen(false)} style={{ padding: 4, background: "transparent", border: "none", cursor: "pointer", color: C.textSecondary }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M5 5l10 10M15 5l-10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            
            <div style={{ flexShrink: 0 }}>
              <ModalProgressBar />
            </div>
            
            <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
              {modalStep === 1 && <ModalStep1 />}
              {modalStep === 2 && <ModalStep2 />}
              {modalStep === 3 && <ModalStep3 />}
              {modalStep === 4 && <ModalStep4 />}
            </div>
          </div>
        </div>
      )}

      {showToast && <Toast message="✓ Form sent successfully!" onClose={() => setShowToast(false)} />}
    </>
  );
}
