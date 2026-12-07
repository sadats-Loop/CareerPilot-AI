"use client";

import { useEffect, useMemo, useState } from "react";
import ModuleWorkspace from "../components/ModuleWorkspace";
import { useLocalStorageState } from "../lib/use-local-storage";
import {
  Activity, ArrowRight, Award, BookOpen, BriefcaseBusiness, ChevronRight,
  FileText, GraduationCap, LayoutDashboard, Menu, MessageSquareText, Moon,
  Search, Settings, Sparkles, Sun, Target, UserRound, X, Zap, PanelLeftClose,
  PanelLeftOpen, Bell, Command
} from "lucide-react";

const navGroups = [
  { label: "WORKSPACE", items: [["Overview", LayoutDashboard]] },
  { label: "CAREER DEVELOPMENT", items: [["My Profile", UserRound], ["Job Matches", BriefcaseBusiness], ["Job Readiness", Target], ["Skill Gap Analysis", Activity]] },
  { label: "LEARNING & TOOLS", items: [["Learning Roadmap", BookOpen], ["Mock Interview", MessageSquareText], ["Resume Analyzer", FileText]] },
  { label: "PREFERENCES", items: [["Settings", Settings]] }
];
const jobs = [
  { title: "Frontend Developer", company: "TechNova Solutions", skills: ["React", "JavaScript", "CSS", "Git"] },
  { title: "Junior React Developer", company: "PixelCraft Studio", skills: ["React", "JavaScript", "REST APIs"] },
  { title: "Web Developer Intern", company: "NextWave Digital", skills: ["HTML", "CSS", "JavaScript", "Git"] }
];
const initialSkills = [{ name: "JavaScript", level: 85 }, { name: "React", level: 78 }, { name: "HTML & CSS", level: 92 }, { name: "Node.js", level: 48 }];
const initialProfile = { name: "Student Demo", education: "Software Engineering · Daffodil International University", targetRole: "Frontend Developer", weeklyStudyHours: 6, projects: [] };
const initialSettings = { theme: "light", emailUpdates: false };

