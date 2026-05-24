import { useState, useEffect, useRef, useCallback } from "react";
import "./App.css";

// ── Theme Content ──
const themeContent = {
  dark: {
    headerTitle: "BATMAN",
    headerSub: "// DARK KNIGHT DATABASE · GOTHAM CITY",
    hudLabel: "TARGETS TRACKED",
    themeIcon: "🕷️",
    heroEyebrow: "I AM THE NIGHT · I AM VENGEANCE · I AM BATMAN",
    heroH1Before: "DARK KNIGHT ",
    heroSpan: "DATABASE",
    heroTagline: "// GOTHAM CITY INTEL SYSTEM · AUTHORIZED ACCESS ONLY",
    formTag: "INTEL INPUT",
    formTitle: "REGISTER TARGET",
    labelUid: "TARGET ID",
    labelName: "ALIAS / CODENAME",
    btnIcon: "🦇",
    btnText: "FILE TARGET",
    btnUpdateText: "UPDATE RECORD",
    btnUpdateIcon: "🦇",
    rosterTag: "GOTHAM DATABASE",
    rosterTitle: "ACTIVE TARGETS",
    searchPH: "Search targets by alias or ID...",
    formDeco: "🦇",
    emptyIcon: "🦇",
    emptyTitle: "NO TARGETS ON FILE",
    emptySubtitle: "Begin surveillance operations",
    modalIcon: "🦇",
    modalTitle: "PURGE TARGET?",
    modalDesc: "This target will be permanently erased from Gotham's database. No going back, detective.",
    confirmText: "PURGE 🦇",
    toastDeploy: (n) => `🦇 Target "${n}" filed in database!`,
    toastUpdate: (n) => `✅ Target "${n}" record updated!`,
    toastDelete: "🦇 Target purged from database!",
  },
  light: {
    headerTitle: "SPIDER-MAN",
    headerSub: "// CITIZEN TRACKER · NEW YORK CITY",
    hudLabel: "AGENTS ACTIVE",
    themeIcon: "🌙",
    heroEyebrow: "WITH GREAT POWER COMES GREAT RESPONSIBILITY",
    heroH1Before: "CITIZEN ",
    heroSpan: "TRACKER",
    heroTagline: "Your friendly neighbourhood database — protecting New York, one record at a time",
    formTag: "INTEL INPUT",
    formTitle: "REGISTER AGENT",
    labelUid: "AGENT ID",
    labelName: "CODENAME",
    btnIcon: "🕸️",
    btnText: "DEPLOY AGENT",
    btnUpdateText: "UPDATE AGENT",
    btnUpdateIcon: "💾",
    rosterTag: "FIELD ROSTER",
    rosterTitle: "ACTIVE AGENTS",
    searchPH: "Search agents by name or ID...",
    formDeco: "🕷️",
    emptyIcon: "🕷️",
    emptyTitle: "NO AGENTS YET",
    emptySubtitle: "Deploy your first agent!",
    modalIcon: "🕷️",
    modalTitle: "ELIMINATE AGENT?",
    modalDesc: "This agent will be permanently removed from the roster. No going back.",
    confirmText: "ELIMINATE 🕸️",
    toastDeploy: (n) => `🕸️ Agent "${n}" deployed!`,
    toastUpdate: (n) => `✅ Agent "${n}" updated!`,
    toastDelete: "🕸️ Agent eliminated!",
  },
};

