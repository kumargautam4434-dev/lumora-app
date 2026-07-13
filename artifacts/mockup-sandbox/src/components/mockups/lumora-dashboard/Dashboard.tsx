import { useState, useEffect, CSSProperties } from "react";

/* ─── Tokens ──────────────────────────────────────────────────────────────── */
const C = {
  black: "#000000",
  surface: "#111111",
  surfaceEl: "#1A1A1A",
  purple: "#7B2FBE",
  purpleDk: "#4A00E0",
  purpleLt: "#AB5DE8",
  blue: "#00D4FF",
  blueDk: "#0066FF",
  blueLt: "#5EE8FF",
  success: "#00E676",
  warning: "#FFB74D",
  w100: "rgba(255,255,255,1)",
  w70: "rgba(255,255,255,0.7)",
  w50: "rgba(255,255,255,0.5)",
  w30: "rgba(255,255,255,0.3)",
  w15: "rgba(255,255,255,0.15)",
  w10: "rgba(255,255,255,0.1)",
  w07: "rgba(255,255,255,0.07)",
  w05: "rgba(255,255,255,0.05)",
};

const KEYFRAMES = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: #000; }

@keyframes orbFloat1 {
  0%,100% { transform: scale(1.0) translate(0px,0px); }
  50%      { transform: scale(1.18) translate(28px,22px); }
}
@keyframes orbFloat2 {
  0%,100% { transform: scale(1.0) translate(0px,0px); }
  50%      { transform: scale(1.14) translate(-22px,-18px); }
}
@keyframes orbFloat3 {
  0%,100% { transform: scale(1.0) translate(0px,0px); }
  50%      { transform: scale(1.20) translate(-16px,-24px); }
}
@keyframes orbFloat4 {
  0%,100% { transform: scale(1.0) translate(0px,0px); }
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
@keyframes dotBounce {
  0%,100% { transform: scale(0.55); opacity: 0.35; }
  50%      { transform: scale(1.0);  opacity: 1.0; }
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes navIn {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes orbGlow {
  0%,100% { transform: scale(0.96); }
  50%      { transform: scale(1.04); }
}
`;

/* ─── Glass helpers ───────────────────────────────────────────────────────── */
const glass = (
  tint = C.purple,
  tintOpacity = 0.14,
  blueOpacity = 0.06,
  borderOpacity = 0.16,
  blur = 20,
): CSSProperties => ({
  backdropFilter: `blur(${blur}px)`,
  WebkitBackdropFilter: `blur(${blur}px)`,
  background: `linear-gradient(135deg, ${tint}${Math.round(tintOpacity * 255).toString(16).padStart(2,"0")} 0%, #00D4FF${Math.round(blueOpacity * 255).toString(16).padStart(2,"0")} 100%)`,
  border: `1px solid rgba(255,255,255,${borderOpacity})`,
});

const glassPill = (): CSSProperties => ({
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  background: "linear-gradient(135deg, rgba(255,255,255,0.09), rgba(255,255,255,0.04))",
  border: "1px solid rgba(255,255,255,0.16)",
});

/* ─── Helpers ─────────────────────────────────────────────────────────────── */
function getGreeting() {
  const h = new Date().getHours();
  if (h < 5)  return ["Late night grind 🌙", true];
  if (h < 12) return ["Good morning ☀️", false];
  if (h < 17) return ["Good afternoon 🌤️", false];
  if (h < 21) return ["Good evening 🌆", false];
  return ["Good night 🌙", true];
}

function fmtTime(s: number) {
  return `${String(Math.floor(s / 60)).padStart(2,"0")}:${String(s % 60).padStart(2,"0")}`;
}

/* ─── Sub-components ──────────────────────────────────────────────────────── */

function OrbBg() {
  const base: CSSProperties = { position: "absolute", borderRadius: "50%", pointerEvents: "none" };
  return (
    <>
      {/* Top-left purple */}
      <div style={{ ...base, width: 330, height: 330, top: -80, left: -90,
        background: "radial-gradient(circle, rgba(123,47,190,0.38) 0%, rgba(123,47,190,0.15) 45%, transparent 100%)",
        animation: "orbFloat1 7s ease-in-out infinite" }} />
      {/* Bottom-right blue */}
      <div style={{ ...base, width: 300, height: 300, bottom: -60, right: -70,
        background: "radial-gradient(circle, rgba(0,102,255,0.36) 0%, rgba(0,102,255,0.14) 45%, transparent 100%)",
        animation: "orbFloat2 8s ease-in-out infinite 1.8s" }} />
      {/* Centre-right violet */}
      <div style={{ ...base, width: 195, height: 195, top: "38%", right: -40,
        background: "radial-gradient(circle, rgba(74,0,224,0.38) 0%, rgba(74,0,224,0.12) 45%, transparent 100%)",
        animation: "orbFloat3 9s ease-in-out infinite 0.6s" }} />
      {/* Top-right cyan */}
      <div style={{ ...base, width: 125, height: 125, top: "8%", right: 20,
        background: "radial-gradient(circle, rgba(0,212,255,0.32) 0%, rgba(0,212,255,0.08) 45%, transparent 100%)",
        animation: "orbFloat4 6s ease-in-out infinite 2.8s" }} />
    </>
  );
}

function HudCapsule({ icon, value, label }: { icon: string; value: string; label: string }) {
  return (
    <div style={{ ...glassPill(), borderRadius: 30, padding: "6px 11px", display: "flex", alignItems: "center", gap: 5 }}>
      <span style={{ fontSize: 13 }}>{icon}</span>
      <div>
        <div style={{ color: C.w100, fontSize: 12, fontWeight: 700, lineHeight: 1 }}>{value}</div>
        <div style={{ color: C.w30, fontSize: 9, letterSpacing: "0.3px" }}>{label}</div>
      </div>
    </div>
  );
}

function LevelBadge({ level }: { level: number }) {
  return (
    <div style={{ borderRadius: 30, padding: "6px 11px", display: "flex", alignItems: "center", gap: 5,
      background: `linear-gradient(135deg, ${C.purple}, ${C.blueDk})`,
      boxShadow: `0 3px 12px rgba(123,47,190,0.5)` }}>
      <span style={{ fontSize: 11 }}>⚡</span>
      <div>
        <div style={{ color: C.w100, fontSize: 12, fontWeight: 700, lineHeight: 1 }}>Lv {level}</div>
        <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 9, letterSpacing: "0.3px" }}>Scholar</div>
      </div>
    </div>
  );
}

