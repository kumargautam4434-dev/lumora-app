import { useState, useEffect, useRef, CSSProperties } from "react";

/* ─── Design Tokens ───────────────────────────────────────────────────────── */
const C = {
  black:     "#000000",
  purple:    "#7B2FBE",
  purpleDk:  "#4A00E0",
  purpleLt:  "#AB5DE8",
  blue:      "#00D4FF",
  blueDk:    "#0066FF",
  blueLt:    "#5EE8FF",
  green:     "#00E676",
  greenDk:   "#00C853",
  orange:    "#FFB74D",
  orangeDk:  "#F57C00",
  red:       "#EF5350",
  w100: "rgba(255,255,255,1)",
  w70:  "rgba(255,255,255,0.7)",
  w50:  "rgba(255,255,255,0.5)",
  w30:  "rgba(255,255,255,0.3)",
  w15:  "rgba(255,255,255,0.15)",
  w10:  "rgba(255,255,255,0.10)",
  w07:  "rgba(255,255,255,0.07)",
};

/* ─── CSS Keyframes (injected once) ──────────────────────────────────────── */
const KEYFRAMES = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { background: #000; overflow: hidden; }
::-webkit-scrollbar { display: none; }

@keyframes orbFloat1 {
  0%,100% { transform: scale(1.0) translate(0,0); }
  50%      { transform: scale(1.18) translate(28px,22px); }
}
@keyframes orbFloat2 {
  0%,100% { transform: scale(1.0) translate(0,0); }
  50%      { transform: scale(1.14) translate(-22px,-18px); }
}
@keyframes orbFloat3 {
  0%,100% { transform: scale(1.0) translate(0,0); }
  50%      { transform: scale(1.20) translate(-16px,-24px); }
}
@keyframes orbFloat4 {
  0%,100% { transform: scale(1.0) translate(0,0); }
  50%      { transform: scale(1.22) translate(14px,20px); }
}
@keyframes breathe {
  0%,100% { transform: scale(0.92); }
  50%      { transform: scale(1.08); }
}
@keyframes ring1 {
  0%,100% { transform: scale(0.92); opacity: 0.32; }
  50%      { transform: scale(1.06); opacity: 0.55; }
}
@keyframes ring2 {
  0%,100% { transform: scale(0.94); opacity: 0.22; }
  50%      { transform: scale(1.07); opacity: 0.40; }
}
@keyframes ring3 {
  0%,100% { transform: scale(0.96); opacity: 0.12; }
  50%      { transform: scale(1.08); opacity: 0.25; }
}
@keyframes levelPulse {
  0%,100% { transform: scale(0.96); }
  50%      { transform: scale(1.04); }
}
@keyframes orbGlow {
  0%,100% { transform: scale(0.96); }
  50%      { transform: scale(1.04); }
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes navIn {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes ringDraw {
  from { stroke-dashoffset: var(--dash-total); }
  to   { stroke-dashoffset: var(--dash-offset); }
}
@keyframes cardSlide {
  from { opacity: 0; transform: translateX(-16px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes shimmer {
  0%   { background-position: -200% center; }
  100% { background-position:  200% center; }
}
`;

/* ─── Glass style helpers ─────────────────────────────────────────────────── */
const glass = (r=24, tint=C.purple, a=0.13, ba=0.05): CSSProperties => ({
  backdropFilter:       "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  background: `linear-gradient(135deg,${hex(tint,a)},${hex(C.blueDk,ba)})`,
  border: `1px solid ${C.w15}`,
  borderRadius: r,
});

const glassPill = (): CSSProperties => ({
  backdropFilter:       "blur(28px)",
  WebkitBackdropFilter: "blur(28px)",
  background: `linear-gradient(135deg,${C.w10},${C.w07})`,
  border: `1px solid ${C.w15}`,
});

/** Convert hex + alpha 0-1 to rgba */
function hex(h: string, a: number) {
  const r = parseInt(h.slice(1,3),16);
  const g = parseInt(h.slice(3,5),16);
  const b = parseInt(h.slice(5,7),16);
  return `rgba(${r},${g},${b},${a})`;
}

/* ─── Shared: Animated orb background ────────────────────────────────────── */
function OrbBg() {
  const base: CSSProperties = { position:"absolute", borderRadius:"50%", pointerEvents:"none" };
  return <>
    <div style={{ ...base, width:330, height:330, top:-80, left:-90,
      background:`radial-gradient(circle,${hex(C.purple,0.38)} 0%,${hex(C.purple,0.14)} 45%,transparent 100%)`,
      animation:"orbFloat1 7s ease-in-out infinite" }} />
    <div style={{ ...base, width:300, height:300, bottom:-60, right:-70,
      background:`radial-gradient(circle,${hex(C.blueDk,0.36)} 0%,${hex(C.blueDk,0.13)} 45%,transparent 100%)`,
      animation:"orbFloat2 8s ease-in-out infinite 1.8s" }} />
    <div style={{ ...base, width:195, height:195, top:"38%", right:-40,
      background:`radial-gradient(circle,${hex(C.purpleDk,0.38)} 0%,${hex(C.purpleDk,0.11)} 45%,transparent 100%)`,
      animation:"orbFloat3 9s ease-in-out infinite 0.6s" }} />
    <div style={{ ...base, width:125, height:125, top:"8%", right:20,
      background:`radial-gradient(circle,${hex(C.blue,0.32)} 0%,${hex(C.blue,0.07)} 45%,transparent 100%)`,
      animation:"orbFloat4 6s ease-in-out infinite 2.8s" }} />
  </>;
}

/* ─── Shared: Progress bar ────────────────────────────────────────────────── */
function Bar({ value, color }: { value:number; color:string }) {
  return (
    <div style={{ height:5, borderRadius:10, background:C.w07, overflow:"hidden" }}>
      <div style={{ height:"100%", width:`${Math.round(value*100)}%`, borderRadius:10,
        background:color, transition:"width 0.8s ease" }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SCREEN 0 — DASHBOARD (HOME)
═══════════════════════════════════════════════════════════════════════════ */
function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 5)  return "Late night grind 🌙";
  if (h < 12) return "Good morning ☀️";
  if (h < 17) return "Good afternoon 🌤️";
  if (h < 21) return "Good evening 🌆";
  return "Good night 🌙";
}

function HudCapsule({ icon,value,label }:{ icon:string; value:string; label:string }) {
  return (
    <div style={{ ...glassPill(), borderRadius:30, padding:"6px 11px", display:"flex", alignItems:"center", gap:5 }}>
      <span style={{ fontSize:13 }}>{icon}</span>
      <div>
        <div style={{ color:C.w100, fontSize:12, fontWeight:700, lineHeight:1 }}>{value}</div>
        <div style={{ color:C.w30,  fontSize:9,  letterSpacing:"0.3px" }}>{label}</div>
      </div>
    </div>
  );
}

function LevelBadge({ level }:{ level:number }) {
  return (
    <div style={{ borderRadius:30, padding:"6px 11px", display:"flex", alignItems:"center", gap:5,
      background:`linear-gradient(135deg,${C.purple},${C.blueDk})`,
      boxShadow:`0 3px 12px ${hex(C.purple,0.5)}` }}>
      <span style={{ fontSize:11 }}>⚡</span>
      <div>
        <div style={{ color:"#fff", fontSize:12, fontWeight:700, lineHeight:1 }}>Lv 3</div>
        <div style={{ color:"rgba(255,255,255,0.7)", fontSize:9 }}>Scholar</div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div style={{ padding:"16px 16px 8px", display:"flex", alignItems:"center", gap:8,
      animation:"fadeUp 0.45s ease-out both" }}>
      <div style={{ flex:1 }}>
        <div style={{ color:C.w50, fontSize:11, letterSpacing:"0.3px", marginBottom:2 }}>{getGreeting()}</div>
        <div style={{ color:"#fff", fontSize:22, fontWeight:800, letterSpacing:"-0.5px" }}>Gautam</div>
      </div>
      <div style={{ display:"flex", gap:6, alignItems:"center" }}>
        <HudCapsule icon="🔥" value="7" label="Streak" />
        <HudCapsule icon="💰" value="1.2k" label="Coins" />
        <LevelBadge level={3} />
      </div>
    </div>
  );
}

function LyraOrbCard() {
  const rBase: CSSProperties = { position:"absolute", borderRadius:"50%", border:`1.2px solid ${C.purple}` };
  return (
    <div style={{ margin:"6px 16px", ...glass(28,C.purple,0.14,0.06), padding:"24px 20px",
      display:"flex", gap:18, alignItems:"center", animation:"fadeUp 0.5s ease-out 0.08s both" }}>
      <div style={{ width:108, height:108, flexShrink:0, position:"relative", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ ...rBase, width:108, height:108, animation:"ring3 2.8s ease-in-out infinite" }} />
        <div style={{ ...rBase, width:86,  height:86,  animation:"ring2 2.8s ease-in-out 0.4s infinite" }} />
        <div style={{ ...rBase, width:70,  height:70,  animation:"ring1 2.8s ease-in-out 0.8s infinite" }} />
        <div style={{ width:54, height:54, borderRadius:"50%", zIndex:2, position:"relative",
          background:"radial-gradient(circle at 35% 35%,#D4A5FF 0%,#7B2FBE 50%,#4A00E0 100%)",
          boxShadow:`0 0 24px 4px ${hex(C.purple,0.7)},0 0 16px 2px ${hex(C.blue,0.3)}`,
          display:"flex", alignItems:"center", justifyContent:"center",
          animation:"breathe 2.8s ease-in-out infinite" }}>
          <span style={{ color:"#fff", fontSize:21, fontWeight:700 }}>✦</span>
        </div>
      </div>
      <div style={{ flex:1 }}>
        <div style={{ fontSize:24, fontWeight:800, letterSpacing:"-0.5px", lineHeight:1,
          background:`linear-gradient(90deg,${C.purpleLt},${C.blueLt})`,
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Lyra</div>
        <div style={{ color:C.w50, fontSize:11, marginTop:3, marginBottom:12 }}>Your AI Study Companion</div>
        <div style={{ color:"rgba(255,255,255,0.8)", fontSize:13, lineHeight:1.55, marginBottom:14 }}>
          Ask me anything — concepts, doubts, or just chat 💬
        </div>
        <button style={{ padding:"9px 18px", borderRadius:20, border:"none", cursor:"pointer",
          display:"flex", alignItems:"center", gap:6,
          background:`linear-gradient(135deg,${C.purple},${C.blueDk})`,
          boxShadow:`0 4px 14px ${hex(C.purple,0.45)}`, color:"#fff", fontSize:13, fontWeight:600 }}>
          <span>✨</span> Ask Lyra
        </button>
      </div>
    </div>
  );
}

const MISSIONS = [
  { title:"Revise Chapter 4 — Motion",   subject:"Physics",   done:true,  xp:100 },
  { title:"Solve 10 Algebra problems",    subject:"Maths",     done:true,  xp:80  },
  { title:"Read Heredity & Evolution",    subject:"Biology",   done:false, xp:90  },
  { title:"Practice Past Paper — 2023",   subject:"Chemistry", done:false, xp:120 },
];

function TodaysMissionCard() {
  const [tasks, setTasks] = useState(MISSIONS);
  const done = tasks.filter(t => t.done).length;
  return (
    <div style={{ margin:"4px 16px 12px", ...glass(24,C.purple,0.10,0.04), padding:20,
      animation:"fadeUp 0.5s ease-out 0.16s both" }}>
      <div style={{ display:"flex", alignItems:"center", marginBottom:10 }}>
        <span style={{ fontSize:18, marginRight:8 }}>🎯</span>
        <span style={{ color:"#fff", fontWeight:700, fontSize:15 }}>Today's Mission</span>
        <span style={{ marginLeft:"auto", color:C.blue, fontSize:13, fontWeight:600 }}>{done}/{tasks.length}</span>
      </div>
      <Bar value={done/tasks.length} color={C.blue} />
      <div style={{ marginTop:14 }}>
        {tasks.map((t,i) => (
          <div key={i} onClick={() => setTasks(p => p.map((x,j) => j===i ? {...x,done:!x.done} : x))}
            style={{ display:"flex", alignItems:"center", gap:11, marginBottom:12, cursor:"pointer",
              animation:`fadeUp 0.3s ease-out ${0.06*i+0.22}s both` }}>
            <div style={{ width:22, height:22, borderRadius:"50%", flexShrink:0,
              display:"flex", alignItems:"center", justifyContent:"center",
              background: t.done ? `linear-gradient(135deg,${C.purple},${C.blueDk})` : C.w07,
              border: t.done ? "none" : `1.5px solid ${C.w15}`, transition:"all 0.25s" }}>
              {t.done && <span style={{ color:"#fff", fontSize:13 }}>✓</span>}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ color: t.done ? C.w30 : "#fff", fontSize:13, fontWeight:500,
                textDecoration: t.done ? "line-through" : "none",
                textDecorationColor:"rgba(255,255,255,0.3)" }}>{t.title}</div>
              <div style={{ color:hex(C.purple,0.75), fontSize:11, marginTop:2 }}>{t.subject}</div>
            </div>
            <div style={{ padding:"2px 8px", borderRadius:8,
              background:hex(C.blue,0.12), border:`1px solid ${hex(C.blue,0.2)}`,
              color:hex(C.blue,0.85), fontSize:10, fontWeight:600, flexShrink:0 }}>+{t.xp} XP</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FocusTimerCard() {
  const TOTAL = 25*60;
  const [secs, setSecs] = useState(TOTAL);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSecs(s => s>0 ? s-1 : 0), 1000);
    return () => clearInterval(id);
  }, [running]);
  const pct = secs/TOTAL;
  const circ = 2*Math.PI*38;
  const fmt = (s:number) => `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  return (
    <div style={{ flex:1, ...glass(24,C.blueDk,0.10,0.04), padding:18,
      animation:"fadeUp 0.5s ease-out 0.24s both" }}>
      <div style={{ display:"flex", alignItems:"center", marginBottom:12 }}>
        <span style={{ fontSize:14, marginRight:6 }}>⏱️</span>
        <span style={{ color:"#fff", fontWeight:700, fontSize:13 }}>Focus Timer</span>
        {running && <span style={{ marginLeft:"auto", background:hex(C.green,0.15), color:C.green,
          fontSize:9, fontWeight:700, letterSpacing:1, padding:"2px 7px", borderRadius:8 }}>FOCUS</span>}
      </div>
      <div style={{ display:"flex", justifyContent:"center", marginBottom:12 }}>
        <svg width={88} height={88} style={{ transform:"rotate(-90deg)" }}>
          <circle cx={44} cy={44} r={38} fill="none" stroke={C.w07} strokeWidth={3}/>
          <circle cx={44} cy={44} r={38} fill="none"
            stroke={running ? C.blue : hex(C.blue,0.45)} strokeWidth={3}
            strokeDasharray={circ} strokeDashoffset={circ*(1-pct)}
            strokeLinecap="round" style={{ transition:"stroke-dashoffset 1s linear" }}/>
          <text x={44} y={44} textAnchor="middle" dominantBaseline="central"
            style={{ transform:"rotate(90deg)", transformOrigin:"44px 44px",
              fill: running ? "#fff" : C.w50, fontSize:14, fontWeight:800,
              fontFamily:"Inter,sans-serif", letterSpacing:-0.5 }}>{fmt(secs)}</text>
        </svg>
      </div>
      <div style={{ display:"flex", gap:7 }}>
        <button onClick={() => setRunning(r=>!r)} style={{ flex:1, padding:"9px 0", borderRadius:12, border:"none", cursor:"pointer",
          background: running ? `linear-gradient(135deg,${C.red},#B71C1C)` : `linear-gradient(135deg,${C.blueDk},#00A6CC)`,
          boxShadow:`0 3px 10px ${running ? hex(C.red,0.4) : hex(C.blue,0.4)}`,
          color:"#fff", fontWeight:700, fontSize:13, transition:"all 0.25s" }}>
          {running ? "Pause" : "Start"}
        </button>
        <button onClick={() => { setRunning(false); setSecs(TOTAL); }}
          style={{ width:36, height:36, borderRadius:12, border:`1px solid ${C.w15}`,
            background:C.w07, cursor:"pointer", color:C.w50, fontSize:16 }}>↺</button>
      </div>
      <div style={{ color:C.w30, fontSize:10, textAlign:"center", marginTop:9, letterSpacing:"0.3px" }}>Pomodoro · 25 min</div>
    </div>
  );
}

function QuickStatsCard() {
  return (
    <div style={{ flex:1, ...glass(24,C.purpleDk,0.10,0.04), padding:18,
      animation:"fadeUp 0.5s ease-out 0.28s both" }}>
      <div style={{ display:"flex", alignItems:"center", marginBottom:14 }}>
        <span style={{ fontSize:14, marginRight:6 }}>⚡</span>
        <span style={{ color:"#fff", fontWeight:700, fontSize:13 }}>Progress</span>
      </div>
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", marginBottom:12 }}>
        <div style={{ width:56, height:56, borderRadius:"50%",
          background:`linear-gradient(135deg,${C.purple},${C.purpleDk})`,
          boxShadow:`0 0 16px 2px ${hex(C.purple,0.5)}`,
          display:"flex", alignItems:"center", justifyContent:"center",
          animation:"levelPulse 2.5s ease-in-out infinite" }}>
          <span style={{ color:"#fff", fontSize:22, fontWeight:900 }}>3</span>
        </div>
        <div style={{ color:C.w50, fontSize:11, fontWeight:500, marginTop:6 }}>Level 3 Scholar</div>
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
        <span style={{ color:C.w30, fontSize:10, fontWeight:600, letterSpacing:"0.5px" }}>XP</span>
        <span style={{ color:hex(C.purpleLt,0.8), fontSize:10, fontWeight:600 }}>340 / 500</span>
      </div>
      <Bar value={340/500} color={C.purple} />
      <div style={{ display:"flex", justifyContent:"space-around", marginTop:12 }}>
        {[["🔥","7d","Streak"],["💰","1.2k","Coins"]].map(([ic,v,l]) => (
          <div key={l as string} style={{ textAlign:"center" }}>
            <div style={{ fontSize:18 }}>{ic}</div>
            <div style={{ color:"#fff", fontSize:13, fontWeight:700, marginTop:1 }}>{v}</div>
            <div style={{ color:C.w30, fontSize:10 }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const STUDY_SUBJECTS = [
  { name:"Physics",   emoji:"⚡", done:6,  total:12, color:C.purple,  colorDk:C.purpleDk },
  { name:"Maths",     emoji:"📐", done:9,  total:14, color:C.blue,    colorDk:C.blueDk   },
  { name:"Chemistry", emoji:"🧪", done:4,  total:12, color:C.green,   colorDk:C.greenDk  },
  { name:"Biology",   emoji:"🌿", done:3,  total:10, color:C.orange,  colorDk:C.orangeDk },
];

function StudyProgressCard() {
  return (
    <div style={{ margin:"12px 16px 0", ...glass(24,C.purple,0.08,0.03), padding:20,
      animation:"fadeUp 0.5s ease-out 0.32s both" }}>
      <div style={{ display:"flex", alignItems:"center", marginBottom:18 }}>
        <span style={{ fontSize:18, marginRight:8 }}>📊</span>
        <span style={{ color:"#fff", fontWeight:700, fontSize:15 }}>Study Progress</span>
        <span style={{ marginLeft:"auto", color:hex(C.purple,0.75), fontSize:11, fontWeight:500 }}>Chapter tracker</span>
      </div>
      {STUDY_SUBJECTS.map((s,i) => {
        const pct = Math.round((s.done/s.total)*100);
        return (
          <div key={s.name} style={{ marginBottom:14, animation:`fadeUp 0.35s ease-out ${0.08*i+0.34}s both` }}>
            <div style={{ display:"flex", alignItems:"center", marginBottom:7 }}>
              <span style={{ fontSize:15, marginRight:10 }}>{s.emoji}</span>
              <span style={{ color:"#fff", fontSize:13, fontWeight:500, flex:1 }}>{s.name}</span>
              <span style={{ color:C.w30, fontSize:11, marginRight:8 }}>{s.done}/{s.total} ch</span>
              <span style={{ color:s.color, fontSize:12, fontWeight:700, minWidth:34, textAlign:"right" }}>{pct}%</span>
            </div>
            <Bar value={s.done/s.total} color={s.color} />
          </div>
        );
      })}
    </div>
  );
}

function DashboardScreen() {
  return (
    <div style={{ overflowY:"auto", flex:1, scrollbarWidth:"none" }}>
      <Header />
      <LyraOrbCard />
      <TodaysMissionCard />
      <div style={{ display:"flex", gap:12, padding:"0 16px 12px" }}>
        <FocusTimerCard />
        <QuickStatsCard />
      </div>
      <StudyProgressCard />
      <div style={{ height:20 }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SCREEN 1 — STUDY / CHAPTER TRACKER
═══════════════════════════════════════════════════════════════════════════ */
type ChapterStatus = "done" | "active" | "locked";
interface Chapter { name:string; status:ChapterStatus; xp?:number }

const CHAPTER_DATA: Record<string, Chapter[]> = {
  Physics: [
    { name:"Motion in a Straight Line",  status:"done",   xp:100 },
    { name:"Laws of Motion",              status:"done",   xp:100 },
    { name:"Work, Energy & Power",        status:"done",   xp:100 },
    { name:"Gravitation",                 status:"done",   xp:100 },
    { name:"Thermodynamics",              status:"done",   xp:100 },
    { name:"Waves & Oscillations",        status:"active", xp:90  },
    { name:"Electrostatics",              status:"locked"         },
    { name:"Current Electricity",         status:"locked"         },
    { name:"Magnetism",                   status:"locked"         },
    { name:"Ray & Wave Optics",           status:"locked"         },
    { name:"Modern Physics",              status:"locked"         },
    { name:"Semiconductors",              status:"locked"         },
  ],
  Maths: [
    { name:"Sets, Relations & Functions", status:"done",   xp:100 },
    { name:"Complex Numbers",             status:"done",   xp:100 },
    { name:"Sequences & Series",          status:"done",   xp:100 },
    { name:"Quadratic Equations",         status:"done",   xp:100 },
    { name:"Permutations & Combos",       status:"done",   xp:100 },
    { name:"Binomial Theorem",            status:"done",   xp:100 },
    { name:"Matrices & Determinants",     status:"done",   xp:100 },
    { name:"Limits & Continuity",         status:"done",   xp:100 },
    { name:"Differentiation",             status:"active", xp:80  },
    { name:"Integration",                 status:"locked"         },
    { name:"Differential Equations",      status:"locked"         },
    { name:"Probability",                 status:"locked"         },
    { name:"Vectors & 3D Geometry",       status:"locked"         },
    { name:"Statistics",                  status:"locked"         },
  ],
  Chemistry: [
    { name:"Some Basic Concepts",         status:"done",   xp:100 },
    { name:"Atomic Structure",            status:"done",   xp:100 },
    { name:"Chemical Bonding",            status:"done",   xp:100 },
    { name:"States of Matter",            status:"active", xp:70  },
    { name:"Thermodynamics",              status:"locked"         },
    { name:"Equilibrium",                 status:"locked"         },
    { name:"Redox Reactions",             status:"locked"         },
    { name:"Hydrogen",                    status:"locked"         },
    { name:"S-Block Elements",            status:"locked"         },
    { name:"P-Block Elements",            status:"locked"         },
    { name:"Organic Chemistry Basics",    status:"locked"         },
    { name:"Hydrocarbons",                status:"locked"         },
  ],
  Biology: [
    { name:"The Living World",            status:"done",   xp:100 },
    { name:"Biological Classification",   status:"done",   xp:100 },
    { name:"Plant Kingdom",               status:"active", xp:60  },
    { name:"Animal Kingdom",              status:"locked"         },
    { name:"Morphology of Plants",        status:"locked"         },
    { name:"Anatomy of Plants",           status:"locked"         },
    { name:"Cell: The Unit of Life",      status:"locked"         },
    { name:"Cell Division",               status:"locked"         },
    { name:"Photosynthesis",              status:"locked"         },
    { name:"Respiration in Plants",       status:"locked"         },
  ],
};

const SUBJECT_META = [
  { name:"Physics",   emoji:"⚡", color:C.purple, colorDk:C.purpleDk, glow:hex(C.purple,0.55) },
  { name:"Maths",     emoji:"📐", color:C.blue,   colorDk:C.blueDk,   glow:hex(C.blue,0.5)   },
  { name:"Chemistry", emoji:"🧪", color:C.green,  colorDk:C.greenDk,  glow:hex(C.green,0.5)  },
  { name:"Biology",   emoji:"🌿", color:C.orange, colorDk:C.orangeDk, glow:hex(C.orange,0.5) },
];

/** Neon circular progress ring — SVG */
function NeonRing({ done, total, color, glow, emoji, animKey }:
  { done:number; total:number; color:string; glow:string; emoji:string; animKey:string }) {
  const R = 54, cx = 66, cy = 66, stroke = 6;
  const circ = 2*Math.PI*R;
  const pct   = done/total;
  const offset = circ*(1-pct);
  const pctLabel = Math.round(pct*100);
  return (
    <div key={animKey} style={{ position:"relative", width:132, height:132, flexShrink:0 }}>
      <svg width={132} height={132} style={{ transform:"rotate(-90deg)" }}>
        {/* Track */}
        <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.w07} strokeWidth={stroke}/>
        {/* Neon progress arc */}
        <circle cx={cx} cy={cy} r={R} fill="none"
          stroke={color} strokeWidth={stroke}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ filter:`drop-shadow(0 0 6px ${glow}) drop-shadow(0 0 12px ${glow})`,
            transition:"stroke-dashoffset 0.9s cubic-bezier(0.34,1.56,0.64,1)" }}/>
      </svg>
      {/* Centre label */}
      <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column",
        alignItems:"center", justifyContent:"center", gap:2 }}>
        <span style={{ fontSize:26 }}>{emoji}</span>
        <span style={{ color:"#fff", fontSize:17, fontWeight:800 }}>{pctLabel}%</span>
        <span style={{ color:C.w30, fontSize:10 }}>{done}/{total} ch</span>
      </div>
    </div>
  );
}

function ChapterCard({ ch, idx, color, glow, animKey }:
  { ch:Chapter; idx:number; color:string; glow:string; animKey:string }) {
  const isDone   = ch.status === "done";
  const isActive = ch.status === "active";
  const isLocked = ch.status === "locked";

  const iconBg = isDone
    ? `linear-gradient(135deg,${color},${color}99)`
    : isActive
      ? `linear-gradient(135deg,${color}40,${color}22)`
      : C.w07;

  const icon = isDone ? "✓" : isActive ? "▶" : "🔒";
  const iconColor = isDone ? "#fff" : isActive ? color : C.w30;

  return (
    <div style={{ display:"flex", alignItems:"center", gap:12,
      padding:"13px 14px", borderRadius:18, marginBottom:8,
      background: isActive
        ? `linear-gradient(135deg,${hex(color,0.12)},${hex(color,0.04)})`
        : C.w05,
      border: isActive
        ? `1px solid ${hex(color,0.3)}`
        : `1px solid ${C.w10}`,
      boxShadow: isActive ? `0 0 16px ${hex(color,0.12)}` : "none",
      animation:`cardSlide 0.32s ease-out ${idx*0.045+0.05}s both`,
      opacity: isLocked ? 0.55 : 1,
      transition:"all 0.2s" }}>

      {/* Status icon */}
      <div style={{ width:32, height:32, borderRadius:10, flexShrink:0,
        background:iconBg, display:"flex", alignItems:"center", justifyContent:"center",
        boxShadow: isDone ? `0 0 10px ${hex(color,0.4)}` : "none",
        border: isActive ? `1px solid ${hex(color,0.35)}` : "none" }}>
        <span style={{ color:iconColor, fontSize:isDone?14:13, fontWeight:700 }}>{icon}</span>
      </div>

      {/* Text */}
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ color: isLocked ? C.w30 : "#fff", fontSize:13, fontWeight:isActive?600:500,
          whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{ch.name}</div>
        {isActive && (
          <div style={{ color, fontSize:10, fontWeight:600, marginTop:3, letterSpacing:"0.3px" }}>
            IN PROGRESS
          </div>
        )}
        {isDone && (
          <div style={{ color:C.w30, fontSize:10, marginTop:3 }}>Completed</div>
        )}
      </div>

      {/* XP badge or status tag */}
      {isDone && ch.xp && (
        <div style={{ padding:"3px 9px", borderRadius:8, flexShrink:0,
          background:hex(color,0.14), border:`1px solid ${hex(color,0.25)}`,
          color:hex(color,0.9), fontSize:10, fontWeight:700 }}>+{ch.xp}</div>
      )}
      {isActive && (
        <div style={{ padding:"5px 12px", borderRadius:10, flexShrink:0, cursor:"pointer",
          background:`linear-gradient(135deg,${color},${color}99)`,
          boxShadow:`0 2px 10px ${glow}`,
          color:"#fff", fontSize:11, fontWeight:700 }}>Resume</div>
      )}
      {isLocked && (
        <span style={{ color:C.w15, fontSize:14 }}>🔒</span>
      )}
    </div>
  );
}

function StudyScreen() {
  const [selIdx, setSelIdx] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const meta     = SUBJECT_META[selIdx];
  const chapters = CHAPTER_DATA[meta.name];
  const done     = chapters.filter(c => c.status==="done").length;
  const total    = chapters.length;

  // Reset scroll when subject changes
  useEffect(() => {
    scrollRef.current?.scrollTo({ top:0 });
  }, [selIdx]);

  return (
    <div style={{ display:"flex", flexDirection:"column", flex:1, overflow:"hidden" }}>

      {/* ── Sticky top ── */}
      <div style={{ flexShrink:0, padding:"16px 16px 0", animation:"fadeUp 0.4s ease-out both" }}>
        {/* Screen title */}
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
          <div style={{ width:36, height:36, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center",
            background:`linear-gradient(135deg,${C.purple},${C.blueDk})`,
            boxShadow:`0 4px 14px ${hex(C.purple,0.5)}` }}>
            <span style={{ fontSize:18 }}>📚</span>
          </div>
          <div>
            <div style={{ color:"#fff", fontSize:20, fontWeight:800, letterSpacing:"-0.4px" }}>Chapter Tracker</div>
            <div style={{ color:C.w30, fontSize:11 }}>Track every chapter across subjects</div>
          </div>
        </div>

        {/* Subject pills */}
        <div style={{ display:"flex", gap:8, overflowX:"auto", scrollbarWidth:"none",
          paddingBottom:2, marginBottom:18 }}>
          {SUBJECT_META.map((s,i) => {
            const sel = i===selIdx;
            return (
              <button key={s.name} onClick={() => setSelIdx(i)}
                style={{ display:"flex", alignItems:"center", gap:6,
                  padding:"8px 14px", borderRadius:20, border:"none", cursor:"pointer", flexShrink:0,
                  background: sel
                    ? `linear-gradient(135deg,${s.color},${s.colorDk})`
                    : hex(s.color,0.10),
                  border: sel ? "none" : `1px solid ${hex(s.color,0.22)}`,
                  boxShadow: sel ? `0 4px 14px ${s.glow}` : "none",
                  color: sel ? "#fff" : hex(s.color,0.75),
                  fontSize:13, fontWeight: sel ? 700 : 500,
                  transform: sel ? "scale(1.05)" : "scale(1)",
                  transition:"all 0.22s ease" }}>
                <span>{s.emoji}</span> {s.name}
              </button>
            );
          })}
        </div>

        {/* Progress ring + summary row */}
        <div key={`ring-${selIdx}`}
          style={{ ...glass(24,meta.color,0.11,0.04), padding:"18px 20px",
            display:"flex", alignItems:"center", gap:18, marginBottom:16,
            animation:"fadeUp 0.35s ease-out both" }}>
          <NeonRing done={done} total={total} color={meta.color} glow={meta.glow}
            emoji={meta.emoji} animKey={`neon-${selIdx}`} />
          <div style={{ flex:1 }}>
            <div style={{ color:"#fff", fontSize:18, fontWeight:800, letterSpacing:"-0.3px",
              marginBottom:6 }}>{meta.name}</div>
            {/* Mini stat rows */}
            {[
              ["✅ Completed", done,             meta.color  ],
              ["▶ In Progress", chapters.filter(c=>c.status==="active").length, C.orange ],
              ["🔒 Locked",    chapters.filter(c=>c.status==="locked").length, C.w30   ],
            ].map(([label,val,col]) => (
              <div key={label as string} style={{ display:"flex", justifyContent:"space-between",
                alignItems:"center", marginBottom:5 }}>
                <span style={{ color:C.w50, fontSize:12 }}>{label as string}</span>
                <span style={{ color:col as string, fontSize:13, fontWeight:700 }}>{val as number}</span>
              </div>
            ))}
            {/* Mini progress bar */}
            <div style={{ marginTop:8 }}>
              <Bar value={done/total} color={meta.color} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Scrollable chapter list ── */}
      <div ref={scrollRef} style={{ flex:1, overflowY:"auto", padding:"0 16px",
        scrollbarWidth:"none", WebkitOverflowScrolling:"touch" }}>
        <div style={{ color:C.w30, fontSize:11, fontWeight:600, letterSpacing:"1px",
          marginBottom:10 }}>ALL CHAPTERS</div>
        {chapters.map((ch,i) => (
          <ChapterCard key={`${meta.name}-${i}`} ch={ch} idx={i}
            color={meta.color} glow={meta.glow} animKey={`${meta.name}-${i}-${selIdx}`} />
        ))}
        <div style={{ height:16 }} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SCREEN 2 — LYRA CHAT
═══════════════════════════════════════════════════════════════════════════ */

type MsgRole = "lyra" | "user";
interface Msg { role: MsgRole; text: string; time: string; }

const DUMMY_MSGS: Msg[] = [
  { role:"lyra", text:"Hey Gautam! 👋 Ready to crush today's study session? I noticed you're on a 7-day streak — let's keep it going! 🔥", time:"9:14 AM" },
  { role:"user", text:"Yes! Can you explain the Law of Conservation of Energy? I have a test tomorrow.", time:"9:15 AM" },
  { role:"lyra", text:"Of course! ⚡\n\nThe Law of Conservation of Energy states that energy cannot be created or destroyed — only transformed from one form to another.\n\nThe total energy in an isolated system always remains constant.", time:"9:15 AM" },
  { role:"user", text:"Can you give me a real-life example?", time:"9:16 AM" },
  { role:"lyra", text:"Great question! 🎯 Think of a ball falling from a height:\n\n• At the top → max Potential Energy, zero Kinetic Energy\n• Mid-fall → PE converts to KE\n• Just before hitting the ground → zero PE, max KE\n\nThe total (PE + KE) stays constant throughout. Beautiful, right? ✨", time:"9:16 AM" },
  { role:"user", text:"That makes so much sense! What about friction — doesn't it destroy energy?", time:"9:17 AM" },
  { role:"lyra", text:"Sharp thinking! 🧠 Friction doesn't destroy energy — it converts mechanical energy into heat (thermal energy). The total energy is still conserved, just in a different form.\n\nThis is why your phone gets warm when you use it for a while. 📱🔥", time:"9:17 AM" },
];

function LyraAvatar({ size=28 }: { size?: number }) {
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", flexShrink:0, alignSelf:"flex-start",
      background:"radial-gradient(circle at 35% 35%,#D4A5FF 0%,#7B2FBE 52%,#4A00E0 100%)",
      boxShadow:`0 0 10px 2px ${hex(C.purple,0.55)},0 0 6px 1px ${hex(C.blue,0.25)}`,
      display:"flex", alignItems:"center", justifyContent:"center",
      animation:"breathe 2.8s ease-in-out infinite" }}>
      <span style={{ color:"#fff", fontSize:size*0.42, fontWeight:700, lineHeight:1 }}>✦</span>
    </div>
  );
}

function LyraBubble({ msg, idx }: { msg: Msg; idx: number }) {
  const lines = msg.text.split("\n");
  return (
    <div style={{ display:"flex", gap:8, alignItems:"flex-start", maxWidth:"82%",
      alignSelf:"flex-start", animation:`fadeUp 0.35s ease-out ${idx*0.07}s both` }}>
      <LyraAvatar size={28} />
      <div>
        <div style={{
          backdropFilter:"blur(24px)", WebkitBackdropFilter:"blur(24px)",
          background:`linear-gradient(135deg,${hex(C.purple,0.26)},${hex(C.blue,0.10)})`,
          border:`1px solid ${hex(C.purple,0.32)}`,
          borderRadius:"4px 18px 18px 18px",
          padding:"11px 14px",
          boxShadow:`0 2px 16px ${hex(C.purple,0.18)},inset 0 1px 0 ${hex(C.w100,0.07)}`,
        }}>
          {lines.map((line, i) => (
            line === ""
              ? <div key={i} style={{ height:6 }} />
              : <p key={i} style={{ color:"rgba(240,235,255,0.92)", fontSize:13,
                  lineHeight:1.6, margin:0 }}>{line}</p>
          ))}
        </div>
        <div style={{ color:C.w30, fontSize:10, marginTop:4, marginLeft:4 }}>{msg.time}</div>
      </div>
    </div>
  );
}

function UserBubble({ msg, idx }: { msg: Msg; idx: number }) {
  return (
    <div style={{ display:"flex", justifyContent:"flex-end",
      animation:`fadeUp 0.32s ease-out ${idx*0.07}s both` }}>
      <div style={{ maxWidth:"76%" }}>
        <div style={{
          backdropFilter:"blur(20px)", WebkitBackdropFilter:"blur(20px)",
          background:`linear-gradient(135deg,${hex(C.w100,0.13)},${hex(C.w100,0.07)})`,
          border:`1px solid ${hex(C.w100,0.18)}`,
          borderRadius:"18px 4px 18px 18px",
          padding:"11px 14px",
          boxShadow:`inset 0 1px 0 ${hex(C.w100,0.1)}`,
        }}>
          <p style={{ color:"rgba(255,255,255,0.88)", fontSize:13, lineHeight:1.6, margin:0 }}>{msg.text}</p>
        </div>
        <div style={{ color:C.w30, fontSize:10, marginTop:4, textAlign:"right", marginRight:4 }}>{msg.time}</div>
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div style={{ display:"flex", gap:8, alignItems:"flex-start", alignSelf:"flex-start",
      animation:"fadeUp 0.35s ease-out 0.55s both" }}>
      <LyraAvatar size={28} />
      <div style={{
        backdropFilter:"blur(24px)", WebkitBackdropFilter:"blur(24px)",
        background:`linear-gradient(135deg,${hex(C.purple,0.24)},${hex(C.blue,0.09)})`,
        border:`1px solid ${hex(C.purple,0.28)}`,
        borderRadius:"4px 18px 18px 18px",
        padding:"14px 18px",
        display:"flex", gap:5, alignItems:"center",
        boxShadow:`0 2px 16px ${hex(C.purple,0.15)}`,
      }}>
        {[0,1,2].map(i => (
          <div key={i} style={{ width:7, height:7, borderRadius:"50%",
            background:`linear-gradient(135deg,${C.purpleLt},${C.blue})`,
            boxShadow:`0 0 6px ${hex(C.purple,0.6)}`,
            animation:`dotBounce 1.1s ease-in-out ${i*0.18}s infinite` }} />
        ))}
      </div>
    </div>
  );
}

function LyraScreen() {
  const [inputVal, setInputVal] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  return (
    <div style={{ display:"flex", flexDirection:"column", flex:1, overflow:"hidden" }}>

      {/* ── Header ── */}
      <div style={{ flexShrink:0, padding:"14px 18px 10px",
        backdropFilter:"blur(24px)", WebkitBackdropFilter:"blur(24px)",
        background:`linear-gradient(to bottom,${hex(C.black,0.7)},${hex(C.black,0.0)})`,
        display:"flex", alignItems:"center", gap:12,
        animation:"fadeUp 0.4s ease-out both" }}>

        {/* Orb + pulse rings */}
        <div style={{ position:"relative", width:44, height:44, display:"flex",
          alignItems:"center", justifyContent:"center", flexShrink:0 }}>
          <div style={{ position:"absolute", width:44, height:44, borderRadius:"50%",
            border:`1px solid ${hex(C.purple,0.32)}`, animation:"ring3 2.8s ease-in-out infinite" }} />
          <div style={{ position:"absolute", width:36, height:36, borderRadius:"50%",
            border:`1px solid ${hex(C.purple,0.45)}`, animation:"ring2 2.8s ease-in-out 0.4s infinite" }} />
          <div style={{ width:28, height:28, borderRadius:"50%", zIndex:1,
            background:"radial-gradient(circle at 35% 35%,#D4A5FF 0%,#7B2FBE 52%,#4A00E0 100%)",
            boxShadow:`0 0 14px 3px ${hex(C.purple,0.65)},0 0 8px 2px ${hex(C.blue,0.3)}`,
            display:"flex", alignItems:"center", justifyContent:"center",
            animation:"breathe 2.8s ease-in-out infinite" }}>
            <span style={{ color:"#fff", fontSize:13, fontWeight:700 }}>✦</span>
          </div>
        </div>

        {/* Name + status */}
        <div style={{ flex:1 }}>
          <div style={{ display:"flex", alignItems:"center", gap:7 }}>
            <span style={{ fontSize:18, fontWeight:800, letterSpacing:"-0.3px",
              background:`linear-gradient(90deg,${C.purpleLt},${C.blueLt})`,
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Lyra</span>
            {/* Animated online dot */}
            <div style={{ width:7, height:7, borderRadius:"50%", background:C.green,
              boxShadow:`0 0 6px ${C.green}`, animation:"levelPulse 2s ease-in-out infinite" }} />
            <span style={{ color:C.green, fontSize:10, fontWeight:600, letterSpacing:"0.3px" }}>Online</span>
          </div>
          <div style={{ color:C.w30, fontSize:11, marginTop:1 }}>Your personal AI study mentor</div>
        </div>

        {/* Info icon */}
        <div style={{ width:34, height:34, borderRadius:10,
          backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)",
          background:C.w07, border:`1px solid ${C.w15}`,
          display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
          <span style={{ color:C.w50, fontSize:15 }}>⋯</span>
        </div>
      </div>

      {/* ── Messages ── */}
      <div ref={scrollRef} style={{ flex:1, overflowY:"auto", scrollbarWidth:"none",
        WebkitOverflowScrolling:"touch", padding:"8px 14px",
        display:"flex", flexDirection:"column", gap:14 }}>

        {/* Date chip */}
        <div style={{ alignSelf:"center", padding:"4px 14px", borderRadius:20,
          background:C.w07, border:`1px solid ${C.w10}`,
          color:C.w30, fontSize:10, fontWeight:600, letterSpacing:"0.5px" }}>
          TODAY
        </div>

        {/* Chat messages */}
        {DUMMY_MSGS.map((msg, i) =>
          msg.role === "lyra"
            ? <LyraBubble key={i} msg={msg} idx={i} />
            : <UserBubble key={i} msg={msg} idx={i} />
        )}

        {/* Typing indicator */}
        <TypingIndicator />

        <div style={{ height:4 }} />
      </div>

      {/* ── Input bar ── */}
      <div style={{ flexShrink:0, padding:"10px 14px 14px",
        backdropFilter:"blur(28px)", WebkitBackdropFilter:"blur(28px)",
        background:`linear-gradient(to top,${hex(C.black,0.85)},${hex(C.black,0.0)})` }}>

        {/* Quick prompts */}
        <div style={{ display:"flex", gap:6, marginBottom:10, overflowX:"auto", scrollbarWidth:"none" }}>
          {["Explain a concept 🧠","Give me a quiz ✏️","Summarise notes 📋","Help me revise 🎯"].map(p => (
            <button key={p} onClick={() => setInputVal(p)}
              style={{ padding:"5px 12px", borderRadius:14, border:`1px solid ${hex(C.purple,0.28)}`,
                background:hex(C.purple,0.10), color:hex(C.purpleLt,0.85),
                fontSize:11, fontWeight:500, cursor:"pointer", flexShrink:0, whiteSpace:"nowrap" }}>
              {p}
            </button>
          ))}
        </div>

        {/* Text input row */}
        <div style={{ display:"flex", alignItems:"flex-end", gap:10 }}>
          {/* Input pill */}
          <div style={{ flex:1, display:"flex", alignItems:"center", gap:8,
            backdropFilter:"blur(20px)", WebkitBackdropFilter:"blur(20px)",
            background:`linear-gradient(135deg,${hex(C.purple,0.14)},${hex(C.blue,0.06)})`,
            border:`1.5px solid ${hex(C.purple,0.38)}`,
            borderRadius:22,
            boxShadow:`0 0 18px ${hex(C.purple,0.22)},0 0 32px ${hex(C.blue,0.08)},inset 0 1px 0 ${hex(C.w100,0.08)}`,
            padding:"10px 14px" }}>
            <input
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              placeholder="Ask Lyra anything…"
              style={{ flex:1, background:"none", border:"none", outline:"none",
                color:"rgba(240,235,255,0.9)", fontSize:14,
                fontFamily:"inherit", caretColor:C.purpleLt }}/>
            {/* Mic icon */}
            <span style={{ color:hex(C.purpleLt,0.5), fontSize:16, cursor:"pointer",
              flexShrink:0 }}>🎤</span>
          </div>

          {/* Send button */}
          <button
            style={{ width:46, height:46, borderRadius:"50%", border:"none", cursor:"pointer", flexShrink:0,
              background: inputVal.trim()
                ? `linear-gradient(135deg,${C.purple},${C.blueDk})`
                : hex(C.w100,0.08),
              boxShadow: inputVal.trim()
                ? `0 0 18px ${hex(C.purple,0.55)},0 0 8px ${hex(C.blue,0.3)}`
                : "none",
              display:"flex", alignItems:"center", justifyContent:"center",
              transition:"all 0.25s ease",
              border: inputVal.trim() ? "none" : `1px solid ${C.w15}` as any }}>
            <span style={{ fontSize:18, transform:"rotate(45deg)", display:"block",
              filter: inputVal.trim() ? "none" : "opacity(0.3)" }}>➤</span>
          </button>
        </div>

        {/* Footer hint */}
        <div style={{ color:C.w15, fontSize:10, textAlign:"center", marginTop:8, letterSpacing:"0.3px" }}>
          Lyra is your personal AI study mentor — always here to help 🌟
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SCREEN 3 — CONNECT
═══════════════════════════════════════════════════════════════════════════ */
const LEADERBOARD = [
  { rank:1, name:"Aryan S.",   xp:"4,280", badge:"🏆" },
  { rank:2, name:"Sneha R.",   xp:"3,990", badge:"🥈" },
  { rank:3, name:"Gautam",     xp:"3,720", badge:"🥉", isYou:true },
  { rank:4, name:"Priya M.",   xp:"3,460", badge:null  },
  { rank:5, name:"Rahul K.",   xp:"3,200", badge:null  },
];

function ConnectScreen() {
  return (
    <div style={{ overflowY:"auto", flex:1, scrollbarWidth:"none", padding:"16px 16px 0" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20,
        animation:"fadeUp 0.4s ease-out both" }}>
        <div style={{ width:36, height:36, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center",
          background:`linear-gradient(135deg,${C.blue},${C.blueDk})`, boxShadow:`0 4px 14px ${hex(C.blue,0.5)}` }}>
          <span style={{ fontSize:18 }}>🌐</span>
        </div>
        <div>
          <div style={{ color:"#fff", fontSize:20, fontWeight:800, letterSpacing:"-0.4px" }}>Connect</div>
          <div style={{ color:C.w30, fontSize:11 }}>Study together, compete, grow</div>
        </div>
      </div>

      {/* Leaderboard card */}
      <div style={{ ...glass(24,C.blue,0.08,0.04), padding:20, marginBottom:12,
        animation:"fadeUp 0.4s ease-out 0.1s both" }}>
        <div style={{ display:"flex", alignItems:"center", marginBottom:16 }}>
          <span style={{ fontSize:16, marginRight:8 }}>🏆</span>
          <span style={{ color:"#fff", fontSize:15, fontWeight:700 }}>Weekly Leaderboard</span>
        </div>
        {LEADERBOARD.map((u,i) => (
          <div key={u.rank} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10,
            padding:"10px 12px", borderRadius:14,
            background: u.isYou ? hex(C.blue,0.12) : C.w05,
            border: u.isYou ? `1px solid ${hex(C.blue,0.25)}` : `1px solid ${C.w07}`,
            animation:`cardSlide 0.28s ease-out ${i*0.05+0.1}s both` }}>
            <span style={{ fontSize:16, minWidth:24 }}>{u.badge ?? `#${u.rank}`}</span>
            <span style={{ flex:1, color: u.isYou ? "#fff" : C.w70, fontSize:13, fontWeight: u.isYou ? 700:500 }}>
              {u.name}{u.isYou ? " (You)":""}
            </span>
            <span style={{ color:C.blue, fontSize:12, fontWeight:700 }}>{u.xp} XP</span>
          </div>
        ))}
      </div>

      {/* Placeholder features */}
      {[["👥","Study Rooms","Live group study sessions"],["📢","Challenges","Weekly academic challenges"]].map(([ic,t,s],i) => (
        <div key={t as string} style={{ ...glass(20,C.purple,0.06,0.02), padding:"14px 18px", marginBottom:10,
          display:"flex", alignItems:"center", gap:14, animation:`fadeUp 0.4s ease-out ${(i+2)*0.1}s both` }}>
          <span style={{ fontSize:26 }}>{ic}</span>
          <div>
            <div style={{ color:"#fff", fontSize:14, fontWeight:600 }}>{t as string}</div>
            <div style={{ color:C.w30, fontSize:12, marginTop:2 }}>{s as string}</div>
          </div>
          <div style={{ marginLeft:"auto", padding:"4px 12px", borderRadius:12,
            background:C.w07, border:`1px solid ${C.w10}`, color:C.w30, fontSize:11 }}>Soon</div>
        </div>
      ))}
      <div style={{ height:16 }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SCREEN 4 — PROFILE
═══════════════════════════════════════════════════════════════════════════ */
const ACHIEVEMENTS = [
  { icon:"🔥", label:"7-Day Streak",  sub:"Consistency king"  },
  { icon:"⚡", label:"Level 3",       sub:"Scholar rank"       },
  { icon:"📚", label:"22 Chapters",   sub:"Total completed"   },
  { icon:"🎯", label:"Mission Pro",   sub:"10 tasks done"     },
];

function ProfileScreen() {
  return (
    <div style={{ overflowY:"auto", flex:1, scrollbarWidth:"none", padding:"16px 16px 0" }}>
      {/* Avatar header */}
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", marginBottom:20,
        animation:"fadeUp 0.4s ease-out both" }}>
        <div style={{ width:72, height:72, borderRadius:"50%", marginBottom:10,
          background:`linear-gradient(135deg,${C.purple},${C.blueDk})`,
          boxShadow:`0 0 28px 4px ${hex(C.purple,0.55)},0 0 16px 2px ${hex(C.blue,0.3)}`,
          display:"flex", alignItems:"center", justifyContent:"center",
          animation:"levelPulse 2.5s ease-in-out infinite" }}>
          <span style={{ color:"#fff", fontSize:28, fontWeight:900 }}>G</span>
        </div>
        <div style={{ color:"#fff", fontSize:22, fontWeight:800, letterSpacing:"-0.4px" }}>Gautam</div>
        <div style={{ color:C.w30, fontSize:12, marginTop:3 }}>Class 10 · Science Stream</div>
        <div style={{ display:"flex", gap:8, marginTop:12 }}>
          {[["⚡","Level 3"],["🔥","7-Day"],["💰","1.2k XP"]].map(([ic,v]) => (
            <div key={v as string} style={{ ...glassPill(), borderRadius:20, padding:"5px 12px",
              display:"flex", alignItems:"center", gap:5 }}>
              <span style={{ fontSize:12 }}>{ic}</span>
              <span style={{ color:"#fff", fontSize:11, fontWeight:600 }}>{v as string}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display:"flex", gap:10, marginBottom:14, animation:"fadeUp 0.4s ease-out 0.1s both" }}>
        {[["22","Chapters"],["4","Subjects"],["340","XP Today"]].map(([v,l]) => (
          <div key={l as string} style={{ flex:1, ...glass(18,C.purple,0.08,0.03), padding:"14px 0",
            textAlign:"center" }}>
            <div style={{ color:"#fff", fontSize:20, fontWeight:800 }}>{v}</div>
            <div style={{ color:C.w30, fontSize:10, marginTop:3 }}>{l as string}</div>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div style={{ ...glass(24,C.purple,0.08,0.03), padding:20, marginBottom:12,
        animation:"fadeUp 0.4s ease-out 0.18s both" }}>
        <div style={{ display:"flex", alignItems:"center", marginBottom:14 }}>
          <span style={{ fontSize:16, marginRight:8 }}>🏅</span>
          <span style={{ color:"#fff", fontSize:15, fontWeight:700 }}>Achievements</span>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          {ACHIEVEMENTS.map((a,i) => (
            <div key={a.label} style={{ padding:"12px 14px", borderRadius:16,
              background:`linear-gradient(135deg,${hex(C.purple,0.14)},${hex(C.blue,0.05)})`,
              border:`1px solid ${C.w10}`,
              animation:`fadeUp 0.3s ease-out ${i*0.07+0.22}s both` }}>
              <span style={{ fontSize:22 }}>{a.icon}</span>
              <div style={{ color:"#fff", fontSize:12, fontWeight:700, marginTop:6 }}>{a.label}</div>
              <div style={{ color:C.w30, fontSize:10, marginTop:2 }}>{a.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Settings rows */}
      {[["⚙️","Settings"],["🔔","Notifications"],["🎨","Appearance"],["🚪","Sign Out"]].map(([ic,l],i) => (
        <div key={l as string} style={{ ...glass(16,C.purple,0.05,0.02), padding:"14px 16px",
          marginBottom:8, display:"flex", alignItems:"center", gap:12, cursor:"pointer",
          animation:`fadeUp 0.3s ease-out ${i*0.06+0.35}s both` }}>
          <span style={{ fontSize:18 }}>{ic}</span>
          <span style={{ color: l==="Sign Out" ? C.red : "#fff", fontSize:14, fontWeight:500 }}>{l as string}</span>
          <span style={{ marginLeft:"auto", color:C.w30, fontSize:16 }}>›</span>
        </div>
      ))}
      <div style={{ height:16 }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   FLOATING NAV BAR
═══════════════════════════════════════════════════════════════════════════ */
const NAV = [
  { icon:"🏠", label:"Home"    },
  { icon:"📚", label:"Study"   },
  { icon:null,  label:"Lyra"   },
  { icon:"🌐", label:"Connect" },
  { icon:"👤", label:"Profile" },
];

function FloatingNav({ active, onTab }:{ active:number; onTab:(i:number)=>void }) {
  return (
    <div style={{ padding:"0 18px 14px", flexShrink:0, animation:"navIn 0.5s ease-out 0.2s both" }}>
      <div style={{ position:"relative", height:76 }}>
        {/* Glass pill */}
        <div style={{ ...glassPill(), borderRadius:36, height:62,
          position:"absolute", bottom:0, left:0, right:0,
          display:"flex", alignItems:"center" }}>
          {NAV.map((item,i) => {
            if (i===2) return <div key={i} style={{ flex:1 }}/>;
            const sel = active===i;
            return (
              <div key={i} onClick={() => onTab(i)}
                style={{ flex:1, display:"flex", flexDirection:"column",
                  alignItems:"center", cursor:"pointer", gap:2, paddingBottom:2 }}>
                <div style={{ padding:"5px 8px", borderRadius:11,
                  background: sel ? hex(C.purple,0.22) : "transparent",
                  transition:"background 0.22s" }}>
                  <span style={{ fontSize:20 }}>{item.icon}</span>
                </div>
                <span style={{ fontSize:10, fontWeight: sel?700:400,
                  color: sel ? C.purpleLt : C.w30, transition:"color 0.22s" }}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
        {/* Raised Lyra orb */}
        <div onClick={() => onTab(2)}
          style={{ position:"absolute", bottom:18, left:"50%", transform:"translateX(-50%)",
            display:"flex", flexDirection:"column", alignItems:"center", cursor:"pointer", gap:3, zIndex:2 }}>
          <div style={{ width: active===2?56:52, height: active===2?56:52, borderRadius:"50%",
            transition:"all 0.28s ease",
            background: active===2
              ? `linear-gradient(135deg,${C.purpleLt},${C.blueDk})`
              : `linear-gradient(135deg,${C.purple},${C.purpleDk})`,
            border:`1.5px solid ${C.w15}`,
            boxShadow:`0 0 ${active===2?28:16}px ${hex(C.purple,active===2?0.7:0.4)},0 0 12px ${hex(C.blue,active===2?0.4:0.18)}`,
            display:"flex", alignItems:"center", justifyContent:"center",
            animation:"orbGlow 2.4s ease-in-out infinite" }}>
            <span style={{ color:"#fff", fontSize: active===2?22:20, fontWeight:700 }}>✦</span>
          </div>
          <span style={{ fontSize:10, fontWeight: active===2?700:400,
            color: active===2 ? C.purpleLt : C.w30 }}>Lyra</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ROOT — LUMORA APP SHELL
═══════════════════════════════════════════════════════════════════════════ */
export function Dashboard() {
  const [activeTab, setActiveTab] = useState(0);

  const screens = [
    <DashboardScreen  key="home"    />,
    <StudyScreen      key="study"   />,
    <LyraScreen       key="lyra"    />,
    <ConnectScreen    key="connect" />,
    <ProfileScreen    key="profile" />,
  ];

  return (
    <>
      <style>{KEYFRAMES}</style>
      {/* Page shell — centers a 390 px mobile frame */}
      <div style={{ minHeight:"100vh", background:"#000", display:"flex", justifyContent:"center",
        fontFamily:"'Inter',-apple-system,BlinkMacSystemFont,sans-serif" }}>
        <div style={{ width:390, height:"100vh", position:"relative", display:"flex",
          flexDirection:"column", overflow:"hidden" }}>

          {/* Animated orb background */}
          <div style={{ position:"absolute", inset:0, zIndex:0, pointerEvents:"none" }}>
            <OrbBg />
          </div>

          {/* Top vignette */}
          <div style={{ position:"absolute", top:0, left:0, right:0, height:160, zIndex:1, pointerEvents:"none",
            background:"linear-gradient(to bottom,rgba(0,0,0,0.5),transparent)" }} />

          {/* Active screen */}
          <div style={{ position:"relative", zIndex:2, flex:1, display:"flex",
            flexDirection:"column", overflow:"hidden" }}>
            {screens[activeTab]}
          </div>

          {/* Floating nav */}
          <div style={{ position:"relative", zIndex:3 }}>
            <FloatingNav active={activeTab} onTab={setActiveTab} />
          </div>
        </div>
      </div>
    </>
  );
}
