// src/pages/CrakkHome.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

/* ---------- Brand colors ---------- */
const G = {
  blue: "#4285F4",
  red: "#DB4437",
  yellow: "#F4B400",
  green: "#0F9D58",
};

/* ---------- Small shared components ---------- */
const Card: React.FC<
  React.PropsWithChildren<{ title?: string; accent?: keyof typeof G; right?: React.ReactNode; className?: string }>
> = ({ title, accent = "blue", right, className = "", children }) => (
  <motion.div
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.25 }}
    className={`rounded-2xl bg-white border border-slate-200 p-4 shadow-sm ${className}`}
  >
    {title && (
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-6 rounded" style={{ background: (G as any)[accent] }} />
          <h3 className="text-sm md:text-base font-semibold text-slate-800 tracking-wide">{title}</h3>
        </div>
        {right}
      </div>
    )}
    {children}
  </motion.div>
);

const SidebarItem: React.FC<{ label: string; active?: boolean }> = ({ label, active }) => (
  <div
    className={`group flex items-center gap-3 rounded-xl px-3 py-2 text-sm cursor-pointer transition-all ${
      active ? "bg-slate-100 text-slate-900 border border-slate-200" : "text-slate-700 hover:bg-slate-50"
    }`}
  >
    <div className="w-5 h-5 flex items-center justify-center">
      <div className="w-2 h-2 rounded-full" style={{ background: active ? G.green : "#CBD5E1" }} />
    </div>
    <span className="flex-1">{label}</span>
  </div>
);

const MiniBadge: React.FC<{ value: string; label: string; color: string }> = ({ value, label, color }) => (
  <div className="rounded-xl p-4 text-center border border-slate-200 bg-slate-50">
    <div className="text-4xl font-extrabold leading-none" style={{ color }}>
      {value}
    </div>
    <div className="text-[12px] text-slate-600 mt-1 tracking-wide uppercase">{label}</div>
  </div>
);

const TimeRow: React.FC<{ course: string; prof: string; room: string; time: string; color: string }> = ({
  course,
  prof,
  room,
  time,
  color,
}) => (
  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white hover:bg-slate-50 transition border border-slate-200">
    <div className="h-6 w-1 rounded" style={{ background: color }} />
    <div className="flex flex-col leading-tight flex-1">
      <p className="text-[13px] md:text-sm font-medium text-slate-900">{course}</p>
      <p className="text-[11px] md:text-xs text-slate-600">
        {prof} · {room}
      </p>
    </div>
    <div className="text-[11px] md:text-xs font-medium text-slate-700 whitespace-nowrap">{time}</div>
  </div>
);

const AnnItem: React.FC<{ title: string; meta: string; color: string }> = ({ title, meta, color }) => (
  <div className="flex items-start gap-3 py-2">
    <div className="mt-1 w-2 h-2 rounded-full" style={{ background: color }} />
    <div>
      <p className="text-sm text-slate-900">{title}</p>
      <p className="text-xs text-slate-600">{meta}</p>
    </div>
  </div>
);

const Chip: React.FC<{ label: string; color?: string }> = ({ label, color = G.blue }) => (
  <span className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
    <span className="w-1.5 h-1.5 rounded-full mr-1.5" style={{ background: color }} />
    <span style={{ color }}>{label}</span>
  </span>
);