function Header() {
  const [greeting] = getGreeting();
  return (
    <div style={{ padding: "14px 16px 8px", display: "flex", alignItems: "center", gap: 8,
      animation: "fadeUp 0.5s ease-out both" }}>
      <div style={{ flex: 1 }}>
        <div style={{ color: C.w50, fontSize: 11, letterSpacing: "0.3px", marginBottom: 2 }}>{greeting}</div>
        <div style={{ color: C.w100, fontSize: 22, fontWeight: 800, letterSpacing: "-0.5px" }}>Gautam</div>
      </div>
      <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
        <HudCapsule icon="🔥" value="7" label="Streak" />
        <HudCapsule icon="💰" value="1.2k" label="Coins" />
        <LevelBadge level={3} />
      </div>
    </div>
  );
}

function LyraOrbCard() {
  const ringBase: CSSProperties = { position: "absolute", borderRadius: "50%", border: `1.2px solid ${C.purple}` };
  return (
    <div style={{ margin: "6px 16px", ...glass(C.purple, 0.14, 0.06, 0.18, 24), borderRadius: 28,
      padding: "26px 22px", display: "flex", gap: 18, alignItems: "center",
      animation: "fadeUp 0.6s ease-out 0.1s both" }}>

      {/* Orb column */}
      <div style={{ width: 110, height: 110, flexShrink: 0, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {/* Ring 3 — outermost */}
        <div style={{ ...ringBase, width: 110, height: 110, opacity: 0.12, animation: "ring3 2.8s ease-in-out infinite" }} />
        {/* Ring 2 */}
        <div style={{ ...ringBase, width: 88, height: 88, opacity: 0.22, animation: "ring2 2.8s ease-in-out 0.4s infinite" }} />
        {/* Ring 1 */}
        <div style={{ ...ringBase, width: 72, height: 72, opacity: 0.32, animation: "ring1 2.8s ease-in-out 0.8s infinite" }} />
        {/* Core */}
        <div style={{ width: 56, height: 56, borderRadius: "50%", position: "relative", zIndex: 2,
          background: "radial-gradient(circle at 35% 35%, #D4A5FF 0%, #7B2FBE 50%, #4A00E0 100%)",
          boxShadow: `0 0 24px 4px rgba(123,47,190,0.7), 0 0 16px 2px rgba(0,212,255,0.3)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          animation: "breathe 2.8s ease-in-out infinite" }}>
          <span style={{ color: "#fff", fontSize: 22, fontWeight: 700 }}>✦</span>
        </div>
      </div>

      {/* Text column */}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.5px", lineHeight: 1,
          background: `linear-gradient(90deg, ${C.purpleLt}, ${C.blueLt})`,
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Lyra</div>
        <div style={{ color: C.w50, fontSize: 11, marginTop: 3, marginBottom: 14 }}>Your AI Study Companion</div>
        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, lineHeight: 1.55, marginBottom: 16 }}>
          Ask me anything — concepts, doubts, or just chat. 💬
        </div>
        <button style={{ padding: "9px 18px", borderRadius: 20, border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
          background: `linear-gradient(135deg, ${C.purple}, ${C.blueDk})`,
          boxShadow: `0 4px 14px rgba(123,47,190,0.45)`, color: "#fff", fontSize: 13, fontWeight: 600 }}>
          <span style={{ fontSize: 14 }}>✨</span> Ask Lyra
        </button>
      </div>
    </div>
  );
}

function ProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div style={{ height: 5, borderRadius: 10, background: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${value * 100}%`, borderRadius: 10, background: color,
        transition: "width 0.8s ease" }} />
    </div>
  );
}

const MISSIONS = [
  { title: "Revise Chapter 4 — Motion", subject: "Physics", done: true,  xp: 100 },
  { title: "Solve 10 Algebra problems",  subject: "Maths",   done: true,  xp: 80  },
  { title: "Read Heredity & Evolution",  subject: "Biology", done: false, xp: 90  },
  { title: "Practice Past Paper — 2023", subject: "Chemistry", done: false, xp: 120 },
];

function TodaysMissionCard() {
  const [tasks, setTasks] = useState(MISSIONS);
  const done = tasks.filter(t => t.done).length;

  return (
    <div style={{ margin: "4px 16px 12px", ...glass(C.purple, 0.10, 0.04, 0.16, 20), borderRadius: 24,
      padding: 20, animation: "fadeUp 0.5s ease-out 0.2s both" }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 10 }}>
        <span style={{ fontSize: 18, marginRight: 8 }}>🎯</span>
        <span style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>Today's Mission</span>
        <span style={{ marginLeft: "auto", color: C.blue, fontSize: 13, fontWeight: 600 }}>{done}/{tasks.length}</span>
      </div>
      <ProgressBar value={done / tasks.length} color={C.blue} />
      <div style={{ marginTop: 14 }}>
        {tasks.map((t, i) => (
          <div key={i} onClick={() => setTasks(prev => prev.map((x,j) => j===i ? {...x,done:!x.done} : x))}
            style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 12, cursor: "pointer",
              animation: `fadeUp 0.3s ease-out ${0.06*i + 0.25}s both` }}>
            {/* Checkbox */}
            <div style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
              background: t.done ? `linear-gradient(135deg, ${C.purple}, ${C.blueDk})` : "rgba(255,255,255,0.08)",
              border: t.done ? "none" : "1.5px solid rgba(255,255,255,0.2)",
              transition: "all 0.25s ease" }}>
              {t.done && <span style={{ color: "#fff", fontSize: 13, lineHeight: 1 }}>✓</span>}
            </div>
            {/* Text */}
            <div style={{ flex: 1 }}>
              <div style={{ color: t.done ? "rgba(255,255,255,0.4)" : "#fff", fontSize: 13, fontWeight: 500,
                textDecoration: t.done ? "line-through" : "none", textDecorationColor: "rgba(255,255,255,0.3)" }}>{t.title}</div>
              <div style={{ color: "rgba(123,47,190,0.75)", fontSize: 11, marginTop: 2 }}>{t.subject}</div>
            </div>
            {/* XP */}
            <div style={{ padding: "2px 8px", borderRadius: 8,
              background: "rgba(0,212,255,0.12)", border: "1px solid rgba(0,212,255,0.2)",
              color: "rgba(0,212,255,0.85)", fontSize: 10, fontWeight: 600, flexShrink: 0 }}>+{t.xp} XP</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FocusTimerCard() {
  const TOTAL = 25 * 60;
  const [secs, setSecs] = useState(TOTAL);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSecs(s => s > 0 ? s - 1 : 0), 1000);
    return () => clearInterval(id);
  }, [running]);

  const pct = secs / TOTAL;
  const circ = 2 * Math.PI * 38;

  return (
    <div style={{ flex: 1, ...glass(C.blueDk, 0.10, 0.04, 0.15, 20), borderRadius: 24,
      padding: 18, animation: "fadeUp 0.5s ease-out 0.3s both" }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
        <span style={{ fontSize: 15, marginRight: 6 }}>⏱️</span>
        <span style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>Focus Timer</span>
        {running && <span style={{ marginLeft: "auto", background: "rgba(0,230,118,0.15)", color: C.success,
          fontSize: 9, fontWeight: 700, letterSpacing: 1, padding: "2px 7px", borderRadius: 8 }}>FOCUS</span>}
      </div>
      {/* SVG circular progress */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
        <svg width={90} height={90} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={45} cy={45} r={38} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={3} />
          <circle cx={45} cy={45} r={38} fill="none"
            stroke={running ? C.blue : "rgba(0,212,255,0.45)"} strokeWidth={3}
            strokeDasharray={circ} strokeDashoffset={circ * (1 - pct)}
            strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s linear" }} />
          <text x={45} y={45} textAnchor="middle" dominantBaseline="central"
            style={{ transform: "rotate(90deg)", transformOrigin: "45px 45px",
              fill: running ? "#fff" : "rgba(255,255,255,0.65)",
              fontSize: 15, fontWeight: 800, fontFamily: "Inter, sans-serif", letterSpacing: -0.5 }}>
            {fmtTime(secs)}
          </text>
        </svg>
      </div>
      {/* Controls */}
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setRunning(r => !r)} style={{ flex: 1, padding: "10px 0", borderRadius: 12, border: "none", cursor: "pointer",
          background: running ? "linear-gradient(135deg,#EF5350,#B71C1C)" : `linear-gradient(135deg,${C.blueDk},#00A6CC)`,
          boxShadow: `0 3px 10px ${running ? "rgba(239,83,80,0.4)" : "rgba(0,212,255,0.4)"}`,
          color: "#fff", fontWeight: 700, fontSize: 13, transition: "all 0.25s" }}>
          {running ? "Pause" : "Start"}
        </button>
        <button onClick={() => { setRunning(false); setSecs(TOTAL); }} style={{ width: 38, height: 38, borderRadius: 12, border: "1px solid rgba(255,255,255,0.12)",
          background: "rgba(255,255,255,0.07)", cursor: "pointer", color: "rgba(255,255,255,0.55)", fontSize: 16 }}>↺</button>
      </div>
      <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, textAlign: "center", marginTop: 10, letterSpacing: "0.3px" }}>Pomodoro · 25 min session</div>
    </div>
  );
}

