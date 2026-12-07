"use client";

import { useEffect, useMemo, useState } from "react";
import ModuleWorkspace from "../components/ModuleWorkspace";
import { useLocalStorageState } from "../lib/use-local-storage";
import {
  Activity, ArrowRight, Award, BookOpen, BriefcaseBusiness, ChevronDown,
  FileText, GraduationCap, LayoutDashboard, Menu, MessageSquareText, Moon,
  Search, Settings, Sparkles, Sun, Target, UserRound, X, Zap,
  Bell, Clock3, TrendingUp, Newspaper, CalendarDays, ArrowUpRight, Bookmark, BookmarkCheck
} from "lucide-react";

const jobMenuItems = [["Job Listings", BriefcaseBusiness], ["Job Matching", Target], ["Job Readiness", Activity], ["Saved Jobs", Bookmark]];
const learningMenuItems = [["Skill Gap Analysis", Activity], ["Learning Roadmap", BookOpen], ["Mock Interview", MessageSquareText]];
const jobPageNames = ["Job Listings", "Job Matching", "Job Readiness", "Saved Jobs"];

const jobListings = [
  {
    id: "demo-northstar-frontend",
    title: "Junior Frontend Developer",
    company: "Northstar Digital",
    location: "Dhaka, Bangladesh",
    workplace: "Hybrid",
    type: "Full-time",
    experience: "0–1 years",
    salary: "BDT 30,000–45,000 / month",
    posted: "Dec 06, 2026",
    deadline: "Dec 18, 2026",
    skills: ["React", "JavaScript", "Tailwind CSS", "Git"],
    description: "Support the frontend team in building responsive product interfaces and improving user experiences."
  },
  {
    id: "demo-pixelcraft-intern",
    title: "React Developer Intern",
    company: "PixelCraft Studio",
    location: "Remote · Bangladesh",
    workplace: "Remote",
    type: "Internship",
    experience: "Entry level",
    salary: "Stipend available",
    posted: "Dec 07, 2026",
    deadline: "Dec 21, 2026",
    skills: ["React", "REST APIs", "Git", "CSS"],
    description: "Work with mentors on reusable React components, API integration and practical product features."
  },
  {
    id: "demo-brightlayer-trainee",
    title: "Web Developer Trainee",
    company: "BrightLayer Technologies",
    location: "Dhaka, Bangladesh",
    workplace: "On-site",
    type: "Full-time",
    experience: "Fresh graduates",
    salary: "BDT 25,000–35,000 / month",
    posted: "Dec 05, 2026",
    deadline: "Dec 24, 2026",
    skills: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    description: "Join a structured trainee programme focused on web fundamentals and production-ready development."
  },
  {
    id: "demo-cloudaxis-node",
    title: "Junior Node.js Developer",
    company: "CloudAxis Labs",
    location: "Dhaka, Bangladesh",
    workplace: "Hybrid",
    type: "Full-time",
    experience: "0–2 years",
    salary: "BDT 35,000–50,000 / month",
    posted: "Dec 04, 2026",
    deadline: "Dec 20, 2026",
    skills: ["Node.js", "Express", "MongoDB", "REST APIs"],
    description: "Help develop backend services, build REST endpoints and collaborate with frontend engineers."
  },
  {
    id: "demo-datawise-analyst",
    title: "Junior Data Analyst",
    company: "DataWise Solutions",
    location: "Dhaka, Bangladesh",
    workplace: "On-site",
    type: "Full-time",
    experience: "Entry level",
    salary: "BDT 28,000–40,000 / month",
    posted: "Dec 03, 2026",
    deadline: "Dec 19, 2026",
    skills: ["SQL", "Excel", "Python", "Data Visualization"],
    description: "Assist the analytics team with data cleaning, reporting and dashboard preparation."
  },
  {
    id: "demo-productlab-ui",
    title: "UI/UX Design Intern",
    company: "ProductLab",
    location: "Remote · Bangladesh",
    workplace: "Remote",
    type: "Internship",
    experience: "Entry level",
    salary: "Stipend available",
    posted: "Dec 02, 2026",
    deadline: "Dec 22, 2026",
    skills: ["Figma", "Wireframing", "Prototyping", "Design Systems"],
    description: "Assist with user research, wireframes and polished interface prototypes for digital products."
  }
];
const jobs = [
  { title: "Frontend Developer", company: "TechNova Solutions", skills: ["React", "JavaScript", "CSS", "Git"] },
  { title: "Junior React Developer", company: "PixelCraft Studio", skills: ["React", "JavaScript", "REST APIs"] },
  { title: "Web Developer Intern", company: "NextWave Digital", skills: ["HTML", "CSS", "JavaScript", "Git"] }
];
const initialSkills = [{ name: "JavaScript", level: 85 }, { name: "React", level: 78 }, { name: "HTML & CSS", level: 92 }, { name: "Node.js", level: 48 }];
const initialProfile = { name: "Student Demo", education: "Software Engineering · Daffodil International University", targetRole: "Frontend Developer", weeklyStudyHours: 6, projects: [] };
const initialSettings = { theme: "cupcake", emailUpdates: false };

