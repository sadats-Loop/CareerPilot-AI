"use client";

import { useState } from "react";
import { useLocalStorageState } from "../lib/use-local-storage";
import AiAssistantPanel from "./AiAssistantPanel";
import { Award, BookOpen, FileText, Plus, Trash2, UserRound } from "lucide-react";

const initialProfile = { name: "Student Demo", education: "Software Engineering · Daffodil International University", targetRole: "Frontend Developer", weeklyStudyHours: 6, projects: [] };
const initialTasks = [
  { title: "Build a React project with reusable components", skill: "React", priority: "High", done: false },
  { title: "Practice JavaScript asynchronous programming", skill: "JavaScript", priority: "High", done: false },
  { title: "Learn REST API integration", skill: "APIs", priority: "Medium", done: false },
  { title: "Publish a project with a clear README", skill: "Git & GitHub", priority: "Medium", done: false }
];

export default function ModuleWorkspace({ active, jobs, skills, setSkills, certificates, setCertificates, profile, setProfile, analysis, setAnalysis, search = "" }) {
  const [newSkill, setNewSkill] = useState("");
  const [newCertificate, setNewCertificate] = useState({ name: "", issuer: "", skill: "", date: "" });
  const [tasks, setTasks] = useLocalStorageState("careerpilot-demo-roadmap", initialTasks);
  const [resumeText, setResumeText] = useState("");
  const [answers, setAnswers] = useState(["", "", ""]);
  const [hours, setHours] = useState(6);
  const [selectedJob, setSelectedJob] = useLocalStorageState("careerpilot-demo-selected-job", jobs[0]?.title || "");
  const [projectsText, setProjectsText] = useState((profile.projects || []).join("\n"));
  const job = jobs.find((item) => item.title === selectedJob) || jobs[0];
  const panel = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900";
  const muted = "text-xs leading-5 text-slate-500 dark:text-slate-400";
  const field = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-800 outline-none focus:border-indigo-400 dark:border-slate-700 dark:bg-slate-950 dark:text-white";

  function addSkill() {
    const name = newSkill.trim();
    if (!name || skills.some((item) => item.name.toLowerCase() === name.toLowerCase())) return;
    setSkills((current) => [...current, { name, level: 40 }]); setNewSkill("");
  }
  function addCertificate() {
    if (!newCertificate.name.trim()) return;
    setCertificates((current) => [...current, { ...newCertificate, id: crypto.randomUUID() }]);
    setNewCertificate({ name: "", issuer: "", skill: "", date: "" });
  }

  if (active === "My Profile") return <div className="space-y-5">
    <section className={panel}>
      <div className="flex items-center gap-3"><span className="rounded-xl bg-indigo-50 p-3 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"><UserRound/></span><div><h3 className="font-bold text-slate-900 dark:text-white">Career profile</h3><p className={muted}>Keep your information current. Changes are saved in this browser.</p></div></div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Full name<input className={field} value={profile.name} onChange={e=>setProfile(p=>({...p,name:e.target.value}))}/></label>
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Education<input className={field} value={profile.education} onChange={e=>setProfile(p=>({...p,education:e.target.value}))}/></label>
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Target job role<select className={field} value={profile.targetRole} onChange={e=>setProfile(p=>({...p,targetRole:e.target.value}))}>{jobs.map(j=><option key={j.title}>{j.title}</option>)}</select></label>
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">Weekly study hours<input className={field} type="number" min="1" max="30" value={profile.weeklyStudyHours} onChange={e=>setProfile(p=>({...p,weeklyStudyHours:Math.min(30,Math.max(1,Number(e.target.value)||1))}))}/></label>
      </div>
      <label className="mt-4 block text-xs font-semibold text-slate-600 dark:text-slate-300">Projects and practical evidence (one per line)<textarea className={field} rows={3} value={(profile.projects || []).join("\\n")} onChange={e=>setProfile(p=>({...p,projects:e.target.value.split("\\n").map(x=>x.trim()).filter(Boolean)}))} placeholder="e.g. Built a task management app using React and local storage"/></label>
      <button onClick={()=>setProfile(p=>({...p,projects:projectsText.split("\n").map(x=>x.trim()).filter(Boolean)}))} className="mt-4 rounded-xl bg-indigo-600 px-4 py-3 text-xs font-bold text-white hover:bg-indigo-700">Save profile details</button>
    </section>
    <section className={panel}>
      <div className="flex items-center justify-between gap-3"><div><h3 className="font-bold text-slate-900 dark:text-white">Technical skills</h3><p className={muted}>Add skills and set your self-assessed proficiency.</p></div><span className="rounded-full bg-indigo-50 px-3 py-1 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">{skills.length} skills</span></div>
      <div className="mt-5 flex gap-2"><input className={field+" mt-0 flex-1"} value={newSkill} onChange={e=>setNewSkill(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addSkill()} placeholder="Add a skill, e.g. TypeScript"/><button onClick={addSkill} className="rounded-xl bg-indigo-600 px-4 text-white"><Plus size={18}/></button></div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">{skills.map(skill=><div key={skill.name} className="rounded-xl border border-slate-100 p-4 dark:border-slate-800"><div className="flex justify-between gap-3"><b className="text-sm text-slate-800 dark:text-slate-100">{skill.name}</b><span className="text-xs text-slate-500">{skill.level}%</span></div><input aria-label={skill.name+" proficiency"} type="range" min="1" max="100" value={skill.level} onChange={e=>setSkills(current=>current.map(item=>item.name===skill.name?{...item,level:Number(e.target.value)}:item))} className="mt-3 w-full accent-indigo-600"/><button onClick={()=>setSkills(current=>current.filter(item=>item.name!==skill.name))} className="mt-2 text-[10px] font-semibold text-rose-600">Remove skill</button></div>)}</div>
    </section>
    <section className={panel}>
      <div className="flex items-center gap-3"><Award className="text-indigo-600"/><div><h3 className="font-bold text-slate-900 dark:text-white">Certificates and courses</h3><p className={muted}>Record completed certificates and the skills they support.</p></div></div>
      <div className="mt-5 grid gap-3 md:grid-cols-2"><input className={field+" mt-0"} placeholder="Certificate / course name" value={newCertificate.name} onChange={e=>setNewCertificate(p=>({...p,name:e.target.value}))}/><input className={field+" mt-0"} placeholder="Issuing platform (e.g. Coursera)" value={newCertificate.issuer} onChange={e=>setNewCertificate(p=>({...p,issuer:e.target.value}))}/><input className={field+" mt-0"} placeholder="Related skill" value={newCertificate.skill} onChange={e=>setNewCertificate(p=>({...p,skill:e.target.value}))}/><input className={field+" mt-0"} type="month" value={newCertificate.date} onChange={e=>setNewCertificate(p=>({...p,date:e.target.value}))}/></div>
      <button onClick={addCertificate} disabled={!newCertificate.name.trim()} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-xs font-bold text-white disabled:opacity-40"><Plus size={15}/>Add certificate</button>
      <div className="mt-4 space-y-2">{certificates.map(cert=><div key={cert.id||cert.name} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-800"><Award size={17} className="text-amber-500"/><div className="min-w-0 flex-1"><b className="block text-xs text-slate-800 dark:text-slate-100">{cert.name}</b><span className="text-[10px] text-slate-500">{[cert.issuer,cert.skill,cert.date].filter(Boolean).join(" · ")}</span></div><button aria-label="Remove certificate" onClick={()=>setCertificates(current=>current.filter(item=>item.id!==cert.id))} className="text-slate-400 hover:text-rose-600"><Trash2 size={15}/></button></div>)}{!certificates.length&&<p className={muted+" rounded-xl bg-slate-50 p-4 dark:bg-slate-800"}>No certificates added yet.</p>}</div>
    </section>
    <AiAssistantPanel task="profile-analysis" title="AI career profile analysis" description="Compare your updated skills, certificates and project evidence against the curated job-role profiles. Get prioritized gaps and course discovery links." buttonLabel="Analyze my updated profile" payload={{profile,skills,certificates,jobRoles:jobs}} onComplete={setAnalysis}/>
  </div>;

  if (active === "Job Matches" || active === "Job Readiness") {
    const filtered = jobs.filter(j=>!search||[j.title,j.company,...j.skills].join(" ").toLowerCase().includes(search.toLowerCase()));
    return <section className={panel}><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-bold text-slate-900 dark:text-white">{active==="Job Matches"?"Explore matching job profiles":"Job readiness comparison"}</h3><p className={muted}>Compare your current skills with curated example role requirements.</p></div><span className="rounded-full bg-amber-50 px-3 py-1 text-[10px] font-bold text-amber-800">CURATED DEMO ROLES</span></div><div className="mt-5 grid gap-3 md:grid-cols-2">{filtered.map(role=>{const matches=role.skills.filter(required=>skills.some(s=>s.name.toLowerCase().includes(required.toLowerCase())||required.toLowerCase().includes(s.name.toLowerCase())));const score=role.skills.length?Math.round(matches.length/role.skills.length*100):0;return <article key={role.title} className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"><div className="flex justify-between gap-2"><div><h4 className="font-bold text-slate-900 dark:text-white">{role.title}</h4><p className={muted}>{role.company}</p></div><b className="text-2xl text-indigo-600">{score}%</b></div><p className="mt-3 text-[10px] text-slate-500">Required skill-name coverage · not a hiring prediction</p><div className="mt-3 flex flex-wrap gap-1">{role.skills.map(s=><span key={s} className={"rounded-md px-2 py-1 text-[10px] "+(matches.includes(s)?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-800")}>{s}</span>)}</div></article>})}</div><AiAssistantPanel task="profile-analysis" title="AI comparison across job profiles" description="Ask Groq to compare your full profile and certificates against all available sample roles, then prioritize your next steps." payload={{profile,skills,certificates,jobRoles:jobs}} onComplete={setAnalysis}/></section>;
  }

  if (active === "Skill Gap Analysis") return <section className={panel}><h3 className="font-bold text-slate-900 dark:text-white">AI-powered skill gap analysis</h3><p className={muted}>Analyze your complete profile to identify missing evidence and the most useful next skills.</p><AiAssistantPanel task="profile-analysis" title="Analyze my skills against job roles" description="Uses your skills, certificates and projects to identify role-specific gaps and recommend learning resources." payload={{profile,skills,certificates,jobRoles:jobs}}/></section>;

  if (active === "Learning Roadmap") return <section className={panel}><div className="flex items-center justify-between"><div><h3 className="font-bold text-slate-900 dark:text-white">Your learning roadmap</h3><p className={muted}>Track practical tasks and ask AI to create a personalized plan.</p></div><span className="text-xs font-bold text-indigo-600">{tasks.filter(t=>t.done).length}/{tasks.length} complete</span></div><div className="mt-5 space-y-2">{tasks.map((task,i)=><label key={task.title} className="flex items-center gap-3 rounded-xl border border-slate-100 p-4 dark:border-slate-800"><input type="checkbox" checked={task.done} onChange={()=>setTasks(current=>current.map((t,index)=>index===i?{...t,done:!t.done}:t))} className="h-4 w-4 accent-indigo-600"/><span className="flex-1"><b className={"text-xs "+(task.done?"text-slate-400 line-through":"text-slate-800 dark:text-slate-100")}>{task.title}</b><small className="mt-1 block text-[10px] text-slate-500">{task.skill} · {task.priority} priority</small></span></label>)}</div><div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-indigo-600" style={{width:(tasks.filter(t=>t.done).length/tasks.length*100)+"%"}}/></div><AiAssistantPanel task="learning-roadmap" title="Generate a four-week AI roadmap" description="Create weekly learning goals, practical deliverables and self-checks based on your current skills and target role." payload={{targetRole:profile.targetRole,skills,missingSkills:[],hoursPerWeek:profile.weeklyStudyHours}}/></section>;

  if (active === "Mock Interview") return <section className={panel}><h3 className="font-bold text-slate-900 dark:text-white">Technical mock interview</h3><p className={muted}>Answer these prompts and receive AI coaching feedback.</p>{["Explain the difference between let, const and var in JavaScript.","How does React manage component state?","How would you handle loading and error states when calling an API?"].map((q,i)=><label key={q} className="mt-5 block text-xs font-semibold text-slate-700 dark:text-slate-200">Question {i+1}: {q}<textarea className={field} rows={3} value={answers[i]} onChange={e=>setAnswers(current=>current.map((a,index)=>index===i?e.target.value:a))} placeholder="Write your answer..."/></label>)}<AiAssistantPanel task="interview-evaluation" title="Evaluate my interview answers" description="Get feedback on correctness, clarity, completeness and examples. Scores are coaching indicators, not hiring predictions." payload={{targetRole:profile.targetRole,answers:["Explain the difference between let, const and var in JavaScript.","How does React manage component state?","How would you handle loading and error states when calling an API?"].map((question,i)=>({question,answer:answers[i]})).filter(a=>a.answer.trim())}}/></section>;

  if (active === "Resume Analyzer") return <section className={panel}><div className="flex items-center gap-3"><FileText className="text-indigo-600"/><div><h3 className="font-bold text-slate-900 dark:text-white">AI resume review</h3><p className={muted}>Paste anonymized resume text for role-specific feedback.</p></div></div><textarea className={field+" mt-5"} rows={10} value={resumeText} onChange={e=>setResumeText(e.target.value)} placeholder="Paste resume text here. Remove phone number, address and other personal contact details first."/><AiAssistantPanel task="resume-review" title="Review my resume with Groq" description="Get evidence-focused feedback, gaps and prioritized improvements. Resume text is sent to Groq only when you request the review." payload={{targetRole:profile.targetRole,skills,resumeText}}/></section>;

  return <section className={panel}><div className="flex items-center gap-3"><BookOpen className="text-indigo-600"/><h3 className="font-bold text-slate-900 dark:text-white">CareerPilot workspace</h3></div><p className={muted}>Choose a workspace module from the navigation.</p></section>;
}