function QuickStatsCard({ xp = 340, xpMax = 500, level = 3, streak = 7, coins = 1240 }) {
  return (
    <div style={{ flex: 1, ...glass(C.purpleDk, 0.10, 0.04, 0.15, 20), borderRadius: 24,
      padding: 18, animation: "fadeUp 0.5s ease-out 0.35s both" }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 16 }}>
        <span style={{ fontSize: 15, marginRight: 6 }}>⚡</span>
        <span style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>Progress</span>
      </div>
      {/* Level orb */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 14 }}>
        <div style={{ width: 58, height: 58, borderRadius: "50%",
          background: `linear-gradient(135deg, ${C.purple}, ${C.purpleDk})`,
          boxShadow: `0 0 16px 2px rgba(123,47,190,0.5)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          animation: "levelPulse 2.5s ease-in-out infinite" }}>
          <span style={{ color: "#fff", fontSize: 22, fontWeight: 900 }}>{level}</span>
        </div>
        <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 11, fontWeight: 500, marginTop: 7 }}>Level {level} Scholar</div>
      </div>
      {/* XP bar */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, fontWeight: 600, letterSpacing: "0.5px" }}>XP</span>
        <span style={{ color: "rgba(171,93,232,0.8)", fontSize: 10, fontWeight: 600 }}>{xp} / {xpMax}</span>
      </div>
      <ProgressBar value={xp / xpMax} color={C.purple} />
      {/* Pills */}
      <div style={{ display: "flex", justifyContent: "space-around", marginTop: 14 }}>
        {[["🔥","7d","Streak"],["💰","1.2k","Coins"]].map(([icon,val,lbl]) => (
          <div key={lbl} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 18 }}>{icon}</div>
            <div style={{ color: "#fff", fontSize: 13, fontWeight: 700, marginTop: 2 }}>{val}</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10 }}>{lbl}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const SUBJECTS = [
  { name: "Physics",   emoji: "⚡", done: 6,  total: 12, color: C.purple },
  { name: "Maths",     emoji: "📐", done: 9,  total: 14, color: C.blue },
  { name: "Chemistry", emoji: "🧪", done: 4,  total: 12, color: C.success },
  { name: "Biology",   emoji: "🌿", done: 3,  total: 10, color: C.warning },
];

function StudyProgressCard() {
  return (
    <div style={{ margin: "12px 16px 0", ...glass(C.purple, 0.08, 0.03, 0.14, 20), borderRadius: 24,
      padding: 20, animation: "fadeUp 0.5s ease-out 0.4s both" }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 18 }}>
        <span style={{ fontSize: 18, marginRight: 8 }}>📊</span>
        <span style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>Study Progress</span>
        <span style={{ marginLeft: "auto", color: "rgba(123,47,190,0.75)", fontSize: 11, fontWeight: 500 }}>Chapter tracker</span>
      </div>
      {SUBJECTS.map((s, i) => {
        const pct = Math.round((s.done / s.total) * 100);
        return (
          <div key={s.name} style={{ marginBottom: 14, animation: `fadeUp 0.35s ease-out ${0.08*i+0.42}s both` }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 7 }}>
              <span style={{ fontSize: 15, marginRight: 10 }}>{s.emoji}</span>
              <span style={{ color: "#fff", fontSize: 13, fontWeight: 500, flex: 1 }}>{s.name}</span>
              <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, marginRight: 8 }}>{s.done}/{s.total} ch</span>
              <span style={{ color: s.color, fontSize: 12, fontWeight: 700, minWidth: 34, textAlign: "right" }}>{pct}%</span>
            </div>
            <ProgressBar value={s.done / s.total} color={s.color} />
          </div>
        );
      })}
    </div>
  );
}

const NAV_ITEMS = [
  { icon: "🏠", label: "Home" },
  { icon: "📚", label: "Study" },
  { icon: null,  label: "Lyra" },   // centre orb
  { icon: "🌐", label: "Connect" },
  { icon: "👤", label: "Profile" },
];

function FloatingNav({ active, onTab }: { active: number; onTab: (i:number)=>void }) {
  return (
    <div style={{ padding: "0 20px", paddingBottom: 14, animation: "navIn 0.5s ease-out 0.2s both", position: "sticky", bottom: 0, zIndex: 100 }}>
      <div style={{ position: "relative", height: 76 }}>
        {/* Pill */}
        <div style={{ ...glassPill(), borderRadius: 36, height: 62, position: "absolute", bottom: 0, left: 0, right: 0,
          display: "flex", alignItems: "center" }}>
          {NAV_ITEMS.map((item, i) => {
            if (i === 2) return <div key={i} style={{ flex: 1 }} />;
            const sel = active === i;
            return (
              <div key={i} onClick={() => onTab(i)} style={{ flex: 1, display: "flex", flexDirection: "column",
                alignItems: "center", cursor: "pointer", gap: 2, paddingBottom: 2 }}>
                <div style={{ padding: "5px 8px", borderRadius: 11,
                  background: sel ? "rgba(123,47,190,0.22)" : "transparent",
                  transition: "background 0.22s" }}>
                  <span style={{ fontSize: 20 }}>{item.icon}</span>
                </div>
                <span style={{ fontSize: 10, fontWeight: sel ? 700 : 400,
                  color: sel ? C.purpleLt : "rgba(255,255,255,0.35)", transition: "color 0.22s" }}>
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
        {/* Centre Lyra orb */}
        <div onClick={() => onTab(2)} style={{ position: "absolute", bottom: 18, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer", gap: 3, zIndex: 2 }}>
          <div style={{ width: active===2 ? 56 : 52, height: active===2 ? 56 : 52, borderRadius: "50%", transition: "all 0.28s ease",
            background: active===2 ? `linear-gradient(135deg, ${C.purpleLt}, ${C.blueDk})` : `linear-gradient(135deg, ${C.purple}, ${C.purpleDk})`,
            border: "1.5px solid rgba(255,255,255,0.25)",
            boxShadow: `0 0 ${active===2 ? 28 : 16}px rgba(123,47,190,${active===2 ? 0.7 : 0.4}), 0 0 12px rgba(0,212,255,${active===2 ? 0.4 : 0.2})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            animation: "orbGlow 2.4s ease-in-out infinite" }}>
            <span style={{ color: "#fff", fontSize: active===2 ? 22 : 20, fontWeight: 700 }}>✦</span>
          </div>
          <span style={{ fontSize: 10, fontWeight: active===2 ? 700 : 400,
            color: active===2 ? C.purpleLt : "rgba(255,255,255,0.45)" }}>Lyra</span>
        </div>
      </div>
    </div>
  );
}