function Metric({ label, value, caption, icon: Icon, tint = "violet" }) {
  const tones = { violet: "bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-300", blue: "bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-300", amber: "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300", green: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300" };
  return <article className="rounded-[22px] border border-[#eceaf3] bg-white p-5 shadow-[0_5px_24px_rgba(38,31,77,.035)] dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center justify-between"><span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</span><span className={"rounded-xl p-2.5 " + tones[tint]}><Icon size={18}/></span></div><div className="mt-3 text-[30px] font-bold tracking-tight text-[#24213d] dark:text-white">{value}</div><p className="mt-1 text-[13px] text-slate-400">{caption}</p></article>;
}

export default function HomePage() {
  const [active, setActive] = useState("Overview");
  const [mobile, setMobile] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [search, setSearch] = useState("");
  const [skills, setSkills] = useLocalStorageState("careerpilot-demo-skills", initialSkills);
  const [profile, setProfile] = useLocalStorageState("careerpilot-demo-profile", initialProfile);
  const [certificates, setCertificates] = useLocalStorageState("careerpilot-demo-certificates", []);
  const [analysis, setAnalysis] = useLocalStorageState("careerpilot-demo-latest-analysis", null);
  const [settings, setSettings] = useLocalStorageState("careerpilot-demo-settings", initialSettings);
  const [savedJobIds, setSavedJobIds] = useLocalStorageState("careerpilot-demo-saved-jobs", []);
  useEffect(() => {
    if (typeof document === "undefined") return;
    const isDark = settings.theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.dataset.theme = isDark ? "dark" : "cupcake";
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  }, [settings.theme]);
  const roleCoverage = useMemo(() => {
    const role = jobs.find(j => j.title === profile.targetRole) || jobs[0];
    if (!role?.skills.length) return 0;
    return Math.round(role.skills.filter(required => skills.some(s => s.name.toLowerCase().includes(required.toLowerCase()) || required.toLowerCase().includes(s.name.toLowerCase()))).length / role.skills.length * 100);
  }, [skills, profile.targetRole]);
  const dark = settings.theme === "dark";
  function navigate(name) { setActive(name); setMobile(false); setOpenMenu(null); }
  function resetDemo() {
    if (!window.confirm("Clear CareerPilot profile, skills, certificates, roadmap and preferences saved in this browser?")) return;
    Object.keys(localStorage).filter(k => k.startsWith("careerpilot-demo-")).forEach(k => localStorage.removeItem(k));
    window.location.reload();
  }

  const mobileNavButton = (label, Icon, activeState, onClick, expandable = false, expanded = false) => (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expandable ? expanded : undefined}
      className={"flex w-full items-center gap-3 rounded-2xl px-3.5 py-3 text-left text-[14px] font-semibold transition-all " + (activeState ? "bg-violet-50 text-violet-700 shadow-sm dark:bg-violet-950/50 dark:text-violet-200" : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/[.06]")}
    >
      <Icon size={18} strokeWidth={activeState ? 2.3 : 1.9}/>
      <span className="flex-1">{label}</span>
      {expandable && <ChevronDown size={15} className={"transition-transform " + (expanded ? "rotate-180" : "")}/>}
    </button>
  );

  const sidebar = <aside className={"fixed inset-y-0 left-0 z-50 flex w-[306px] max-w-[88vw] flex-col border-r border-[#eeedf4] bg-white shadow-2xl shadow-slate-950/10 transition-transform duration-300 dark:border-slate-800 dark:bg-[#11111d] " + (mobile ? "translate-x-0" : "-translate-x-full") + " lg:hidden"}>
    <div className="flex h-[82px] shrink-0 items-center justify-between border-b border-[#f0eff5] px-5 dark:border-slate-800">
      <button onClick={() => navigate("Overview")} className="flex items-center gap-3 text-left">
        <span className="flex h-10 w-10 items-center justify-center rounded-[15px] bg-gradient-to-br from-[#6e5ce7] to-[#9279f5] text-white shadow-lg shadow-violet-200/70 dark:shadow-none"><GraduationCap size={22}/></span>
        <span><b className="block text-[17px] tracking-tight text-[#25223e] dark:text-white">CareerPilot <i className="not-italic text-[#7967e9]">AI</i></b><small className="text-[10px] font-bold uppercase tracking-[.19em] text-slate-400">Career intelligence</small></span>
      </button>
      <button aria-label="Close menu" onClick={() => setMobile(false)} className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 dark:hover:bg-slate-800"><X size={18}/></button>
    </div>
    <nav aria-label="Mobile navigation" className="flex-1 space-y-2 overflow-y-auto px-4 py-5">
      {mobileNavButton("Home", LayoutDashboard, active === "Overview", () => navigate("Overview"))}
      <div>
        {mobileNavButton("Jobs", BriefcaseBusiness, jobPageNames.includes(active), () => setOpenMenu(openMenu === "Jobs" ? null : "Jobs"), true, openMenu === "Jobs")}
        {openMenu === "Jobs" && <div className="ml-6 mt-1 space-y-1 border-l border-violet-200 pl-3 dark:border-violet-900">{jobMenuItems.map(([name, Icon]) => <button key={name} onClick={() => navigate(name)} className={"flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition " + (active === name ? "bg-violet-600 text-white shadow-md shadow-violet-200/50 dark:shadow-none" : "text-slate-500 hover:bg-violet-50 hover:text-violet-700 dark:text-slate-400 dark:hover:bg-white/[.05] dark:hover:text-violet-200")}><Icon size={15}/>{name}</button>)}</div>}
      </div>
      {mobileNavButton("Resume", FileText, active === "Resume Analyzer", () => navigate("Resume Analyzer"))}
      <div>
        {mobileNavButton("Learning", GraduationCap, learningMenuItems.some(([name]) => name === active), () => setOpenMenu(openMenu === "Learning" ? null : "Learning"), true, openMenu === "Learning")}
        {openMenu === "Learning" && <div className="ml-6 mt-1 space-y-1 border-l border-violet-200 pl-3 dark:border-violet-900">{learningMenuItems.map(([name, Icon]) => <button key={name} onClick={() => navigate(name)} className={"flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition " + (active === name ? "bg-violet-600 text-white shadow-md shadow-violet-200/50 dark:shadow-none" : "text-slate-500 hover:bg-violet-50 hover:text-violet-700 dark:text-slate-400 dark:hover:bg-white/[.05] dark:hover:text-violet-200")}><Icon size={15}/>{name}</button>)}</div>}
      </div>
      {mobileNavButton("My Career", UserRound, active === "My Profile", () => navigate("My Profile"))}
      {mobileNavButton("Settings", Settings, active === "Settings", () => navigate("Settings"))}
    </nav>
    <div className="border-t border-[#f0eff5] px-5 py-4 dark:border-slate-800">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eeeaff] text-xs font-bold text-[#6e5bd7]">{(profile.name || "S").slice(0,1).toUpperCase()}</span>
        <span className="min-w-0 flex-1"><b className="block truncate text-[13px] text-[#343149] dark:text-white">{profile.name || "Student"}</b><small className="block truncate text-[11px] text-slate-400">{profile.targetRole}</small></span>
      </div>
    </div>
  </aside>;

  return <div id="careerpilot-shell" className="min-h-screen bg-[#f7f7fb] text-[#302e45] transition-colors dark:bg-[#0c0c15] dark:text-slate-100">
    {sidebar}
    {mobile && <button aria-label="Dismiss navigation" onClick={() => setMobile(false)} className="fixed inset-0 z-30 bg-slate-950/35 backdrop-blur-[2px] lg:hidden"/>}
    <main className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-[#e9e5f2]/90 bg-white/90 shadow-[0_10px_35px_rgba(44,31,94,.055)] backdrop-blur-2xl dark:border-white/[.07] dark:bg-[#0d0d18]/90 dark:shadow-[0_10px_35px_rgba(0,0,0,.22)]">
        <div className="mx-auto flex min-h-[78px] max-w-[1680px] items-center justify-between gap-4 px-4 sm:px-7 2xl:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <button aria-label="Open navigation" onClick={() => setMobile(true)} className="rounded-xl border border-slate-200/80 bg-white p-2.5 text-slate-600 shadow-sm transition hover:border-violet-200 hover:bg-violet-50 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"><Menu size={19}/></button>
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-[16px] bg-gradient-to-br from-[#5141bb] via-[#7662e9] to-[#ad8cff] text-white shadow-[0_7px_20px_rgba(105,82,220,.32)] ring-1 ring-white/70 dark:ring-white/10"><span className="absolute inset-[1px] rounded-[15px] bg-gradient-to-br from-white/25 to-transparent"/><Sparkles className="relative" size={20} strokeWidth={2.2}/></div>
            <div className="min-w-0"><div className="flex items-center gap-2"><p className="truncate text-[11px] font-black tracking-[.19em] text-[#6554bd] dark:text-violet-300">CAREERPILOT <span className="text-[#a28be9]">AI</span></p><span className="hidden rounded-full border border-emerald-200/80 bg-emerald-50 px-2 py-0.5 text-[8px] font-extrabold tracking-[.12em] text-emerald-700 sm:inline-flex dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300">DEMO</span></div><h1 className="truncate text-[14px] font-bold tracking-[-.02em] text-[#292640] dark:text-white">{active === "Overview" ? "Career workspace" : active}</h1></div>
          </div>
          <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 items-center justify-center px-2 lg:flex">
            <div className="flex items-center gap-1 rounded-[20px] border border-[#e9e5f2] bg-[#f8f7fc]/95 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,.95),0_8px_26px_rgba(54,42,100,.055)] dark:border-white/[.09] dark:bg-white/[.045] dark:shadow-[inset_0_1px_0_rgba(255,255,255,.04)]">
              <button onClick={() => navigate("Overview")} aria-current={active === "Overview" ? "page" : undefined} className={"inline-flex h-10 items-center gap-2 rounded-[14px] px-4 text-[12px] font-bold transition-all " + (active === "Overview" ? "bg-gradient-to-br from-[#7562df] to-[#5945bd] text-white shadow-[0_5px_15px_rgba(98,77,201,.25)]" : "text-slate-600 hover:bg-white hover:text-violet-700 dark:text-slate-300 dark:hover:bg-white/[.08] dark:hover:text-violet-200")}><LayoutDashboard size={15}/>Home</button>

              <div className="relative">
                <button onClick={() => setOpenMenu(openMenu === "Jobs" ? null : "Jobs")} aria-expanded={openMenu === "Jobs"} aria-haspopup="menu" className={"inline-flex h-10 items-center gap-2 rounded-[14px] px-4 text-[12px] font-bold transition-all " + (jobPageNames.includes(active) || openMenu === "Jobs" ? "bg-gradient-to-br from-[#7562df] to-[#5945bd] text-white shadow-[0_5px_15px_rgba(98,77,201,.25)]" : "text-slate-600 hover:bg-white hover:text-violet-700 dark:text-slate-300 dark:hover:bg-white/[.08] dark:hover:text-violet-200")}><BriefcaseBusiness size={15}/>Jobs<ChevronDown size={13} className={"transition-transform " + (openMenu === "Jobs" ? "rotate-180" : "")}/></button>
                {openMenu === "Jobs" && <div role="menu" className="absolute left-0 top-[calc(100%+12px)] z-50 w-[238px] rounded-2xl border border-violet-100 bg-white p-2 shadow-[0_18px_55px_rgba(40,30,90,.18)] dark:border-slate-700 dark:bg-[#171625] dark:shadow-black/40"><div className="px-3 pb-2 pt-1"><p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-violet-500">Career opportunities</p><p className="mt-1 text-xs text-slate-400">Choose your job workspace</p></div>{jobMenuItems.map(([name, Icon]) => <button key={name} role="menuitem" onClick={() => navigate(name)} className={"flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition " + (active === name ? "bg-violet-600 text-white shadow-sm" : "text-slate-600 hover:bg-violet-50 hover:text-violet-700 dark:text-slate-300 dark:hover:bg-white/[.06] dark:hover:text-violet-200")}><Icon size={16}/><span className="flex-1">{name}</span>{active === name && <span className="h-1.5 w-1.5 rounded-full bg-white"/>}</button>)}</div>}
              </div>

              <button onClick={() => navigate("Resume Analyzer")} aria-current={active === "Resume Analyzer" ? "page" : undefined} className={"inline-flex h-10 items-center gap-2 rounded-[14px] px-4 text-[12px] font-bold transition-all " + (active === "Resume Analyzer" ? "bg-gradient-to-br from-[#7562df] to-[#5945bd] text-white shadow-[0_5px_15px_rgba(98,77,201,.25)]" : "text-slate-600 hover:bg-white hover:text-violet-700 dark:text-slate-300 dark:hover:bg-white/[.08] dark:hover:text-violet-200")}><FileText size={15}/>Resume</button>

              <div className="relative">
                <button onClick={() => setOpenMenu(openMenu === "Learning" ? null : "Learning")} aria-expanded={openMenu === "Learning"} aria-haspopup="menu" className={"inline-flex h-10 items-center gap-2 rounded-[14px] px-4 text-[12px] font-bold transition-all " + (learningMenuItems.some(([name]) => name === active) || openMenu === "Learning" ? "bg-gradient-to-br from-[#7562df] to-[#5945bd] text-white shadow-[0_5px_15px_rgba(98,77,201,.25)]" : "text-slate-600 hover:bg-white hover:text-violet-700 dark:text-slate-300 dark:hover:bg-white/[.08] dark:hover:text-violet-200")}><GraduationCap size={15}/>Learning<ChevronDown size={13} className={"transition-transform " + (openMenu === "Learning" ? "rotate-180" : "")}/></button>
                {openMenu === "Learning" && <div role="menu" className="absolute left-0 top-[calc(100%+12px)] z-50 w-[238px] rounded-2xl border border-violet-100 bg-white p-2 shadow-[0_18px_55px_rgba(40,30,90,.18)] dark:border-slate-700 dark:bg-[#171625] dark:shadow-black/40"><div className="px-3 pb-2 pt-1"><p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-violet-500">Learning workspace</p><p className="mt-1 text-xs text-slate-400">Build skills and practice</p></div>{learningMenuItems.map(([name, Icon]) => <button key={name} role="menuitem" onClick={() => navigate(name)} className={"flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition " + (active === name ? "bg-violet-600 text-white shadow-sm" : "text-slate-600 hover:bg-violet-50 hover:text-violet-700 dark:text-slate-300 dark:hover:bg-white/[.06] dark:hover:text-violet-200")}><Icon size={16}/><span className="flex-1">{name}</span>{active === name && <span className="h-1.5 w-1.5 rounded-full bg-white"/>}</button>)}</div>}
              </div>

              <button onClick={() => navigate("My Profile")} aria-current={active === "My Profile" ? "page" : undefined} className={"inline-flex h-10 items-center gap-2 rounded-[14px] px-4 text-[12px] font-bold transition-all " + (active === "My Profile" ? "bg-gradient-to-br from-[#7562df] to-[#5945bd] text-white shadow-[0_5px_15px_rgba(98,77,201,.25)]" : "text-slate-600 hover:bg-white hover:text-violet-700 dark:text-slate-300 dark:hover:bg-white/[.08] dark:hover:text-violet-200")}><UserRound size={15}/>My Career</button>
            </div>
          </nav>
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <label className="hidden w-[205px] items-center gap-2.5 rounded-[13px] border border-[#eeedf4] bg-[#fafafe] px-3 py-2.5 xl:flex dark:border-slate-700 dark:bg-slate-900/80"><Search size={15} className="shrink-0 text-slate-400"/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search roles or skills..." className="min-w-0 w-full bg-transparent text-[11px] outline-none dark:text-white"/></label>
            <button aria-label="Notifications (demo)" title="Notifications (demo)" className="relative rounded-[13px] border border-[#eeedf4] bg-white p-2.5 text-slate-500 shadow-[0_2px_7px_rgba(35,25,80,.035)] transition hover:border-violet-200 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"><Bell size={16}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-violet-500 ring-2 ring-white dark:ring-slate-900"/></button>
            <button aria-label="Open settings" title="Settings" onClick={() => navigate("Settings")} className="rounded-[13px] border border-[#eeedf4] bg-white p-2.5 text-slate-500 shadow-[0_2px_7px_rgba(35,25,80,.035)] transition hover:border-violet-200 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"><Settings size={16}/></button>
            <button aria-label="Toggle color theme" onClick={() => setSettings(s => ({ ...s, theme: s.theme === "dark" ? "cupcake" : "dark" }))} className="rounded-[13px] border border-[#eeedf4] bg-white p-2.5 text-slate-500 shadow-[0_2px_7px_rgba(35,25,80,.035)] transition hover:border-violet-200 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800">{dark ? <Sun size={16}/> : <Moon size={16}/>}</button>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-[1480px] p-4 sm:p-7 lg:p-8">
        {active === "Overview" ? <div className="space-y-5">
          <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#28234f] via-[#51449b] to-[#806fe0] p-6 text-white shadow-[0_18px_50px_rgba(80,65,160,.14)] sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full border border-white/10"/><div className="pointer-events-none absolute -right-2 -top-10 h-56 w-56 rounded-full border border-white/10"/>
            <div className="relative max-w-[620px]"><span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[13px] font-bold uppercase tracking-[.14em] text-violet-100"><Sparkles size={12}/> Career intelligence workspace</span><h2 className="mt-4 text-[28px] font-bold leading-tight tracking-tight sm:text-[36px]">Make your next career move<br className="hidden sm:block"/> with clarity.</h2><p className="mt-3 max-w-[510px] text-sm leading-6 text-violet-100/90">Discover learning opportunities, explore entry-level roles and understand which skills are gaining attention.</p><div className="mt-5 flex flex-wrap gap-2.5"><button onClick={() => navigate("Skill Gap Analysis")} className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[13px] font-bold text-[#5e4fbd] shadow-lg transition hover:-translate-y-0.5">Analyze my skills <ArrowRight size={13}/></button><button onClick={() => navigate("My Profile")} className="rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-white/20">Update profile</button></div></div>
            <div className="relative mt-6 flex items-center gap-3 border-t border-white/15 pt-4 sm:absolute sm:bottom-7 sm:right-8 sm:mt-0 sm:border-0 sm:pt-0"><div className="flex h-[70px] w-[70px] items-center justify-center rounded-full border-4 border-white/15 bg-white/10"><div className="text-center"><b className="text-xl">{roleCoverage}%</b><p className="text-xs font-bold uppercase tracking-wider text-violet-100">Match</p></div></div><div><p className="text-[13px] font-semibold">Target role alignment</p><p className="mt-1 max-w-[135px] text-[13px] leading-4 text-violet-100">Based on your current skill profile.</p></div></div>
          </section>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Skill coverage" value={roleCoverage + "%"} caption="Against your selected role" icon={Target} tint="violet"/><Metric label="Technical skills" value={skills.length} caption="Your profile entries" icon={Zap} tint="blue"/><Metric label="Certificates" value={certificates.length} caption="Credentials added" icon={Award} tint="amber"/><Metric label="Role profiles" value={jobs.length} caption="Curated demo dataset" icon={BriefcaseBusiness} tint="green"/></div>

          <section className="rounded-[22px] border border-[#e9e7f1] bg-white p-4 shadow-[0_8px_30px_rgba(38,31,77,.035)] sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3"><div><div className="flex items-center gap-2"><GraduationCap size={18} className="text-violet-600"/><h3 className="text-[15px] font-bold text-[#292640] dark:text-white">Recommended courses</h3></div><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Learning suggestions based on your analyzed skill gaps.</p></div><button onClick={() => navigate("Skill Gap Analysis")} className="text-xs font-bold text-violet-700 hover:text-violet-900 dark:text-violet-300">Refresh recommendations <ArrowRight size={12} className="ml-1 inline"/></button></div>
            {analysis?.courseRecommendations?.length ? <div className="grid gap-3 lg:grid-cols-2">{analysis.courseRecommendations.slice(0,4).map((course,i)=><article key={course.courseTitle || i} className="group flex min-w-0 overflow-hidden rounded-[17px] border border-[#eceaf3] bg-white transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-100/50 dark:border-slate-700 dark:bg-slate-900 dark:hover:shadow-none"><div className={"relative flex w-[94px] shrink-0 items-center justify-center overflow-hidden text-white sm:w-[116px] " + (course.platform === "Coursera" ? "bg-gradient-to-br from-sky-700 to-cyan-500" : "bg-gradient-to-br from-violet-800 to-fuchsia-500")}><div className="absolute -right-7 -top-5 h-24 w-24 rounded-full border-[12px] border-white/10"/><GraduationCap size={28} className="relative"/></div><div className="min-w-0 flex-1 p-3.5"><div className="flex flex-wrap items-center gap-1.5"><span className="rounded-full bg-violet-50 px-2 py-1 text-xs font-bold uppercase text-violet-700 dark:bg-violet-950 dark:text-violet-300">{course.platform || "Learning"}</span><span className="text-[13px] text-slate-400">{course.skill}</span></div><h4 className="mt-2 line-clamp-2 text-sm font-bold leading-5 text-slate-900 dark:text-white">{course.courseTitle}</h4><p className="mt-1 line-clamp-2 text-xs leading-4 text-slate-500 dark:text-slate-400">{course.why}</p><a href={course.searchUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-violet-700 dark:text-violet-300">Explore course <ArrowUpRight size={12}/></a></div></article>)}</div> : <div className="flex flex-col items-start justify-between gap-3 rounded-[16px] border border-dashed border-violet-200 bg-violet-50/60 p-4 sm:flex-row sm:items-center dark:border-violet-900 dark:bg-violet-950/20"><div><b className="text-sm text-slate-800 dark:text-white">Your course shelf is ready to personalize</b><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Run an AI skill analysis to generate course suggestions matched to your profile.</p></div><button onClick={() => navigate("Skill Gap Analysis")} className="shrink-0 rounded-xl bg-violet-600 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-violet-700">Analyze profile <ArrowRight size={12} className="ml-1 inline"/></button></div>}
            <p className="mt-3 text-[13px] leading-4 text-slate-400">Course discovery links open official platform search pages; individual course listings are not independently verified.</p>
          </section>

          <div className="grid gap-4 xl:grid-cols-[1.25fr_.75fr]">
            <section className="rounded-[22px] border border-[#e9e7f1] bg-white p-4 shadow-[0_8px_30px_rgba(38,31,77,.035)] sm:p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 flex items-end justify-between gap-3"><div><div className="flex items-center gap-2"><BriefcaseBusiness size={17} className="text-violet-600"/><h3 className="text-[14px] font-bold text-[#292640] dark:text-white">Recently added jobs</h3></div><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Entry-level opportunities · sample listings</p></div><span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">Demo data</span></div>
              <div className="space-y-2.5">{jobListings.slice(0,3).map(job => {
                const saved = savedJobIds.includes(job.id);
                const initials = job.company.split(" ").map(part => part[0]).join("").slice(0,2).toUpperCase();
                return <article key={job.id} className="rounded-[15px] border border-[#efedf4] p-3.5 transition hover:border-violet-200 hover:bg-[#fcfbff] dark:border-slate-800 dark:hover:bg-slate-800/50">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-indigo-100 text-xs font-extrabold text-violet-700 dark:from-violet-950 dark:to-indigo-950 dark:text-violet-200">{initials}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-[13px] font-bold text-slate-900 dark:text-white">{job.title}</h4>
                        <div className="flex items-center gap-2"><span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">{job.type}</span>
                        <button onClick={() => setSavedJobIds(current => current.includes(job.id) ? current.filter(id => id !== job.id) : [...current, job.id])} aria-label={saved ? "Remove saved job" : "Save job"} title={saved ? "Remove saved job" : "Save job"} className="rounded-lg p-1.5 text-slate-400 transition hover:bg-violet-50 hover:text-violet-700 dark:hover:bg-violet-950/40">{saved ? <BookmarkCheck size={15}/> : <Bookmark size={15}/>}</button></div>
                      </div>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{job.company} · {job.location}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">{job.skills.slice(0,4).map(tag=><span key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">{tag}</span>)}</div>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-slate-400"><span className="inline-flex items-center gap-1"><Clock3 size={11}/> Posted {job.posted}</span><span className="inline-flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-300"><CalendarDays size={11}/> Apply by {job.deadline}</span></div>
                    </div>
                  </div>
                </article>;
              })}</div>
              <button onClick={() => navigate("Job Listings")} className="mt-3 text-xs font-bold text-violet-700 dark:text-violet-300">Browse all jobs <ArrowRight size={12} className="ml-1 inline"/></button>
            </section>

            <section className="rounded-[22px] border border-[#e9e7f1] bg-white p-4 shadow-[0_8px_30px_rgba(38,31,77,.035)] sm:p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 flex items-center justify-between gap-2"><div><div className="flex items-center gap-2"><Newspaper size={17} className="text-violet-600"/><h3 className="text-[14px] font-bold text-[#292640] dark:text-white">Skills in demand</h3></div><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Industry signal briefing</p></div><span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-bold text-slate-500 dark:bg-slate-800">SAMPLE</span></div>
              <div className="mb-3 rounded-xl bg-[#f7f5ff] p-3 dark:bg-violet-950/30"><div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-wide text-violet-700 dark:text-violet-300"><TrendingUp size={13}/> Demand watch</div><p className="mt-1 text-xs leading-4 text-slate-600 dark:text-slate-300">Illustrative trends for the demo. Live source monitoring is not connected yet.</p></div>
              <div className="space-y-3">{[
                {skill:"AI & LLM integration",signal:"Growing interest across software product teams",trend:"Emerging",source:"Sample industry signal"},
                {skill:"TypeScript",signal:"Commonly requested in modern frontend roles",trend:"High",source:"Sample job-skill analysis"},
                {skill:"Cloud & DevOps fundamentals",signal:"Useful for deployment and delivery workflows",trend:"High",source:"Sample industry signal"},
                {skill:"Data analytics",signal:"Appears across product and business roles",trend:"Rising",source:"Sample industry signal"}
              ].map((item,i)=><article key={item.skill} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0 dark:border-slate-800"><div className="flex items-center justify-between gap-2"><h4 className="text-[13px] font-bold text-slate-800 dark:text-white">{item.skill}</h4><span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">{item.trend}</span></div><p className="mt-1 text-[13px] leading-4 text-slate-500 dark:text-slate-400">{item.signal}</p><p className="mt-1 text-xs text-slate-400">{item.source}</p></article>)}</div>
              <button onClick={() => navigate("Job Matching")} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-violet-700 dark:text-violet-300">Compare skills with roles <ArrowRight size={12}/></button>
            </section>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
            <section className="rounded-[20px] border border-[#e9e7f1] bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><div className="mb-3 flex items-center justify-between"><div><h3 className="text-[13px] font-bold text-slate-900 dark:text-white">Priority skills</h3><p className="mt-1 text-[13px] text-slate-400">Compact view from your latest AI analysis</p></div><button onClick={() => navigate("Skill Gap Analysis")} className="text-[13px] font-bold text-violet-700 dark:text-violet-300">View analysis <ArrowRight size={11} className="ml-1 inline"/></button></div>{analysis?.priorityGaps?.length ? <div className="flex flex-wrap gap-2">{analysis.priorityGaps.slice(0,5).map((gap,i)=><span key={gap.skill||i} className="inline-flex items-center gap-2 rounded-lg border border-amber-100 bg-amber-50/70 px-2.5 py-2 text-[13px] font-semibold text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200"><span>{gap.skill}</span><span className="rounded bg-white/70 px-1.5 py-0.5 text-xs uppercase dark:bg-black/20">{gap.priority}</span></span>)}</div> : <p className="text-xs text-slate-500 dark:text-slate-400">Run a profile analysis to see your highest-priority skill gaps here.</p>}</section>
            <section className="rounded-[20px] border border-[#e9e7f1] bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><div className="mb-3 flex items-center gap-2"><Activity size={16} className="text-violet-600"/><h3 className="text-[13px] font-bold text-slate-900 dark:text-white">Your skill portfolio</h3></div><div className="flex flex-wrap gap-2">{skills.slice(0,7).map(skill=><span key={skill.name} className="rounded-lg bg-slate-100 px-2.5 py-2 text-[13px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{skill.name}<span className="ml-1 text-slate-400">{skill.level}%</span></span>)}</div><button onClick={() => navigate("My Profile")} className="mt-3 text-[13px] font-bold text-violet-700 dark:text-violet-300">Manage skills <ArrowRight size={11} className="ml-1 inline"/></button></section>
          </div>
          <p className="text-center text-[13px] tracking-wide text-slate-400">ACADEMIC DEMO · Job listings and demand signals are sample data, not live internet feeds. Scores are guidance indicators, not hiring predictions.</p>
        </div> : active === "Settings" ? <section className="mx-auto max-w-3xl space-y-5"><div><h2 className="text-xl font-bold text-[#292640] dark:text-white">Settings</h2><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage appearance, AI preferences and local demo data.</p></div><div className="rounded-[22px] border border-[#eceaf3] bg-white p-6 dark:border-slate-800 dark:bg-slate-900"><h3 className="font-bold text-[#292640] dark:text-white">Appearance</h3><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Choose the interface theme.</p><div className="mt-4 grid grid-cols-2 gap-3"><button onClick={() => setSettings(s => ({...s,theme:"cupcake"}))} className={"rounded-xl border p-4 text-left transition " + (!dark ? "border-violet-500 bg-violet-50 dark:bg-violet-950" : "border-slate-200 dark:border-slate-700")}><Sun size={18}/><b className="mt-2 block text-sm">Cupcake theme</b><small className="text-xs text-slate-500">Soft pastel DaisyUI palette</small></button><button onClick={() => setSettings(s => ({...s,theme:"dark"}))} className={"rounded-xl border p-4 text-left transition " + (dark ? "border-violet-500 bg-violet-950/40" : "border-slate-200 dark:border-slate-700")}><Moon size={18}/><b className="mt-2 block text-sm">Dark mode</b><small className="text-xs text-slate-500">Low-light workspace</small></button></div></div><div className="rounded-[22px] border border-[#eceaf3] bg-white p-6 dark:border-slate-800 dark:bg-slate-900"><h3 className="font-bold text-[#292640] dark:text-white">AI preferences</h3><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">AI actions run only when you request them. This helps control free-tier usage.</p><div className="mt-4 flex items-center justify-between gap-4"><div><b className="text-sm text-slate-800 dark:text-slate-100">AI provider</b><p className="text-xs text-slate-500">Groq · server-side API integration</p></div><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">Configured via .env.local</span></div><div className="mt-4 flex items-center justify-between gap-4"><div><b className="text-sm text-slate-800 dark:text-slate-100">Email notifications</b><p className="text-xs text-slate-500">Preference saved locally; no email service connected.</p></div><input type="checkbox" checked={settings.emailUpdates} onChange={e => setSettings(s => ({...s,emailUpdates:e.target.checked}))} className="h-4 w-4 accent-violet-600"/></div></div><div className="rounded-[22px] border border-rose-200 bg-white p-6 dark:border-rose-900 dark:bg-slate-900"><h3 className="font-bold text-rose-700">Demo data</h3><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Remove locally saved CareerPilot profile, skills, certificates, roadmap and settings from this browser.</p><button onClick={resetDemo} className="mt-4 rounded-xl border border-rose-200 px-4 py-3 text-xs font-bold text-rose-700 hover:bg-rose-50 dark:border-rose-900 dark:hover:bg-rose-950">Reset demo data</button></div></section> : <ModuleWorkspace active={active} jobs={jobs} skills={skills} setSkills={setSkills} certificates={certificates} setCertificates={setCertificates} profile={profile} setProfile={setProfile} analysis={analysis} setAnalysis={setAnalysis} search={search} jobListings={jobListings} savedJobIds={savedJobIds} setSavedJobIds={setSavedJobIds} onNavigate={navigate}/>}
      </div>
    </main>
  </div>;
}
