import React, { useState } from "react";

// Simple reusable Card used on the profile page (tailwind)
const Card: React.FC<React.PropsWithChildren<{ title?: string; className?: string; right?: React.ReactNode }>> = ({ title, className = "", right, children }) => (
  <div className={"rounded-2xl bg-white border border-slate-200 p-4 shadow-sm " + className}>
    {title && (
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm md:text-base font-semibold text-slate-800 tracking-wide">{title}</h3>
        {right}
      </div>
    )}
    {children}
  </div>
);

const Field: React.FC<{
  label: string;
  value?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  type?: string;
}> = ({ label, value = "", onChange, placeholder = "", type = "text" }) => (
  <div className="flex flex-col">
    <label className="text-xs text-slate-600 mb-1">{label}</label>
    <input
      value={value}
      onChange={(e) => onChange && onChange(e.target.value)}
      placeholder={placeholder}
      type={type}
      className="rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-200"
    />
  </div>
);

const BadgeCard: React.FC<{ title: string; liked?: boolean }> = ({ title, liked }) => (
  <div className="rounded-2xl p-3 border border-slate-200 bg-white w-44">
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-full bg-slate-100" />
      <div className="flex-1">
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs text-slate-500">Badge description</div>
      </div>
      <div className="ml-2 text-red-500">{liked ? '♥' : '♡'}</div>
    </div>
  </div>
);

export default function CrakkProfile() {
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState("Mahalaxmi Somesetty");
  const [email, setEmail] = useState("maha@example.com");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("JEE Mains");
  const [year, setYear] = useState("1st Year");
  const [rollNo, setRollNo] = useState("");

  const badges = new Array(8).fill(0).map((_, i) => ({ id: i + 1, title: `Badge ${i + 1}`, liked: i % 3 === 0 }));

  return (
    <div className="min-h-screen p-6 bg-[linear-gradient(120deg,#fff6e9,#e8f4ff,#e3ffe9)]">
      <div className="mx-auto max-w-[1100px] grid grid-cols-12 gap-6">
        {/* Sidebar spacer - keep layout similar to home */}
        <aside className="hidden lg:block lg:col-span-3" />

        {/* Fixed: cleaned up main tag - removed stray text that caused JSX error */}
        <main className="col-span-12 lg:col-span-9 flex justify-center mx-auto">
          <div className="flex items-start gap-6 mx-auto">
            {/* Left column: profile card + tabs */}
            <div className="w-full max-w-[800px] mx-auto">
              <Card className="mb-6" title="My Profile">
                <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-slate-100 grid place-items-center text-2xl font-bold">M</div>
                    <div>
                      <div className="text-lg font-semibold">{fullName}</div>
                      <div className="text-xs text-slate-600">{course} • {year}</div>
                    </div>
                  </div>

                  <div className="ml-auto flex items-center gap-3">
                    <button onClick={() => setEditing(!editing)} className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm">
                      {editing ? 'Cancel' : 'Edit Profile'}
                    </button>
                    <button className="px-3 py-2 rounded-lg bg-sky-600 text-white text-sm">Save Changes</button>
                  </div>
                </div>
              </Card>

              <Card title="Personal Info" className="mb-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Field label="Full name" value={fullName} onChange={setFullName} placeholder="Your full name" />
                  <Field label="Email address" value={email} onChange={setEmail} placeholder="you@example.com" type="email" />
                  <Field label="Phone number" value={phone} onChange={setPhone} placeholder="Mobile no." />

                  <div className="col-span-1 md:col-span-2 grid grid-cols-3 gap-3">
                    <Field label="Course" value={course} onChange={setCourse} />
                    <Field label="Year" value={year} onChange={setYear} />
                    <Field label="Roll No" value={rollNo} onChange={setRollNo} />
                  </div>
                </div>
              </Card>

              <Card title="Achievements & Badges" className="mb-4" right={<div className="flex items-center gap-2"><input className="rounded-lg border border-slate-200 px-3 py-1 text-sm" placeholder="Search badges" /><button className="px-2 py-1 rounded bg-slate-100 text-sm">All</button></div>}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {badges.map((b) => (
                    <BadgeCard key={b.id} title={b.title} liked={b.liked} />
                  ))}
                </div>
              </Card>

              <Card title="Notes (Saved)" className="mb-6" right={<button className="px-3 py-1 rounded bg-slate-100 text-sm">Add note</button>}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Placeholder note cards */}
                  {[1,2,3,4].map((n)=> (
                    <div key={n} className="rounded-2xl border border-slate-200 p-3 bg-white">
                      <div className="text-sm font-semibold">Notes - {n}</div>
                      <div className="text-xs text-slate-500 mt-2">Brief description or tags</div>
                      <div className="mt-3">
                        <button className="px-3 py-1 rounded bg-green-100 text-green-700 text-sm">Open</button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