/* ─── Root ────────────────────────────────────────────────────────────────── */
export function Dashboard() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      <style>{KEYFRAMES}</style>
      {/* Page shell — centers a 390px mobile frame on any screen */}
      <div style={{ minHeight: "100vh", background: "#000", display: "flex", justifyContent: "center",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>
        <div style={{ width: 390, minHeight: "100vh", position: "relative", display: "flex", flexDirection: "column", overflow: "hidden" }}>

          {/* ── Animated glow orbs ── */}
          <div style={{ position: "fixed", top: 0, left: "50%", width: 390, height: "100vh",
            transform: "translateX(-50%)", pointerEvents: "none", zIndex: 0 }}>
            <OrbBg />
          </div>

          {/* ── Top vignette ── */}
          <div style={{ position: "fixed", top: 0, left: "50%", width: 390, height: 180,
            transform: "translateX(-50%)", zIndex: 1, pointerEvents: "none",
            background: "linear-gradient(to bottom, rgba(0,0,0,0.55), transparent)" }} />

          {/* ── Scrollable content ── */}
          <div style={{ flex: 1, overflowY: "auto", position: "relative", zIndex: 2,
            paddingTop: 4, WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none" }}>

            {activeTab === 0 && (
              <>
                <Header />
                <LyraOrbCard />
                <TodaysMissionCard />
                <div style={{ display: "flex", gap: 12, padding: "0 16px 12px" }}>
                  <FocusTimerCard />
                  <QuickStatsCard />
                </div>
                <StudyProgressCard />
                <div style={{ height: 20 }} />
              </>
            )}
            {activeTab === 1 && <PlaceholderTab emoji="📚" title="Study Hub" sub="Chapter Tracker · Flashcards · OCR Scanner" color={C.blue} />}
            {activeTab === 2 && <LyraTab />}
            {activeTab === 3 && <PlaceholderTab emoji="🌐" title="Connect" sub="Study groups · Leaderboards · Friends" color={C.electricBlue} />}
            {activeTab === 4 && <PlaceholderTab emoji="👤" title="Profile" sub="XP history · Achievements · Settings" color={C.purpleLt} />}
          </div>

          {/* ── Floating nav ── */}
          <div style={{ position: "relative", zIndex: 3 }}>
            <FloatingNav active={activeTab} onTab={setActiveTab} />
          </div>
        </div>
      </div>
    </>
  );
}

function PlaceholderTab({ emoji, title, sub, color }: { emoji:string; title:string; sub:string; color:string }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"80vh", gap:16, padding:24 }}>
      <div style={{ fontSize:60 }}>{emoji}</div>
      <div style={{ color:"#fff", fontSize:26, fontWeight:800, letterSpacing:"-0.5px" }}>{title}</div>
      <div style={{ color, fontSize:13, textAlign:"center", lineHeight:1.6, opacity:0.75 }}>{sub}</div>
      <div style={{ marginTop:12, padding:"10px 20px", borderRadius:20,
        background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)",
        color:"rgba(255,255,255,0.4)", fontSize:13 }}>Coming next 🚀</div>
    </div>
  );
}

