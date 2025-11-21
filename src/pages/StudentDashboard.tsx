import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

/**
 * StudentDashboard — dark-mode sketch-like dashboard
 *
 * Requirements:
 * - Tailwind CSS (v3 recommended)
 * - framer-motion (optional) for small fades
 *
 * Usage:
 * - Save as src/pages/StudentDashboard.tsx
 * - Add route /dashboard -> <StudentDashboard />
 */

const ACCENT = "#E2B000"; // warm yellow like sketch
const BORDER = "#2b2b2b"; // slightly lighter than bg
const BG = "#0f0f10"; // dark canvas

const IconFilter = ({ className = "" }: { className?: string }) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="1.6" d="M4 6h16M6 12h12M10 18h4" /></svg>
);

export default function StudentDashboard() {
  const nav = useNavigate();
  const [filterOpen, setFilterOpen] = useState(false);

  // sample table data
  const rows = new Array(20).fill(0).map((_, i) => ({
    rank: i + 1,
    roll: `roll${100 + i}`,
    name: `student_${i + 1}`,
    math: Math.floor(Math.random() * 100),
    phys: Math.floor(Math.random() * 100),
    chem: Math.floor(Math.random() * 100),
    total: Math.floor(Math.random() * 300),
    percentile: (Math.random() * 100).toFixed(1),
  }));

  return (
    <div className="min-h-screen" style={{ background: BG }}>
      <div className="max-w-[1400px] mx-auto px-4 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Left sidebar */}
          <aside className="col-span-12 lg:col-span-2">
            <div className="sticky top-6 rounded-lg p-4" style={{ border: `2px solid ${ACCENT}`, height: "calc(100vh - 3rem)" }}>
              <div className="mb-6">
                <div className="text-white text-2xl font-bold">Crakk</div>
                <div className="text-xs text-slate-300 mt-1">Student Portal</div>
              </div>

              <nav className="flex flex-col gap-2 mt-6">
                <button className="text-left px-3 py-2 rounded bg-transparent text-slate-200 hover:bg-white/5">Dashboard</button>
                <button className="text-left px-3 py-2 rounded bg-transparent text-slate-200 hover:bg-white/5">Practice</button>
                <button className="text-left px-3 py-2 rounded bg-transparent text-slate-200 hover:bg-white/5">Tests</button>
                <button className="text-left px-3 py-2 rounded bg-transparent text-slate-200 hover:bg-white/5">Notes</button>
                <button className="text-left px-3 py-2 rounded bg-transparent text-slate-200 hover:bg-white/5">Badges</button>
              </nav>

              <div className="mt-auto pt-6">
                <button onClick={() => nav("/profile")} className="w-full rounded-md py-2 bg-white text-black font-medium">Profile</button>
              </div>
            </div>
          </aside>

          {/* Main area */}
          <main className="col-span-12 lg:col-span-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-white">Batch Report Dashboard</h1>
                <p className="text-sm text-slate-300 mt-1">Leaderboard overall & batch analysis</p>
              </div>

              <div className="flex items-center gap-3">
                <button onClick={() => setFilterOpen(true)} className="inline-flex items-center gap-2 px-3 py-2 rounded-md border" style={{ borderColor: ACCENT, color: ACCENT }}>
                  <IconFilter /> Filters
                </button>
                <button className="px-3 py-2 rounded-md bg-yellow-500 text-black font-semibold">Export</button>
              </div>
            </div>

            {/* Leaderboard / Big table card */}
            <div className="rounded-xl overflow-hidden" style={{ border: `2px solid ${ACCENT}` }}>
              <div className="p-3 border-b" style={{ borderColor: BORDER, background: "#141416" }}>
                <div className="flex items-center justify-between">
                  <h2 className="text-white font-semibold">Leaderboard Overall</h2>
                  <div className="text-sm text-slate-300">showing top 20</div>
                </div>
              </div>

              <div style={{ background: "#0b0b0c" }}>
                {/* table header */}
                <div className="grid grid-cols-[80px_120px_1fr_repeat(5,120px)] items-center p-3 text-sm text-slate-300 border-b" style={{ borderColor: BORDER }}>
                  <div>Rank</div>
                  <div>Roll</div>
                  <div>Name</div>
                  <div className="text-center">Math</div>
                  <div className="text-center">Physics</div>
                  <div className="text-center">Chem</div>
                  <div className="text-center">Overall</div>
                  <div className="text-center">Percentile</div>
                </div>

                {/* rows (dashed separators like sketch) */}
                <div>
                  {rows.map((r, idx) => (
                    <div key={r.rank} className="grid grid-cols-[80px_120px_1fr_repeat(5,120px)] items-center p-3 text-sm text-slate-200" style={{ borderBottom: "1px dashed rgba(255,255,255,0.06)" }}>
                      <div className="text-slate-300">{r.rank}</div>
                      <div className="text-slate-300">{r.roll}</div>
                      <div>{r.name}</div>
                      <div className="text-center">{r.math}</div>
                      <div className="text-center">{r.phys}</div>
                      <div className="text-center">{r.chem}</div>
                      <div className="text-center font-semibold">{r.total}</div>
                      <div className="text-center text-slate-400">{r.percentile}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Batch report notes area (sketch-like lines) */}
            <div className="mt-6 rounded-xl p-4" style={{ border: `2px solid ${ACCENT}`, background: "#0b0b0c" }}>
              <h3 className="text-white font-semibold mb-3">Batch Report</h3>
              <ul className="space-y-2 text-slate-200">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ background: ACCENT }} />
                  <div>Avg score = <strong>155</strong></div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ background: ACCENT }} />
                  <div>Highest score = <strong>263</strong></div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ background: ACCENT }} />
                  <div>65 students scored more than avg</div>
                </li>
                {/* add more as needed */}
              </ul>
            </div>

            {/* Filters modal (simple skeleton) */}
            {filterOpen && (
              <div className="fixed inset-0 z-50 grid place-items-center bg-black/60">
                <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-[760px] rounded-lg p-6" style={{ background: "#111111", border: `3px solid ${ACCENT}` }}>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-white font-bold">Filter — apply rules</h4>
                    <button onClick={() => setFilterOpen(false)} className="text-slate-300">Close ✕</button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-slate-300">Equal to</label>
                      <input className="w-full mt-1 px-3 py-2 rounded border bg-[#0b0b0b] text-white" placeholder="value" />
                    </div>

                    <div>
                      <label className="text-sm text-slate-300">Greater than</label>
                      <input className="w-full mt-1 px-3 py-2 rounded border bg-[#0b0b0b] text-white" placeholder="value" />
                    </div>

                    <div>
                      <label className="text-sm text-slate-300">Lesser than</label>
                      <input className="w-full mt-1 px-3 py-2 rounded border bg-[#0b0b0b] text-white" placeholder="value" />
                    </div>

                    <div>
                      <label className="text-sm text-slate-300">In range</label>
                      <div className="flex gap-2 mt-1">
                        <input className="flex-1 px-3 py-2 rounded border bg-[#0b0b0b] text-white" placeholder="from" />
                        <input className="flex-1 px-3 py-2 rounded border bg-[#0b0b0b] text-white" placeholder="to" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end gap-3">
                    <button onClick={() => setFilterOpen(false)} className="px-3 py-2 rounded bg-slate-700 text-white">Apply</button>
                    <button onClick={() => setFilterOpen(false)} className="px-3 py-2 rounded border" style={{ borderColor: ACCENT, color: ACCENT }}>Cancel</button>
                  </div>
                </motion.div>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
}