/* ---------- CrakkHome component ---------- */
export default function CrakkHome() {
  const navigate = useNavigate();

  // weeks & syllabus (sample)
  const weeks = ["Oct 15–21", "Oct 22–28", "Oct 29–Nov 4"];
  const [weekIndex, setWeekIndex] = useState(0);
  const [openWeeks, setOpenWeeks] = useState(false);

  type SyllabusRow = { subject: string; topics: string[]; examDate?: string };
  const syllabusByWeek: SyllabusRow[][] = [
    [
      { subject: "Mathematics", topics: ["Limits & Continuity", "Derivatives – Basic Rules", "Applications: Tangents/Normals"], examDate: "Fri" },
      { subject: "Physics", topics: ["Kinematics: 2D Motion", "Projectile problems", "Relative velocity"], examDate: "Sat" },
      { subject: "Chemistry", topics: ["Periodic Trends", "Ionic vs Covalent", "Hybridization overview"], examDate: "Sun" },
    ],
    [
      { subject: "Mathematics", topics: ["Integration – Substitution", "Definite Integrals"], examDate: "Thu" },
      { subject: "Physics", topics: ["Work, Energy & Power", "Conservation of Energy"], examDate: "Fri" },
      { subject: "Chemistry", topics: ["Thermodynamics – 1st Law", "Enthalpy & Entropy"], examDate: "Sat" },
    ],
    [
      { subject: "Mathematics", topics: ["Differential Equations – order/degree", "Solving by Variable Separable"] },
      { subject: "Physics", topics: ["Simple Harmonic Motion", "Energy in SHM"] },
      { subject: "Chemistry", topics: ["Chemical Equilibrium", "Le Chatelier Principle"] },
    ],
  ];

  // sample data for other cards
  const badges = [{ name: "Govi", score: 98, color: G.green }, { name: "Girl", score: 96, color: G.blue }, { name: "Boy", score: 94, color: G.red }];

  return (
    <div className="min-h-screen w-full bg-[linear-gradient(120deg,#fff6e9,#e8f4ff,#e3ffe9)] text-slate-900">
      {/* top-right: fixed icons */}
      <div className="fixed right-6 top-4 flex items-center gap-3 z-50 bg-white/60 backdrop-blur-md px-3 py-2 rounded-full shadow">
        <button className="px-3 py-2 rounded-full text-sm font-medium border border-slate-200 shadow-sm hover:shadow transition bg-white flex items-center gap-2" style={{ color: G.blue }}>
          <span className="w-2 h-2 rounded-full" style={{ background: G.green }} />
          My Analytics
        </button>

        <button aria-label="Notifications" className="relative w-10 h-10 rounded-full border border-slate-200 bg-white grid place-items-center hover:bg-slate-50">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5" style={{ color: G.yellow }}>
            <path strokeWidth={1.8} d="M6 8a6 6 0 1112 0v4l1.5 2.5H4.5L6 12V8" />
            <path strokeWidth={1.8} d="M9.5 18a2.5 2.5 0 005 0" />
          </svg>
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full" style={{ background: G.red }} />
        </button>

        {/* Profile: navigate to /profile */}
        <button
          aria-label="Profile"
          onClick={() => navigate("/profile")}
          className="w-10 h-10 rounded-full border border-slate-200 bg-white overflow-hidden"
        >
          <div className="w-full h-full grid place-items-center text-sm font-semibold text-white" style={{ background: `linear-gradient(135deg, ${G.blue}, ${G.green})` }}>
            M
          </div>
        </button>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 md:px-6 lg:px-8 py-4 grid grid-cols-12 gap-5">
        {/* Sidebar */}
        <aside className="col-span-12 md:col-span-4 lg:col-span-3">
          <div className="sticky top-4 h-[calc(100vh-2rem)] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-4 flex flex-col gap-4 shadow-sm">
            <div className="flex items-center gap-3 pb-2 border-b border-slate-200">
              <div className="relative">
                <div className="w-10 h-10 rounded-2xl grid place-items-center font-black text-lg text-white" style={{ background: G.blue }}>
                  C
                </div>
                <div className="absolute -right-1 -bottom-1 w-4 h-4 rounded-full" style={{ background: G.red }} />
              </div>
              <div>
                <div className="text-sm font-bold tracking-wide">Crakk</div>
                <div className="text-[11px] text-slate-600 -mt-0.5">Student Portal</div>
              </div>
            </div>

            <nav className="flex flex-col gap-1.5">
              <SidebarItem label="Home" active />
              <SidebarItem label="Dashboard" />
              <SidebarItem label="Practice" />
              <SidebarItem label="Tests" />
              <SidebarItem label="Community" />
              <SidebarItem label="Focus Mode" />
              <SidebarItem label="Wellness Board" />
            </nav>

            <div className="mt-auto pt-3 border-t border-slate-200 flex flex-col gap-1.5">
              <button className="flex items-center gap-2 text-slate-700 px-2 py-2 rounded-lg hover:bg-slate-50">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-4 h-4">
                  <path d="M12 12a5 5 0 100-10 5 5 0 000 10z" />
                  <path d="M3 22a9 9 0 1118 0" />
                </svg>
                <span className="text-sm">Profile</span>
              </button>
              <button className="flex items-center gap-2 text-slate-700 px-2 py-2 rounded-lg hover:bg-slate-50">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-4 h-4">
                  <path d="M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z" />
                </svg>
                <span className="text-sm">Settings</span>
              </button>
              <button className="flex items-center gap-2 text-red-600 px-2 py-2 rounded-lg hover:bg-red-50">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-4 h-4">
                  <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                  <path d="M16 17l5-5-5-5" />
                  <path d="M21 12H9" />
                </svg>
                <span className="text-sm">Logout</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="col-span-12 md:col-span-8 lg:col-span-6 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                Welcome back, <span style={{ color: G.green }}>Maha</span>
              </h1>
              <p className="text-slate-600 text-sm">Here’s your academic overview for today.</p>
            </div>
          </div>

          {/* Weekly Timetable */}
          <Card title="Weekly Timetable" accent="yellow" right={<button className="text-xs underline text-slate-600">View week</button>}>
            <div className="flex items-center gap-2.5 mb-3 text-sm md:text-base">
              {"Mon Tue Wed Thu Fri Sat Sun".split(" ").map((d, i) => (
                <span key={d} className={`px-3 py-1.5 rounded-lg font-medium border shadow-sm transition ${i === 2 ? "bg-slate-100 border-slate-300 text-slate-900" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
                  {d}
                </span>
              ))}
            </div>

            <div className="grid gap-2">
              <TimeRow course="Maths II" prof="Prof. N Rao" room="Room 206" time="7:00–10:00 AM" color={G.blue} />
              <TimeRow course="Physics IIT" prof="Prof. K Reddy" room="Lab 3" time="11:00–12:30" color={G.green} />
              <TimeRow course="Chemistry IIT" prof="Prof. A Singh" room="Room 110" time="1:30–2:30" color={G.yellow} />
              <TimeRow course="C/DSA" prof="Prof. P Gupta" room="IP" time="3:00–4:00" color={G.red} />
            </div>
          </Card>

          {/* Latest Test Results */}
          <Card title="Latest Test Results" accent="blue">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="rounded-2xl p-4 border border-slate-200 bg-slate-50">
                <div className="text-sm text-slate-600">Math</div>
                <div className="text-2xl font-bold" style={{ color: G.blue }}>
                  56/100
                </div>
                <div className="text-xs text-slate-600">Rank: 32/80</div>
              </div>
              <div className="rounded-2xl p-4 border border-slate-200 bg-slate-50">
                <div className="text-sm text-slate-600">Physics</div>
                <div className="text-2xl font-bold" style={{ color: G.green }}>
                  73/100
                </div>
                <div className="text-xs text-slate-600">Rank: 10/80</div>
              </div>
              <div className="rounded-2xl p-4 border border-slate-200 bg-slate-50">
                <div className="text-sm text-slate-600">Chemistry</div>
                <div className="text-2xl font-bold" style={{ color: G.yellow }}>
                  92/100
                </div>
                <div className="text-xs text-slate-600">Rank: 1/60</div>
              </div>
              <div className="rounded-2xl p-4 border border-slate-200 bg-slate-50">
                <div className="text-sm text-slate-600">Total</div>
                <div className="text-2xl font-bold" style={{ color: G.red }}>
                  221/300
                </div>
                <div className="text-xs text-slate-600">Rank: 8/160</div>
              </div>
            </div>
          </Card>

          {/* Weekly Syllabus */}
          <Card
            title="Weekly Syllabus"
            accent="red"
            right={
              <div className="relative">
                <button onClick={() => setOpenWeeks((v) => !v)} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-sm">
                  This week ({weeks[weekIndex]})
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" className={`${openWeeks ? "rotate-180" : ""} transition`}>
                    <path d="M6 9l6 6 6-6" strokeWidth="2" />
                  </svg>
                </button>
                {openWeeks && (
                  <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200 bg-white shadow-lg z-10">
                    {weeks.map((w, i) => (
                      <button key={w} onClick={() => { setWeekIndex(i); setOpenWeeks(false); }} className={`block w-full text-left px-3 py-2 text-sm hover:bg-slate-50 ${i === weekIndex ? "font-semibold" : ""}`}>
                        {w}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            }
          >
            <div className="grid gap-3">
              {syllabusByWeek[weekIndex].map((row, i) => (
                <div
                  key={i}
                  className="relative p-3 rounded-xl border bg-white overflow-hidden"
                  style={{ borderColor: subjectColor(row.subject) + "33", background: `linear-gradient(180deg, ${subjectColor(row.subject)}11, #FFFFFF)` }}
                >
                  <div className="absolute left-0 top-0 h-full w-1.5" style={{ background: subjectColor(row.subject) }} />
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-sm font-semibold" style={{ color: subjectColor(row.subject) }}>
                      {row.subject}
                    </p>
                    {row.examDate && <span className="text-xs text-slate-600">Exam: {row.examDate}</span>}
                  </div>
                  <ul className="list-disc pl-5 text-sm text-slate-700 space-y-0.5">{row.topics.map((t, idx) => (<li key={idx}>{t}</li>))}</ul>
                </div>
              ))}
            </div>
          </Card>
        </main>

        {/* Right rail */}
        <section className="col-span-12 lg:col-span-3 flex flex-col gap-5">
          {/* Streak card */}
          <Card title="Streak" accent="yellow" className="mt-[4.8rem] h-auto">
            <div className="flex flex-col items-start justify-center w-full p-4 gap-2">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 animate-pulse" style={{ color: G.red }}>
                  <path d="M12 2C10 4 9 6 9 8c0 1.657 1.343 3 3 3s3-1.343 3-3c0-2-1-4-3-6zm0 22c5 0 9-4 9-9 0-4.5-3-7-5-9-.5 2-2 4-4 4s-3.5-2-4-4c-2 2-5 4.5-5 9 0 5 4 9 9 9z" />
                </svg>
                <p className="text-base font-semibold text-slate-900">Your Streak</p>
              </div>
              <p className="text-xs text-slate-600">Keep it going!</p>
              <MiniBadge value="42" label="Days" color={G.yellow} />
            </div>
          </Card>

          {/* Announcements */}
          <Card title="Announcements" accent="green" className="mt-2" right={<button className="text-xs underline text-slate-600">View all</button>}>
            <div className="divide-y divide-slate-200">
              <AnnItem title="Diwali Holiday" meta="Big holiday, Nov 11–12 (2 days)" color={G.yellow} />
              <AnnItem title="Sports Meet Registration" meta="Closes in 4 days" color={G.blue} />
              <AnnItem title="IP Exam Timetable" meta="Starts next month" color={G.red} />
            </div>
          </Card>

          <Card title="Solve Today’s DPP for 01" accent="yellow" className="h-[200px] flex flex-col justify-center">
            <div className="grid grid-cols-3 gap-4 w-full">
              {[{ label: "Phy", color: G.green }, { label: "Chem", color: G.yellow }, { label: "Math", color: G.blue }].map((b) => (
                <button key={b.label} className="rounded-2xl py-10 text-xl font-bold border hover:-translate-y-1 transition shadow-sm" style={{ background: `${b.color}1A`, color: b.color, borderColor: b.color }}>
                  {b.label}
                </button>
              ))}
            </div>
          </Card>

          <Card title="Top 3 Students • Test" accent="blue">
            <div className="grid gap-3">
              {badges.map((s, i) => (
                <div key={i} className="flex items-center justify-between rounded-xl p-3 border border-slate-200 bg-white">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full" style={{ background: `${s.color}33` }} />
                    <div>
                      <p className="text-sm font-medium text-slate-900">{s.name}</p>
                      <p className="text-xs text-slate-600">Rank #{i + 1}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold" style={{ color: s.color }}>{s.score}/100</span>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Notifications" accent="red" right={<Chip label="Exam in 3d" color={G.red} />}>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full mt-2" style={{ background: G.blue }} />
                <div>
                  <p className="text-sm">Assignment due: <span className="font-medium">DSA – Graphs</span></p>
                  <p className="text-xs text-slate-600">Today, 5:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full mt-2" style={{ background: G.green }} />
                <div>
                  <p className="text-sm">Mentor feedback posted</p>
                  <p className="text-xs text-slate-600">2h ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full mt-2" style={{ background: G.yellow }} />
                <div>
                  <p className="text-sm">Quiz window for Physics opens</p>
                  <p className="text-xs text-slate-600">Tomorrow</p>
                </div>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}

/* small helper used above */
function subjectColor(name: string) {
  const n = name.toLowerCase();
  if (n.startsWith("math")) return G.blue;
  if (n.startsWith("phys")) return G.green;
  if (n.startsWith("chem")) return G.yellow;
  return G.red;
}