function LyraTab() {
  const ringBase: CSSProperties = { position:"absolute", borderRadius:"50%", border:`1.2px solid ${C.purple}` };
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:"80vh", gap:24 }}>
      <div style={{ position:"relative", width:120, height:120, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ ...ringBase, width:120, height:120, opacity:0.12, animation:"ring3 2.8s ease-in-out infinite" }} />
        <div style={{ ...ringBase, width:96, height:96,  opacity:0.22, animation:"ring2 2.8s ease-in-out 0.4s infinite" }} />
        <div style={{ ...ringBase, width:78, height:78,  opacity:0.32, animation:"ring1 2.8s ease-in-out 0.8s infinite" }} />
        <div style={{ width:62, height:62, borderRadius:"50%",
          background:"radial-gradient(circle at 35% 35%, #D4A5FF 0%, #7B2FBE 50%, #4A00E0 100%)",
          boxShadow:`0 0 28px 6px rgba(123,47,190,0.7),0 0 20px 3px rgba(0,212,255,0.3)`,
          display:"flex", alignItems:"center", justifyContent:"center",
          animation:"breathe 2.8s ease-in-out infinite", position:"relative", zIndex:2 }}>
          <span style={{ color:"#fff", fontSize:26, fontWeight:700 }}>✦</span>
        </div>
      </div>
      <div>
        <div style={{ textAlign:"center", fontSize:34, fontWeight:900, letterSpacing:"-0.5px",
          background:`linear-gradient(90deg,${C.purpleLt},${C.blueLt})`,
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Lyra</div>
        <div style={{ color:"rgba(255,255,255,0.45)", fontSize:14, textAlign:"center", marginTop:6 }}>Your Personal AI Study Mentor</div>
      </div>
      <div style={{ padding:"12px 24px", borderRadius:24,
        background:`linear-gradient(135deg,rgba(123,47,190,0.3),rgba(0,102,255,0.15))`,
        border:`1px solid rgba(123,47,190,0.35)`, color:"rgba(255,255,255,0.5)", fontSize:13 }}>
        Full AI chat interface coming next 💬
      </div>
    </div>
  );
}