function Metric({ label, value, caption, icon: Icon, tint = "violet" }) {
  const tones = { violet: "bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300", blue: "bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-300", amber: "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300", green: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300" };
  return <article className="rounded-[22px] border border-[#eceaf3] bg-white p-5 shadow-[0_5px_24px_rgba(38,31,77,.035)] dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center justify-between"><span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</span><span className={"rounded-xl p-2.5 " + tones[tint]}><Icon size={18}/></span></div><div className="mt-3 text-[30px] font-bold tracking-tight text-[#24213d] dark:text-white">{value}</div><p className="mt-1 text-[11px] text-slate-400">{caption}</p></article>;
}

export default function HomePage() {
  const [active, setActive] = useState("Overview");
  const [mobile, setMobile] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");
  const [skills, setSkills] = useLocalStorageState("careerpilot-demo-skills", initialSkills);
  const [profile, setProfile] = useLocalStorageState("careerpilot-demo-profile", initialProfile);
  const [certificates, setCertificates] = useLocalStorageState("careerpilot-demo-certificates", []);
  const [analysis, setAnalysis] = useLocalStorageState("careerpilot-demo-latest-analysis", null);
  const [settings, setSettings] = useLocalStorageState("careerpilot-demo-settings", initialSettings);
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", settings.theme === "dark");
    document.documentElement.style.colorScheme = settings.theme;
  }, [settings.theme]);
  const roleCoverage = useMemo(() => {
    const role = jobs.find(j => j.title === profile.targetRole) || jobs[0];
    if (!role?.skills.length) return 0;
    return Math.round(role.skills.filter(required => skills.some(s => s.name.toLowerCase().includes(required.toLowerCase()) || required.toLowerCase().includes(s.name.toLowerCase()))).length / role.skills.length * 100);
  }, [skills, profile.targetRole]);
  const dark = settings.theme === "dark";
  function navigate(name) { setActive(name); setMobile(false); }
  function resetDemo() {
    if (!window.confirm("Clear CareerPilot profile, skills, certificates, roadmap and preferences saved in this browser?")) return;
    Object.keys(localStorage).filter(k => k.startsWith("careerpilot-demo-")).forEach(k => localStorage.removeItem(k));
    window.location.reload();
  }

  const sidebar = <aside className={"fixed inset-y-0 left-0 z-40 flex flex-col border-r border-[#eeedf4] bg-white transition-all duration-300 dark:border-slate-800 dark:bg-[#11111d] " + (collapsed ? "w-[88px]" : "w-[270px]") + " " + (mobile ? "translate-x-0" : "-translate-x-full lg:translate-x-0")}>
    <div className={"flex h-[82px] shrink-0 items-center border-b border-[#f0eff5] dark:border-slate-800 " + (collapsed ? "justify-center px-3" : "justify-between px-6")}>
      <button onClick={() => navigate("Overview")} className="flex items-center gap-3 text-left">
        <span className="flex h-10 w-10 items-center justify-center rounded-[15px] bg-gradient-to-br from-[#6e5ce7] to-[#9279f5] text-white shadow-lg shadow-violet-200/70 dark:shadow-none"><GraduationCap size={22}/></span>
        {!collapsed && <span><b className="block text-[17px] tracking-tight text-[#25223e] dark:text-white">CareerPilot <i className="not-italic text-[#7967e9]">AI</i></b><small className="text-[9px] font-bold uppercase tracking-[.19em] text-slate-400">Career intelligence</small></span>}
      </button>
      {!collapsed && <button aria-label="Close menu" onClick={() => setMobile(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"><X size={18}/></button>}
    </div>
    <nav className={"flex-1 overflow-y-auto py-5 " + (collapsed ? "px-3" : "px-4")}>
      {navGroups.map(group => <div key={group.label} className="mb-6">
        {!collapsed && <p className="mb-2 px-3 text-[9px] font-extrabold tracking-[.16em] text-[#aaa7ba]">{group.label}</p>}
        <div className="space-y-1">{group.items.map(([name, Icon]) => <button key={name} title={collapsed ? name : undefined} onClick={() => navigate(name)} className={"group relative flex w-full items-center gap-3 rounded-[13px] px-3 py-[11px] text-left text-[12px] font-semibold transition-all duration-200 " + (collapsed ? "justify-center" : "") + (active === name ? " bg-[#f0edff] text-[#6d5bd7] dark:bg-violet-950/60 dark:text-violet-300" : " text-[#77758a] hover:bg-[#f7f6fb] hover:text-[#38344e] dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-white")}>
          {active === name && <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#7865e8]"/>}
          <Icon size={17} strokeWidth={active === name ? 2.3 : 1.9}/>{!collapsed && <span className="flex-1">{name}</span>}{!collapsed && active === name && <ChevronRight size={14}/>}
        </button>)}</div>
      </div>)}
    </nav>
    {!collapsed && <div className="mx-4 mb-4 rounded-[18px] bg-gradient-to-br from-[#6c5bdd] to-[#9582f1] p-4 text-white shadow-lg shadow-violet-200/50 dark:shadow-none">
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15"><Sparkles size={16}/></div>
      <b className="mt-3 block text-[12px]">Your next step starts here</b>
      <p className="mt-1 text-[10px] leading-4 text-violet-100">Build evidence, close skill gaps and keep moving forward.</p>
      <button onClick={() => navigate("My Profile")} className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-2 text-[10px] font-bold hover:bg-white/25">Update profile <ArrowRight size={12}/></button>
    </div>}
    <div className={"flex shrink-0 items-center border-t border-[#f0eff5] py-4 dark:border-slate-800 " + (collapsed ? "justify-center px-2" : "gap-3 px-5")}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eeeaff] text-xs font-bold text-[#6e5bd7]">{(profile.name || "S").slice(0,1).toUpperCase()}</span>
      {!collapsed && <span className="min-w-0 flex-1"><b className="block truncate text-[11px] text-[#343149] dark:text-white">{profile.name || "Student"}</b><small className="block truncate text-[9px] text-slate-400">{profile.targetRole}</small></span>}
      {!collapsed && <button onClick={() => navigate("Settings")} aria-label="Profile settings" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"><Settings size={15}/></button>}
    </div>
  </aside>;

  return <div className="min-h-screen bg-[#f7f7fb] text-[#302e45] transition-colors dark:bg-[#0c0c15] dark:text-slate-100">
    {sidebar}
    {mobile && <button aria-label="Dismiss navigation" onClick={() => setMobile(false)} className="fixed inset-0 z-30 bg-slate-950/35 backdrop-blur-[2px] lg:hidden"/>}
    <main className={"min-h-screen transition-[padding] duration-300 " + (collapsed ? "lg:pl-[88px]" : "lg:pl-[270px]")}>
      <header className="sticky top-0 z-20 flex h-[82px] items-center justify-between border-b border-[#eeedf4]/90 bg-white/85 px-4 backdrop-blur-2xl dark:border-slate-800 dark:bg-[#11111d]/90 sm:px-7">
        <div className="flex min-w-0 items-center gap-3">
          <button aria-label="Open navigation" onClick={() => setMobile(true)} className="rounded-xl p-2.5 text-slate-500 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"><Menu size={19}/></button>
          <button aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={() => setCollapsed(v => !v)} className="hidden rounded-xl border border-[#eceaf3] p-2.5 text-slate-500 hover:bg-[#f7f6fb] lg:inline-flex dark:border-slate-700 dark:hover:bg-slate-800">{collapsed ? <PanelLeftOpen size={17}/> : <PanelLeftClose size={17}/>}</button>
          <div className="min-w-0"><p className="truncate text-[9px] font-bold tracking-[.13em] text-[#aaa7ba]">CAREERPILOT / {active.toUpperCase()}</p><h1 className="truncate text-[15px] font-bold tracking-tight text-[#292640] dark:text-white">{active === "Overview" ? "Your learning overview" : active}</h1></div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <label className="hidden w-[220px] items-center gap-2.5 rounded-xl border border-[#eeedf4] bg-[#fafafe] px-3 py-2.5 md:flex dark:border-slate-700 dark:bg-slate-900"><Search size={15} className="shrink-0 text-slate-400"/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search roles or skills..." className="min-w-0 w-full bg-transparent text-[11px] outline-none dark:text-white"/></label>
          <button aria-label="Notifications (demo)" title="Notifications (demo)" className="relative rounded-xl border border-[#eeedf4] p-2.5 text-slate-500 hover:bg-[#f7f6fb] dark:border-slate-700 dark:hover:bg-slate-800"><Bell size={16}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-violet-500"/></button>
          <button aria-label="Toggle color theme" onClick={() => setSettings(s => ({ ...s, theme: s.theme === "dark" ? "light" : "dark" }))} className="rounded-xl border border-[#eeedf4] p-2.5 text-slate-500 transition hover:border-violet-200 hover:bg-violet-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">{dark ? <Sun size={16}/> : <Moon size={16}/>}</button>
          <span className="hidden rounded-lg bg-[#f0edff] px-3 py-2 text-[9px] font-extrabold tracking-wide text-[#6d5bd7] sm:inline dark:bg-violet-950 dark:text-violet-300">DEMO WORKSPACE</span>
        </div>
      </header>
      <div className="mx-auto max-w-[1480px] p-4 sm:p-7 lg:p-8">
        {active === "Overview" ? <div className="space-y-6">
          <section className="relative overflow-hidden rounded-[27px] bg-gradient-to-br from-[#29254f] via-[#51469c] to-[#8776e8] p-7 text-white shadow-[0_18px_50px_rgba(100,84,190,.16)] sm:p-9">
            <div className="absolute -right-20 -top-28 h-[360px] w-[360px] rounded-full border border-white/10"/><div className="absolute -right-4 -top-12 h-[250px] w-[250px] rounded-full border border-white/10"/><div className="absolute bottom-[-100px] right-[15%] h-[220px] w-[220px] rounded-full bg-violet-300/10 blur-3xl"/>
            <div className="relative max-w-[650px]"><span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.15em] text-violet-100"><Sparkles size={12}/> Personalized career intelligence</span><h2 className="mt-5 text-[30px] font-bold leading-[1.15] tracking-tight sm:text-[38px]">Learn with direction.<br/>Grow with confidence.</h2><p className="mt-3 max-w-[520px] text-[12px] leading-6 text-violet-100/90">Turn your skills, projects and certificates into a clearer picture of your career readiness—and discover what to learn next.</p><div className="mt-6 flex flex-wrap gap-3"><button onClick={() => navigate("My Profile")} className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-[11px] font-bold text-[#6253c6] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-violet-50">Update my profile <ArrowRight size={14}/></button><button onClick={() => navigate("Learning Roadmap")} className="rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-[11px] font-semibold text-white transition hover:bg-white/20">View learning plan</button></div></div>
            <div className="relative mt-8 flex items-center gap-4 border-t border-white/15 pt-5 sm:absolute sm:bottom-8 sm:right-9 sm:mt-0 sm:border-0 sm:pt-0"><div className="flex h-[86px] w-[86px] items-center justify-center rounded-full border-[5px] border-white/15 bg-white/10"><div className="text-center"><b className="text-[24px]">{roleCoverage}%</b><p className="text-[8px] font-bold uppercase tracking-wider text-violet-100">Coverage</p></div></div><div><p className="text-[11px] font-semibold">Target role alignment</p><p className="mt-1 max-w-[140px] text-[9px] leading-4 text-violet-100">Based on skills listed in your current profile.</p></div></div>
          </section>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Skill coverage" value={roleCoverage + "%"} caption="Against your selected role" icon={Target} tint="violet"/><Metric label="Technical skills" value={skills.length} caption="Self-assessed profile entries" icon={Zap} tint="blue"/><Metric label="Certificates" value={certificates.length} caption="Credentials you've added" icon={Award} tint="amber"/><Metric label="Curated job profiles" value={jobs.length} caption="Illustrative role dataset" icon={BriefcaseBusiness} tint="green"/></div>
          {analysis?.summary && <section className="rounded-[22px] border border-violet-100 bg-[#f1efff] p-5 dark:border-violet-900 dark:bg-violet-950/40"><div className="flex items-center gap-2 text-[11px] font-bold text-violet-700 dark:text-violet-300"><Sparkles size={15}/> Latest AI profile insight</div><p className="mt-3 text-[12px] leading-6 text-slate-700 dark:text-slate-200">{analysis.summary}</p><div className="mt-3 flex flex-wrap gap-2">{(analysis.priorityGaps || []).slice(0,4).map((gap,i) => <span key={i} className="rounded-full border border-amber-200 bg-white px-3 py-1.5 text-[9px] font-semibold text-amber-800 dark:border-amber-900 dark:bg-slate-900 dark:text-amber-300">{gap.skill} · {gap.priority}</span>)}</div><button onClick={() => navigate("My Profile")} className="mt-4 text-[10px] font-bold text-violet-700 dark:text-violet-300">Update profile and re-analyze <ArrowRight size={12} className="ml-1 inline"/></button></section>}
          <div className="grid gap-5 xl:grid-cols-[1.05fr_.95fr]">
            <section className="rounded-[22px] border border-[#eceaf3] bg-white p-5 shadow-[0_5px_24px_rgba(38,31,77,.035)] sm:p-6 dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center justify-between gap-3"><div><h3 className="text-[14px] font-bold text-[#292640] dark:text-white">Your skill portfolio</h3><p className="mt-1 text-[10px] text-slate-400">Self-assessed proficiency levels</p></div><button onClick={() => navigate("My Profile")} className="rounded-lg px-3 py-2 text-[10px] font-bold text-violet-700 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-950">Edit skills <ArrowRight size={11} className="ml-1 inline"/></button></div><div className="mt-6 space-y-5">{skills.map(skill => <div key={skill.name}><div className="mb-2 flex justify-between text-[11px]"><b className="text-[#39364f] dark:text-slate-100">{skill.name}</b><span className="font-semibold text-slate-500">{skill.level}%</span></div><div className="h-[7px] overflow-hidden rounded-full bg-[#f0eff6] dark:bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-[#7765e8] to-[#a18df4]" style={{ width: skill.level + "%" }}/></div></div>)}</div></section>
            <section className="rounded-[22px] border border-[#eceaf3] bg-white p-5 shadow-[0_5px_24px_rgba(38,31,77,.035)] sm:p-6 dark:border-slate-800 dark:bg-slate-900"><div><h3 className="text-[14px] font-bold text-[#292640] dark:text-white">Recommended next steps</h3><p className="mt-1 text-[10px] text-slate-400">Small actions to strengthen your profile</p></div><div className="mt-5 space-y-2.5">{[["Add certificates","Record completed courses and credentials","My Profile",Award],["Explore matching roles","Compare your skills with role requirements","Job Matches",BriefcaseBusiness],["Build a learning roadmap","Turn priority gaps into practical goals","Learning Roadmap",BookOpen]].map(([title,desc,target,Icon]) => <button key={title} onClick={() => navigate(target)} className="group flex w-full items-center gap-3 rounded-[15px] border border-[#f0eff5] p-3 text-left transition hover:border-violet-200 hover:bg-[#faf9ff] dark:border-slate-800 dark:hover:border-violet-900 dark:hover:bg-slate-800"><span className="rounded-xl bg-[#f1efff] p-2.5 text-violet-700 dark:bg-violet-950 dark:text-violet-300"><Icon size={16}/></span><span className="min-w-0 flex-1"><b className="block text-[11px] text-[#39364f] dark:text-slate-100">{title}</b><small className="mt-1 block text-[9px] text-slate-400">{desc}</small></span><ChevronRight size={14} className="text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-violet-500"/></button>)}</div></section>
          </div>
          <section className="rounded-[22px] border border-[#eceaf3] bg-white p-5 shadow-[0_5px_24px_rgba(38,31,77,.035)] sm:p-6 dark:border-slate-800 dark:bg-slate-900"><div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-[14px] font-bold text-[#292640] dark:text-white">Explore career paths</h3><p className="mt-1 text-[10px] text-slate-400">Curated sample role requirements for your academic demo</p></div><button onClick={() => navigate("Job Matches")} className="rounded-lg bg-[#f1efff] px-3 py-2 text-[10px] font-bold text-violet-700 hover:bg-violet-100 dark:bg-violet-950 dark:text-violet-300">View all roles <ArrowRight size={11} className="ml-1 inline"/></button></div><div className="mt-5 grid gap-3 lg:grid-cols-3">{jobs.map(role => { const score = Math.round(role.skills.filter(s => skills.some(x => x.name.toLowerCase().includes(s.toLowerCase()) || s.toLowerCase().includes(x.name.toLowerCase()))).length / role.skills.length * 100); return <article key={role.title} className="rounded-[16px] border border-[#f0eff5] p-4 transition hover:-translate-y-0.5 hover:border-violet-200 dark:border-slate-800 dark:hover:border-violet-900"><div className="flex items-start justify-between gap-2"><div><b className="text-[12px] text-[#343149] dark:text-white">{role.title}</b><p className="mt-1 text-[10px] text-slate-400">{role.company}</p></div><span className="rounded-lg bg-[#f1efff] px-2 py-1 text-[11px] font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300">{score}%</span></div><div className="mt-3 flex flex-wrap gap-1.5">{role.skills.map(s => <span key={s} className="rounded-md bg-[#f6f5f9] px-2 py-1 text-[9px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">{s}</span>)}</div></article>; })}</div></section>
          <p className="text-center text-[9px] tracking-wide text-slate-400">ACADEMIC DEMO · Curated sample role data · Scores are guidance indicators, not hiring predictions.</p>
        </div> : active === "Settings" ? <section className="mx-auto max-w-3xl space-y-5"><div><h2 className="text-xl font-bold text-[#292640] dark:text-white">Settings</h2><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage appearance, AI preferences and local demo data.</p></div><div className="rounded-[22px] border border-[#eceaf3] bg-white p-6 dark:border-slate-800 dark:bg-slate-900"><h3 className="font-bold text-[#292640] dark:text-white">Appearance</h3><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Choose the interface theme.</p><div className="mt-4 grid grid-cols-2 gap-3"><button onClick={() => setSettings(s => ({...s,theme:"light"}))} className={"rounded-xl border p-4 text-left transition " + (!dark ? "border-violet-500 bg-violet-50 dark:bg-violet-950" : "border-slate-200 dark:border-slate-700")}><Sun size={18}/><b className="mt-2 block text-sm">Light mode</b><small className="text-xs text-slate-500">Bright workspace</small></button><button onClick={() => setSettings(s => ({...s,theme:"dark"}))} className={"rounded-xl border p-4 text-left transition " + (dark ? "border-violet-500 bg-violet-950/40" : "border-slate-200 dark:border-slate-700")}><Moon size={18}/><b className="mt-2 block text-sm">Dark mode</b><small className="text-xs text-slate-500">Low-light workspace</small></button></div></div><div className="rounded-[22px] border border-[#eceaf3] bg-white p-6 dark:border-slate-800 dark:bg-slate-900"><h3 className="font-bold text-[#292640] dark:text-white">AI preferences</h3><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">AI actions run only when you request them. This helps control free-tier usage.</p><div className="mt-4 flex items-center justify-between gap-4"><div><b className="text-sm text-slate-800 dark:text-slate-100">AI provider</b><p className="text-xs text-slate-500">Groq · server-side API integration</p></div><span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">Configured via .env.local</span></div><div className="mt-4 flex items-center justify-between gap-4"><div><b className="text-sm text-slate-800 dark:text-slate-100">Email notifications</b><p className="text-xs text-slate-500">Preference saved locally; no email service connected.</p></div><input type="checkbox" checked={settings.emailUpdates} onChange={e => setSettings(s => ({...s,emailUpdates:e.target.checked}))} className="h-4 w-4 accent-violet-600"/></div></div><div className="rounded-[22px] border border-rose-200 bg-white p-6 dark:border-rose-900 dark:bg-slate-900"><h3 className="font-bold text-rose-700">Demo data</h3><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Remove locally saved CareerPilot profile, skills, certificates, roadmap and settings from this browser.</p><button onClick={resetDemo} className="mt-4 rounded-xl border border-rose-200 px-4 py-3 text-xs font-bold text-rose-700 hover:bg-rose-50 dark:border-rose-900 dark:hover:bg-rose-950">Reset demo data</button></div></section> : <ModuleWorkspace active={active} jobs={jobs} skills={skills} setSkills={setSkills} certificates={certificates} setCertificates={setCertificates} profile={profile} setProfile={setProfile} analysis={analysis} setAnalysis={setAnalysis} search={search}/>}
      </div>
    </main>
  </div>;
}