// ── Spider / Bat SVG Logos ──
function SpiderLogo() {
  return (
    <svg viewBox="0 0 60 60" width="48" height="48">
      <ellipse cx="30" cy="32" rx="10" ry="13" fill="#e31c1c" />
      <ellipse cx="30" cy="21" rx="8" ry="9" fill="#e31c1c" />
      <line x1="30" y1="12" x2="30" y2="45" stroke="#fff" strokeWidth="0.7" opacity="0.4" />
      <line x1="20" y1="21" x2="40" y2="21" stroke="#fff" strokeWidth="0.7" opacity="0.4" />
      <line x1="21" y1="31" x2="39" y2="31" stroke="#fff" strokeWidth="0.7" opacity="0.4" />
      <ellipse cx="25" cy="19" rx="5" ry="4" fill="white" />
      <ellipse cx="35" cy="19" rx="5" ry="4" fill="white" />
      <ellipse cx="25" cy="19" rx="3" ry="2.5" fill="#aad4f1" />
      <ellipse cx="35" cy="19" rx="3" ry="2.5" fill="#aad4f1" />
      <line x1="20" y1="25" x2="3" y2="16" stroke="#c0121a" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="20" y1="30" x2="2" y2="29" stroke="#c0121a" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="21" y1="36" x2="5" y2="44" stroke="#c0121a" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="40" y1="25" x2="57" y2="16" stroke="#c0121a" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="40" y1="30" x2="58" y2="29" stroke="#c0121a" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="39" y1="36" x2="55" y2="44" stroke="#c0121a" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function BatmanLogo() {
  return (
    <svg viewBox="0 0 60 60" width="48" height="48">
      <ellipse cx="30" cy="35" rx="8" ry="10" fill="#f5c518" />
      <polygon points="22,20 18,8 26,18" fill="#f5c518" />
      <polygon points="38,20 42,8 34,18" fill="#f5c518" />
      <path d="M22,28 Q10,18 2,22 Q8,30 14,32 Z" fill="#f5c518" />
      <path d="M38,28 Q50,18 58,22 Q52,30 46,32 Z" fill="#f5c518" />
      <path d="M22,28 Q10,18 2,22" fill="none" stroke="#c49a00" strokeWidth="0.8" />
      <path d="M38,28 Q50,18 58,22" fill="none" stroke="#c49a00" strokeWidth="0.8" />
      <ellipse cx="26" cy="28" rx="3" ry="2" fill="white" opacity="0.9" />
      <ellipse cx="34" cy="28" rx="3" ry="2" fill="white" opacity="0.9" />
      <path d="M23,25 Q26,22 30,24 Q34,22 37,25" fill="none" stroke="#c49a00" strokeWidth="1" />
      <path d="M20,42 Q15,52 10,55 Q22,50 30,52 Q38,50 50,55 Q45,52 40,42 Q35,46 30,44 Q25,46 20,42Z" fill="#f5c518" />
    </svg>
  );
}

// ── Web Canvas ──
function WebCanvas({ theme }) {
  const canvasRef = useRef(null);

  const drawWeb = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isDark = theme === "dark";
    ctx.strokeStyle = isDark ? "rgba(245,197,24,0.18)" : "rgba(227,28,28,0.30)";
    ctx.lineWidth = 0.7;
    const origins = isDark
      ? [
          { x: canvas.width / 2, y: 0 },
          { x: 0, y: canvas.height },
          { x: canvas.width, y: canvas.height },
        ]
      : [
          { x: 0, y: 0 },
          { x: canvas.width, y: 0 },
          { x: canvas.width / 2, y: -50 },
        ];

    origins.forEach((origin) => {
      const spokes = isDark ? 20 : 16;
      const maxR = Math.max(canvas.width, canvas.height) * 1.2;
      const rings = isDark ? 12 : 10;
      for (let i = 0; i < spokes; i++) {
        const angle = (i / spokes) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(origin.x, origin.y);
        ctx.lineTo(origin.x + Math.cos(angle) * maxR, origin.y + Math.sin(angle) * maxR);
        ctx.stroke();
      }
      for (let r = 1; r <= rings; r++) {
        const radius = (maxR / rings) * r;
        ctx.beginPath();
        for (let i = 0; i <= spokes; i++) {
          const angle = (i / spokes) * Math.PI * 2;
          const x = origin.x + Math.cos(angle) * radius;
          const y = origin.y + Math.sin(angle) * radius;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }
    });
  }, [theme]);

  useEffect(() => {
    drawWeb();
    window.addEventListener("resize", drawWeb);
    return () => window.removeEventListener("resize", drawWeb);
  }, [drawWeb]);

  return <canvas ref={canvasRef} id="webCanvas" />;
}

// ── Particles ──
function Particles({ theme }) {
  const items = [];
  if (theme === "dark") {
    for (let i = 0; i < 14; i++) {
      items.push({
        key: i,
        className: "bat",
        text: "🦇",
        style: {
          left: 10 + Math.random() * 80 + "vw",
          top: 20 + Math.random() * 70 + "vh",
          fontSize: 10 + Math.random() * 10 + "px",
          animationDuration: 6 + Math.random() * 12 + "s",
          animationDelay: Math.random() * 10 + "s",
        },
      });
    }
  } else {
    for (let i = 0; i < 20; i++) {
      const size = 2 + Math.random() * 3 + "px";
      items.push({
        key: i,
        className: "spark",
        text: "",
        style: {
          left: Math.random() * 100 + "vw",
          top: Math.random() * 100 + "vh",
          animationDuration: 4 + Math.random() * 8 + "s",
          animationDelay: Math.random() * 8 + "s",
          width: size,
          height: size,
        },
      });
    }
  }
  return (
    <div id="particles">
      {items.map((item) => (
        <div key={item.key} className={item.className} style={item.style}>
          {item.text}
        </div>
      ))}
    </div>
  );
}

// ── Toast ──
function Toast({ message, type, visible }) {
  return (
    <div className={`toast ${type} ${visible ? "show" : ""}`}>{message}</div>
  );
}

// ── Header ──
function Header({ theme, c, totalCount, onToggleTheme }) {
  return (
    <header className="header">
      <div className="header-left">
        <div className="spidey-logo">
          {theme === "light" ? <SpiderLogo /> : <BatmanLogo />}
        </div>
        <div>
          <div className="header-title">{c.headerTitle}</div>
          <div className="header-sub">{c.headerSub}</div>
        </div>
      </div>
      <div className="header-right">
        <div className="hud-pill">
          <span className="hud-dot"></span>
          <span>{String(totalCount).padStart(2, "0")}</span>&nbsp;
          <span>{c.hudLabel}</span>
        </div>
        <button className="theme-btn" onClick={onToggleTheme} title="Toggle theme">
          <span>{c.themeIcon}</span>
        </button>
      </div>
    </header>
  );
}

// ── Hero Strip ──
function HeroStrip({ c }) {
  return (
    <div className="hero-strip">
      <div className="hero-webs left-webs">
        <svg viewBox="0 0 180 200" width="180" height="200">
          <path d="M180,0 Q80,60 0,120" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M180,30 Q90,80 0,150" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <path d="M180,70 Q100,110 0,180" fill="none" stroke="currentColor" strokeWidth="0.6" />
          <path d="M160,0 Q80,40 20,120" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <path d="M130,0 Q60,50 0,80" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>
      <div className="hero-text">
        <p className="hero-eyebrow">{c.heroEyebrow}</p>
        <h1 className="hero-h1">
          {c.heroH1Before}
          <span>{c.heroSpan}</span>
        </h1>
        <p className="hero-tagline">{c.heroTagline}</p>
      </div>
      <div className="hero-webs right-webs">
        <svg viewBox="0 0 180 200" width="180" height="200">
          <path d="M0,0 Q100,60 180,120" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M0,30 Q90,80 180,150" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <path d="M0,70 Q80,110 180,180" fill="none" stroke="currentColor" strokeWidth="0.6" />
          <path d="M20,0 Q100,40 160,120" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <path d="M50,0 Q120,50 180,80" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>
    </div>
  );
}

// ── Form Panel ──
function FormPanel({ c, theme, onSubmit, editingUser, onCancelEdit }) {
  const [uid, setUid] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const isEditing = editingUser !== null;

  useEffect(() => {
    if (editingUser) {
      setUid(editingUser.uid);
      setName(editingUser.name);
      setAge(editingUser.age);
    } else {
      setUid("");
      setName("");
      setAge("");
    }
  }, [editingUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim().toLowerCase() === "vimal") {
      onSubmit(null, null); // easter egg signal
      setName("");
      return;
    }
    onSubmit({ uid, name, age }, isEditing);
    setUid("");
    setName("");
    setAge("");
  };

  return (
    <section className="panel form-panel">
      <div className="panel-tag">{c.formTag}</div>
      <h2 className="panel-title">{c.formTitle}</h2>
      <form onSubmit={handleSubmit} autoComplete="off">
        <div className="field">
          <label>{c.labelUid}</label>
          <div className="input-wrap">
            <span className="pfx">#</span>
            <input
              type="number"
              placeholder="e.g. 0042"
              required
              value={uid}
              onChange={(e) => setUid(e.target.value)}
            />
          </div>
        </div>
        <div className="field">
          <label>{c.labelName}</label>
          <div className="input-wrap">
            <span className="pfx">@</span>
            <input
              type="text"
              placeholder={theme === "dark" ? "e.g. Bruce Wayne" : "e.g. Peter Parker"}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>
        <div className="field">
          <label>AGE</label>
          <div className="input-wrap">
            <span className="pfx">~</span>
            <input
              type="number"
              placeholder="e.g. 35"
              required
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>
        </div>
        <button type="submit" className="btn-deploy">
          <span>{isEditing ? c.btnUpdateIcon : c.btnIcon}</span>&nbsp;
          <span>{isEditing ? c.btnUpdateText : c.btnText}</span>
        </button>
        {isEditing && (
          <button type="button" className="btn-abort" onClick={onCancelEdit}>
            ✕ ABORT MISSION
          </button>
        )}
      </form>
      <div className="form-spider">{c.formDeco}</div>
    </section>
  );
}

// ── User Card ──
function UserCard({ user, idx, onEdit, onDelete }) {
  return (
    <div className="user-card" style={{ animationDelay: idx * 0.05 + "s" }}>
      <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
      <div className="user-info">
        <div className="user-name">{user.name.toUpperCase()}</div>
        <div className="user-meta">
          ID: {String(user.uid).padStart(4, "0")} &nbsp;·&nbsp; AGE: {user.age} YRS
        </div>
      </div>
      <div className="user-actions">
        <button className="btn-edit" onClick={() => onEdit(user)} title="Edit">✏️</button>
        <button className="btn-del" onClick={() => onDelete(user.uid)} title="Delete">🗑️</button>
      </div>
    </div>
  );
}

// ── List Panel ──
function ListPanel({ c, users, allUsers, onEdit, onDelete }) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  let filtered = [...users];
  const q = search.trim().toLowerCase();
  if (q) {
    filtered = filtered.filter(
      (u) => u.name.toLowerCase().includes(q) || String(u.uid).includes(q)
    );
  }
  if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === "age") filtered.sort((a, b) => a.age - b.age);
  else if (sort === "uid") filtered.sort((a, b) => a.uid - b.uid);

  const pills = ["default", "name", "age", "uid"];

  return (
    <section className="panel list-panel">
      <div className="panel-tag">{c.rosterTag}</div>
      <h2 className="panel-title">{c.rosterTitle}</h2>
      <div className="controls-bar">
        <div className="search-wrap">
          <span>🔍</span>
          <input
            type="text"
            placeholder={c.searchPH}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="pills">
          {pills.map((p) => (
            <button
              key={p}
              className={`pill${sort === p ? " active" : ""}`}
              onClick={() => setSort(p)}
            >
              {p === "default" ? "ALL" : p.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      <div className="user-list">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="e-spider">{c.emptyIcon}</div>
            <p>{q ? "NO TARGETS FOUND" : c.emptyTitle}</p>
            <span>{q ? "Try a different search" : c.emptySubtitle}</span>
          </div>
        ) : (
          filtered.map((user, idx) => (
            <UserCard
              key={user.uid}
              user={user}
              idx={idx}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </section>
  );
}

// ── Delete Modal ──
function DeleteModal({ visible, c, onConfirm, onCancel }) {
  if (!visible) return null;
  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal">
        <div className="modal-top-web"></div>
        <div className="modal-icon">{c.modalIcon}</div>
        <h3>{c.modalTitle}</h3>
        <p>{c.modalDesc}</p>
        <div className="modal-btns">
          <button className="modal-stand" onClick={onCancel}>STAND DOWN</button>
          <button className="modal-elim" onClick={onConfirm}>{c.confirmText}</button>
        </div>
      </div>
    </div>
  );
}

// ── Main App ──
const API_URL = import.meta.env.VITE_API_URL || "https://citizen-tracker-backend.vercel.app/api/users";

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("spidey-theme") || "dark");
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [deleteTargetUid, setDeleteTargetUid] = useState(null);
  const [toast, setToast] = useState({ message: "", type: "success", visible: false });
  const toastTimer = useRef(null);

  const c = themeContent[theme];

  // Apply theme to <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("spidey-theme", theme);
  }, [theme]);

  const showToast = useCallback((msg, type = "success") => {
    clearTimeout(toastTimer.current);
    setToast({ message: msg, type, visible: true });
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3200);
  }, []);

  const fetchUsers = useCallback(async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setUsers(data);
    } catch {
      showToast("Failed to reach server ❌", "error");
    }
  }, [showToast]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleFormSubmit = async (data, isEditing) => {
    // Easter egg
    if (data === null) {
      showToast("j bhai is waiting for you 👀", "error");
      return;
    }
    try {
      if (isEditing) {
        await fetch(`${API_URL}/${editingUser.uid}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        showToast(c.toastUpdate(data.name.toUpperCase()));
        setEditingUser(null);
      } else {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        showToast(c.toastDeploy(data.name.toUpperCase()));
      }
      fetchUsers();
    } catch {
      showToast("Mission failed ❌", "error");
    }
  };

  const handleDelete = async () => {
    if (!deleteTargetUid) return;
    try {
      await fetch(`${API_URL}/${deleteTargetUid}`, { method: "DELETE" });
      showToast(c.toastDelete, "error");
      setDeleteTargetUid(null);
      fetchUsers();
    } catch {
      showToast("Operation failed ❌", "error");
    }
  };

  return (
    <>
      <WebCanvas theme={theme} />
      <Particles key={theme} theme={theme} />
      <Toast message={toast.message} type={toast.type} visible={toast.visible} />

      <Header
        theme={theme}
        c={c}
        totalCount={users.length}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      />

      <HeroStrip c={c} />

      <main className="main">
        <FormPanel
          c={c}
          theme={theme}
          onSubmit={handleFormSubmit}
          editingUser={editingUser}
          onCancelEdit={() => setEditingUser(null)}
        />
        <ListPanel
          c={c}
          users={users}
          onEdit={(user) => {
            setEditingUser(user);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onDelete={(uid) => setDeleteTargetUid(uid)}
        />
      </main>

      <DeleteModal
        visible={deleteTargetUid !== null}
        c={c}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTargetUid(null)}
      />
    </>
  );
}
