"use client";

import { useEffect, useMemo, useState } from "react";
import ModuleWorkspace from "../components/ModuleWorkspace";
import { useLocalStorageState } from "../lib/use-local-storage";
import {
  Activity, ArrowRight, Award, BookOpen, BriefcaseBusiness, ChevronRight,
  FileText, GraduationCap, LayoutDashboard, Menu, MessageSquareText, Moon,
  Search, Settings, Sparkles, Sun, Target, UserRound, X, Zap,
  Bell, Clock3, TrendingUp, Newspaper, CalendarDays, ArrowUpRight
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
  return <article className="rounded-[22px] border border-[#eceaf3] bg-white p-5 shadow-[0_5px_24px_rgba(38,31,77,.035)] dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center justify-between"><span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{label}</span><span className={"rounded-xl p-2.5 " + tones[tint]}><Icon size={18}/></span></div><div className="mt-3 text-[30px] font-bold tracking-tight text-[#24213d] dark:text-white">{value}</div><p className="mt-1 text-[13px] text-slate-400">{caption}</p></article>;
}

export default function HomePage() {
  const [active, setActive] = useState("Overview");
  const [mobile, setMobile] = useState(false);
  const collapsed = false;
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

  const sidebar = <aside className={"fixed inset-y-0 left-0 z-40 flex flex-col border-r border-[#eeedf4] bg-white transition-all duration-300 dark:border-slate-800 dark:bg-[#11111d] " + (collapsed ? "w-[88px]" : "w-[270px]") + " " + (mobile ? "translate-x-0" : "-translate-x-full") + " lg:hidden"}>
    <div className={"flex h-[82px] shrink-0 items-center border-b border-[#f0eff5] dark:border-slate-800 " + (collapsed ? "justify-center px-3" : "justify-between px-6")}>
      <button onClick={() => navigate("Overview")} className="flex items-center gap-3 text-left">
        <span className="flex h-10 w-10 items-center justify-center rounded-[15px] bg-gradient-to-br from-[#6e5ce7] to-[#9279f5] text-white shadow-lg shadow-violet-200/70 dark:shadow-none"><GraduationCap size={22}/></span>
        {!collapsed && <span><b className="block text-[17px] tracking-tight text-[#25223e] dark:text-white">CareerPilot <i className="not-italic text-[#7967e9]">AI</i></b><small className="text-[13px] font-bold uppercase tracking-[.19em] text-slate-400">Career intelligence</small></span>}
      </button>
      {!collapsed && <button aria-label="Close menu" onClick={() => setMobile(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"><X size={18}/></button>}
    </div>
    <nav className={"flex-1 overflow-y-auto py-5 " + (collapsed ? "px-3" : "px-4")}>
      {navGroups.map(group => <div key={group.label} className="mb-6">
        {!collapsed && <p className="mb-2 px-3 text-[13px] font-extrabold tracking-[.16em] text-[#aaa7ba]">{group.label}</p>}
        <div className="space-y-1">{group.items.map(([name, Icon]) => <button key={name} title={collapsed ? name : undefined} onClick={() => navigate(name)} className={"group relative flex w-full items-center gap-3 rounded-[13px] px-3 py-[11px] text-left text-sm font-semibold transition-all duration-200 " + (collapsed ? "justify-center" : "") + (active === name ? " bg-[#f0edff] text-[#6d5bd7] dark:bg-violet-950/60 dark:text-violet-300" : " text-[#77758a] hover:bg-[#f7f6fb] hover:text-[#38344e] dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-white")}>
          {active === name && <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#7865e8]"/>}
          <Icon size={17} strokeWidth={active === name ? 2.3 : 1.9}/>{!collapsed && <span className="flex-1">{name}</span>}{!collapsed && active === name && <ChevronRight size={14}/>}
        </button>)}</div>
      </div>)}
    </nav>
    {!collapsed && <div className="mx-4 mb-4 rounded-[18px] bg-gradient-to-br from-[#6c5bdd] to-[#9582f1] p-4 text-white shadow-lg shadow-violet-200/50 dark:shadow-none">
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15"><Sparkles size={16}/></div>
      <b className="mt-3 block text-sm">Your next step starts here</b>
      <p className="mt-1 text-xs leading-4 text-violet-100">Build evidence, close skill gaps and keep moving forward.</p>
      <button onClick={() => navigate("My Profile")} className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-2 text-xs font-bold hover:bg-white/25">Update profile <ArrowRight size={12}/></button>
    </div>}
    <div className={"flex shrink-0 items-center border-t border-[#f0eff5] py-4 dark:border-slate-800 " + (collapsed ? "justify-center px-2" : "gap-3 px-5")}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eeeaff] text-xs font-bold text-[#6e5bd7]">{(profile.name || "S").slice(0,1).toUpperCase()}</span>
      {!collapsed && <span className="min-w-0 flex-1"><b className="block truncate text-[13px] text-[#343149] dark:text-white">{profile.name || "Student"}</b><small className="block truncate text-[13px] text-slate-400">{profile.targetRole}</small></span>}
      {!collapsed && <button onClick={() => navigate("Settings")} aria-label="Profile settings" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"><Settings size={15}/></button>}
    </div>
  </aside>;

  return <div className="min-h-screen bg-[#f7f7fb] text-[#302e45] transition-colors dark:bg-[#0c0c15] dark:text-slate-100">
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
          <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 items-center justify-center px-3 lg:flex">
            <div className="flex max-w-full items-center gap-1 rounded-[19px] border border-[#eae6f3] bg-[#f7f6fb]/90 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_5px_18px_rgba(54,42,100,.045)] dark:border-white/[.08] dark:bg-white/[.035] dark:shadow-[inset_0_1px_0_rgba(255,255,255,.035)]">
              {navGroups.map((group,index)=><div key={group.label} className="flex shrink-0 items-center gap-1">
                {index>0 && <span className="mx-1.5 h-6 w-px bg-gradient-to-b from-transparent via-[#dcd6ec] to-transparent dark:via-white/10"/>}
                <div className="flex items-center gap-0.5">
                  {group.items.map(([name,Icon])=><button key={name} onClick={()=>navigate(name)} aria-current={active===name ? "page" : undefined} className={"group relative inline-flex h-10 shrink-0 items-center gap-2 rounded-[13px] px-3 text-[11px] font-bold tracking-[-.01em] transition-all duration-300 ease-out " + (active===name ? "bg-gradient-to-br from-[#7562df] via-[#6b58d4] to-[#5945bd] text-white shadow-[0_5px_13px_rgba(98,77,201,.28),inset_0_1px_0_rgba(255,255,255,.24)] ring-1 ring-white/20 dark:from-[#8d7af5] dark:via-[#7865e7] dark:to-[#6552d0] dark:shadow-[0_5px_18px_rgba(117,97,231,.3)]" : "text-[#77738b] hover:bg-white hover:text-[#5141ad] hover:shadow-[0_2px_8px_rgba(45,35,90,.06)] dark:text-slate-400 dark:hover:bg-white/[.08] dark:hover:text-violet-200")}><Icon size={14} strokeWidth={active===name ? 2.35 : 1.9}/><span>{name}</span>{active===name && <span className="absolute inset-x-3 -bottom-[1px] h-px rounded-full bg-white/55"/>}</button>)}
                </div>
              </div>)}
            </div>
          </nav>
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <label className="hidden w-[205px] items-center gap-2.5 rounded-[13px] border border-[#eeedf4] bg-[#fafafe] px-3 py-2.5 xl:flex dark:border-slate-700 dark:bg-slate-900/80"><Search size={15} className="shrink-0 text-slate-400"/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search roles or skills..." className="min-w-0 w-full bg-transparent text-[11px] outline-none dark:text-white"/></label>
            <button aria-label="Notifications (demo)" title="Notifications (demo)" className="relative rounded-[13px] border border-[#eeedf4] bg-white p-2.5 text-slate-500 shadow-[0_2px_7px_rgba(35,25,80,.035)] transition hover:border-violet-200 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"><Bell size={16}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-violet-500 ring-2 ring-white dark:ring-slate-900"/></button>
            <button aria-label="Toggle color theme" onClick={() => setSettings(s => ({ ...s, theme: s.theme === "dark" ? "light" : "dark" }))} className="rounded-[13px] border border-[#eeedf4] bg-white p-2.5 text-slate-500 shadow-[0_2px_7px_rgba(35,25,80,.035)] transition hover:border-violet-200 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800">{dark ? <Sun size={16}/> : <Moon size={16}/>}</button>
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
              <div className="space-y-2.5">{[
                {title:"Junior Frontend Developer",company:"Northstar Digital",location:"Dhaka, Bangladesh",type:"Full-time",posted:"Posted 2 days ago",deadline:"18 Dec 2026",tags:["React","JavaScript","Tailwind CSS"],mark:"ND",tone:"bg-indigo-100 text-indigo-700"},
                {title:"React Developer Intern",company:"PixelCraft Studio",location:"Remote · Bangladesh",type:"Internship",posted:"Posted 1 day ago",deadline:"21 Dec 2026",tags:["React","REST API","Git"],mark:"PC",tone:"bg-fuchsia-100 text-fuchsia-700"},
                {title:"Web Developer Trainee",company:"BrightLayer Technologies",location:"Dhaka, Bangladesh",type:"Full-time",posted:"Posted 3 days ago",deadline:"24 Dec 2026",tags:["HTML","CSS","JavaScript"],mark:"BL",tone:"bg-sky-100 text-sky-700"}
              ].map(job=><article key={job.title} className="rounded-[15px] border border-[#efedf4] p-3.5 transition hover:border-violet-200 hover:bg-[#fcfbff] dark:border-slate-800 dark:hover:bg-slate-800/50"><div className="flex items-start gap-3"><span className={"flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold "+job.tone}>{job.mark}</span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><h4 className="text-[13px] font-bold text-slate-900 dark:text-white">{job.title}</h4><span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">{job.type}</span></div><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{job.company} · {job.location}</p><div className="mt-2 flex flex-wrap gap-1.5">{job.tags.map(tag=><span key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">{tag}</span>)}</div><div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-slate-400"><span className="inline-flex items-center gap-1"><Clock3 size={11}/> {job.posted}</span><span className="inline-flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-300"><CalendarDays size={11}/> Apply by {job.deadline}</span></div></div></div></article>)}</div>
              <button onClick={() => navigate("Job Matches")} className="mt-3 text-xs font-bold text-violet-700 dark:text-violet-300">Explore career profiles <ArrowRight size={12} className="ml-1 inline"/></button>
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
              <button onClick={() => navigate("Job Matches")} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-violet-700 dark:text-violet-300">Compare skills with roles <ArrowRight size={12}/></button>
            </section>
          </div>

          <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
            <section className="rounded-[20px] border border-[#e9e7f1] bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><div className="mb-3 flex items-center justify-between"><div><h3 className="text-[13px] font-bold text-slate-900 dark:text-white">Priority skills</h3><p className="mt-1 text-[13px] text-slate-400">Compact view from your latest AI analysis</p></div><button onClick={() => navigate("Skill Gap Analysis")} className="text-[13px] font-bold text-violet-700 dark:text-violet-300">View analysis <ArrowRight size={11} className="ml-1 inline"/></button></div>{analysis?.priorityGaps?.length ? <div className="flex flex-wrap gap-2">{analysis.priorityGaps.slice(0,5).map((gap,i)=><span key={gap.skill||i} className="inline-flex items-center gap-2 rounded-lg border border-amber-100 bg-amber-50/70 px-2.5 py-2 text-[13px] font-semibold text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200"><span>{gap.skill}</span><span className="rounded bg-white/70 px-1.5 py-0.5 text-xs uppercase dark:bg-black/20">{gap.priority}</span></span>)}</div> : <p className="text-xs text-slate-500 dark:text-slate-400">Run a profile analysis to see your highest-priority skill gaps here.</p>}</section>
            <section className="rounded-[20px] border border-[#e9e7f1] bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><div className="mb-3 flex items-center gap-2"><Activity size={16} className="text-violet-600"/><h3 className="text-[13px] font-bold text-slate-900 dark:text-white">Your skill portfolio</h3></div><div className="flex flex-wrap gap-2">{skills.slice(0,7).map(skill=><span key={skill.name} className="rounded-lg bg-slate-100 px-2.5 py-2 text-[13px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{skill.name}<span className="ml-1 text-slate-400">{skill.level}%</span></span>)}</div><button onClick={() => navigate("My Profile")} className="mt-3 text-[13px] font-bold text-violet-700 dark:text-violet-300">Manage skills <ArrowRight size={11} className="ml-1 inline"/></button></section>
          </div>
          <p className="text-center text-[13px] tracking-wide text-slate-400">ACADEMIC DEMO · Job listings and demand signals are sample data, not live internet feeds. Scores are guidance indicators, not hiring predictions.</p>
        </div> : active === "Settings" ? <section className="mx-auto max-w-3xl space-y-5"><div><h2 className="text-xl font-bold text-[#292640] dark:text-white">Settings</h2><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage appearance, AI preferences and local demo data.</p></div><div className="rounded-[22px] border border-[#eceaf3] bg-white p-6 dark:border-slate-800 dark:bg-slate-900"><h3 className="font-bold text-[#292640] dark:text-white">Appearance</h3><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Choose the interface theme.</p><div className="mt-4 grid grid-cols-2 gap-3"><button onClick={() => setSettings(s => ({...s,theme:"light"}))} className={"rounded-xl border p-4 text-left transition " + (!dark ? "border-violet-500 bg-violet-50 dark:bg-violet-950" : "border-slate-200 dark:border-slate-700")}><Sun size={18}/><b className="mt-2 block text-sm">Light mode</b><small className="text-xs text-slate-500">Bright workspace</small></button><button onClick={() => setSettings(s => ({...s,theme:"dark"}))} className={"rounded-xl border p-4 text-left transition " + (dark ? "border-violet-500 bg-violet-950/40" : "border-slate-200 dark:border-slate-700")}><Moon size={18}/><b className="mt-2 block text-sm">Dark mode</b><small className="text-xs text-slate-500">Low-light workspace</small></button></div></div><div className="rounded-[22px] border border-[#eceaf3] bg-white p-6 dark:border-slate-800 dark:bg-slate-900"><h3 className="font-bold text-[#292640] dark:text-white">AI preferences</h3><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">AI actions run only when you request them. This helps control free-tier usage.</p><div className="mt-4 flex items-center justify-between gap-4"><div><b className="text-sm text-slate-800 dark:text-slate-100">AI provider</b><p className="text-xs text-slate-500">Groq · server-side API integration</p></div><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">Configured via .env.local</span></div><div className="mt-4 flex items-center justify-between gap-4"><div><b className="text-sm text-slate-800 dark:text-slate-100">Email notifications</b><p className="text-xs text-slate-500">Preference saved locally; no email service connected.</p></div><input type="checkbox" checked={settings.emailUpdates} onChange={e => setSettings(s => ({...s,emailUpdates:e.target.checked}))} className="h-4 w-4 accent-violet-600"/></div></div><div className="rounded-[22px] border border-rose-200 bg-white p-6 dark:border-rose-900 dark:bg-slate-900"><h3 className="font-bold text-rose-700">Demo data</h3><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Remove locally saved CareerPilot profile, skills, certificates, roadmap and settings from this browser.</p><button onClick={resetDemo} className="mt-4 rounded-xl border border-rose-200 px-4 py-3 text-xs font-bold text-rose-700 hover:bg-rose-50 dark:border-rose-900 dark:hover:bg-rose-950">Reset demo data</button></div></section> : <ModuleWorkspace active={active} jobs={jobs} skills={skills} setSkills={setSkills} certificates={certificates} setCertificates={setCertificates} profile={profile} setProfile={setProfile} analysis={analysis} setAnalysis={setAnalysis} search={search}/>}
      </div>
    </main>
  </div>;
}
