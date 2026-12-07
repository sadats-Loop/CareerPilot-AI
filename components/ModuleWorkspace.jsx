"use client";

import { useMemo, useState } from "react";
import { useLocalStorageState } from "../lib/use-local-storage";
import AiAssistantPanel from "./AiAssistantPanel";
import { BriefcaseBusiness, CheckCircle2, Circle, ClipboardCheck, FileText, Lightbulb, MessageSquareText, Plus, Search, Sparkles, Target } from "lucide-react";

const initialTasks = [
  { title: "Revise JavaScript fundamentals", skill: "JavaScript", priority: "High", done: true },
  { title: "Build a reusable React project", skill: "React", priority: "High", done: false },
  { title: "Learn TypeScript essentials", skill: "TypeScript", priority: "Medium", done: false },
  { title: "Practice Git branching and collaboration", skill: "Git", priority: "Medium", done: false },
];

function getSkillLevel(skills, requiredSkill) {
  const target = requiredSkill.trim().toLowerCase();
  const candidates = skills.filter((item) => {
    const name = item.name.trim().toLowerCase();
    const parts = name.split(/[&,+/]/).map((part) => part.trim()).filter(Boolean);
    return name === target || parts.includes(target);
  });
  return candidates.length ? Math.max(...candidates.map((item) => Number(item.level) || 0)) : 0;
}

function profileHasSkill(skills, requiredSkill) {
  return getSkillLevel(skills, requiredSkill) > 0;
}

function calculateCoverage(skills, requiredSkills) {
  if (!requiredSkills.length) return null;
  const total = requiredSkills.reduce((sum, skill) => sum + getSkillLevel(skills, skill), 0);
  return Math.round(total / requiredSkills.length);
}

const interviewQuestions = [
  "How does the virtual DOM help React update the user interface?",
  "What is the difference between let, const and var in JavaScript?",
  "How would you handle loading and error states when fetching data?",
];

export default function ModuleWorkspace({ active, jobs, skills, setSkills, search = "", onNavigate }) {
  const [newSkill, setNewSkill] = useState("");
  const [profile, setProfile] = useLocalStorageState("careerpilot-demo-profile", { name: "Student Demo", university: "Daffodil International University", department: "Software Engineering", goal: "Frontend Developer" });
  const [selectedJob, setSelectedJob] = useLocalStorageState("careerpilot-demo-selected-job", jobs[0]?.title || "");
  const [tasks, setTasks] = useLocalStorageState("careerpilot-demo-roadmap", initialTasks);
  const [questionIndex, setQuestionIndex] = useLocalStorageState("careerpilot-demo-interview-index", 0);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useLocalStorageState("careerpilot-demo-interview-answers", []);
  const [resumeText, setResumeText] = useState("");
  const [resumeResult, setResumeResult] = useLocalStorageState("careerpilot-demo-resume-check", null);

  const job = jobs.find((item) => item.title === selectedJob) || jobs[0];
  const readiness = useMemo(() => {
    if (!job) return null;
    const required = job.skills || [];
    const matched = required.filter((skill) => profileHasSkill(skills, skill));
    const missing = required.filter((skill) => getSkillLevel(skills, skill) === 0);
    const developing = required.filter((skill) => { const level = getSkillLevel(skills, skill); return level > 0 && level < 60; });
    return { score: calculateCoverage(skills, required), matched, missing, developing };
  }, [job, skills]);

  const addSkill = () => {
    const name = newSkill.trim();
    if (!name || skills.some((item) => item.name.toLowerCase() === name.toLowerCase())) return;
    setSkills((current) => [...current, { name, level: 50 }]);
    setNewSkill("");
  };

  const evaluateResume = () => {
    const text = resumeText.trim();
    if (!text) return;
    const checks = [
      ["Contact information", /@|email|phone|linkedin/i.test(text)],
      ["Professional summary", /summary|objective|profile/i.test(text)],
      ["Skills section", /skills|technologies|technical/i.test(text)],
      ["Project or experience evidence", /project|experience|intern|developed|built/i.test(text)],
      ["Education section", /education|university|degree|bachelor/i.test(text)],
    ];
    setResumeResult({ checks, count: checks.filter((item) => item[1]).length });
  };

  const submitAnswer = () => {
    if (!answer.trim()) return;
    setAnswers((current) => [...current, answer.trim()]);
    setAnswer("");
    setQuestionIndex((current) => Math.min(current + 1, interviewQuestions.length));
  };

  const panel = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6";
  const muted = "text-xs leading-5 text-slate-500";

  if (active === "My Profile") return <div className="grid gap-5 xl:grid-cols-[1.1fr_.9fr]">
    <section className={panel}>
      <h3 className="font-bold text-slate-900">Student information</h3>
      <p className={muted + " mt-1"}>Edit the profile used by the demo career tools.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {[[ "Full name", "name" ], [ "University", "university" ], [ "Department", "department" ], [ "Career goal", "goal" ]].map(([label, key]) => <label key={key} className="block text-xs font-semibold text-slate-600">{label}<input value={profile[key]} onChange={(event) => setProfile((current) => ({ ...current, [key]: event.target.value }))} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm font-normal outline-none focus:border-indigo-400" /></label>)}
      </div>
      <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">Saved on this browser using local storage. This is not a cloud account and will not sync to another device.</p>
    </section>
    <section className={panel}>
      <h3 className="font-bold text-slate-900">Technical skills</h3>
      <p className={muted + " mt-1"}>Add skills and adjust your self-assessed proficiency.</p>
      <div className="mt-4 flex gap-2"><input value={newSkill} onChange={(event) => setNewSkill(event.target.value)} onKeyDown={(event) => event.key === "Enter" && addSkill()} placeholder="e.g. TypeScript" className="min-w-0 flex-1 rounded-xl border px-3 py-2 text-sm outline-none focus:border-indigo-400" /><button onClick={addSkill} className="rounded-xl bg-indigo-600 px-4 text-white"><Plus size={17}/></button></div>
      <div className="mt-5 space-y-4">{skills.map((skill) => <div key={skill.name}><div className="mb-2 flex justify-between text-xs"><b>{skill.name}</b><span>{skill.level}%</span></div><input aria-label={skill.name + " proficiency"} type="range" min="1" max="100" value={skill.level} onChange={(event) => setSkills((current) => current.map((item) => item.name === skill.name ? { ...item, level: Number(event.target.value) } : item))} className="w-full accent-indigo-600" /></div>)}</div>
    </section>
  </div>;

  if (active === "Job Matches") {
    const query = search.trim().toLowerCase();
    const matches = jobs.map((item) => {
      const required = item.skills || [];
      const matched = required.filter((skill) => profileHasSkill(skills, skill));
      const missing = required.filter((skill) => !profileHasSkill(skills, skill));
      return { ...item, score: calculateCoverage(skills, required), matched, missing };
    }).filter((item) => !query || [item.title, item.company, ...item.skills].join(" ").toLowerCase().includes(query))
      .sort((a, b) => (b.score ?? -1) - (a.score ?? -1));

    return <section className={panel}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><div className="flex items-center gap-2"><BriefcaseBusiness className="text-indigo-600"/><h3 className="font-bold text-slate-900">Jobs matched to your skills</h3></div>
          <p className={muted + " mt-1"}>Explore curated sample roles ranked by required-skill coverage in your saved profile.</p></div>
        <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-[10px] font-bold text-indigo-700">SAMPLE ROLE DATA</span>
      </div>
      <div className="mt-5 flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-3">
        <Search size={16} className="text-slate-400"/>
        <span className="text-xs text-slate-500">{query ? "Filtering using the search field above" : "Use the search field in the top bar to filter by role, company or skill."}</span>
      </div>
      {matches.length ? <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {matches.map((item) => <article key={item.title} className="rounded-xl border border-slate-200 p-5">
          <div className="flex items-start justify-between gap-3"><div><h4 className="font-bold text-slate-900">{item.title}</h4><p className="mt-1 text-xs text-slate-500">{item.company}</p></div>
            <div className="shrink-0 text-right"><b className="text-2xl text-indigo-700">{item.score ?? "—"}{item.score !== null ? "%" : ""}</b><p className="text-[9px] uppercase tracking-wide text-slate-400">Skill coverage</p></div></div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-indigo-600" style={{width: (item.score ?? 0) + "%"}}/></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div><p className="text-[10px] font-bold uppercase tracking-wide text-emerald-700">Matched skills · {item.matched.length}</p><div className="mt-2 flex flex-wrap gap-1">{item.matched.length ? item.matched.map((skill) => <span key={skill} className="rounded-md bg-emerald-50 px-2 py-1 text-[10px] text-emerald-800">{skill}</span>) : <span className="text-[10px] text-slate-400">No listed matches</span>}</div></div>
            <div><p className="text-[10px] font-bold uppercase tracking-wide text-amber-700">Skills to develop · {item.missing.length}</p><div className="mt-2 flex flex-wrap gap-1">{item.missing.length ? item.missing.map((skill) => <span key={skill} className="rounded-md bg-amber-50 px-2 py-1 text-[10px] text-amber-800">{skill}</span>) : <span className="text-[10px] text-slate-400">All listed skills covered</span>}</div></div>
          </div>
          <button onClick={() => { setSelectedJob(item.title); onNavigate?.("Job Readiness"); }} className="mt-5 w-full rounded-xl bg-indigo-600 px-4 py-3 text-xs font-bold text-white hover:bg-indigo-700">Check readiness for this role</button>
        </article>)}
      </div> : <div className="mt-6 rounded-xl bg-slate-50 p-8 text-center"><p className="text-sm font-semibold text-slate-700">No matching sample roles found</p><p className="mt-1 text-xs text-slate-500">Try a different role, company or skill keyword.</p></div>}
      <p className="mt-5 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">Match percentage is calculated from the proportion of listed required skills found in your profile. It does not measure proficiency, experience, portfolio quality or actual hiring likelihood. These are curated demo roles, not live vacancies.</p>
    </section>;
  }

  if (active === "Job Readiness") return <div className="grid gap-5 xl:grid-cols-[.9fr_1.1fr]">
    <section className={panel}><div className="flex items-center gap-2"><ClipboardCheck className="text-indigo-600"/><h3 className="font-bold">Select a target role</h3></div><p className={muted + " mt-1"}>Compare your current skills with one curated sample role.</p><select value={selectedJob} onChange={(event) => setSelectedJob(event.target.value)} className="mt-5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm">{jobs.map((item) => <option key={item.title} value={item.title}>{item.title} · {item.company}</option>)}</select>
      {job && <div className="mt-5 rounded-xl bg-slate-50 p-4"><b className="text-sm">{job.title}</b><p className={muted + " mt-1"}>{job.company}</p><p className="mt-4 text-xs font-semibold text-slate-600">Required skills</p><div className="mt-2 flex flex-wrap gap-2">{job.skills.map((skill) => <span key={skill} className="rounded-lg bg-white px-2 py-1 text-xs text-slate-600">{skill}</span>)}</div></div>}
    </section>
    <section className={panel}><p className="text-sm font-bold text-slate-900">Skills coverage result</p>{readiness?.score !== null && readiness ? <><div className="mt-5 flex items-center gap-5"><div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full border-[10px] border-indigo-100 text-3xl font-bold text-indigo-700">{readiness.score}%</div><div><b className="text-sm text-slate-900">{readiness.score >= 80 ? "Strong skills coverage" : readiness.score >= 50 ? "Some skills to develop" : "More preparation needed"}</b><p className={muted + " mt-1"}>Based on the average self-assessed proficiency of the role’s required skills.</p></div></div><div className="mt-6 grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-emerald-50 p-4"><b className="text-xs text-emerald-800">Matched ({readiness.matched.length})</b>{readiness.matched.length ? readiness.matched.map((s) => <p key={s} className="mt-2 text-xs text-emerald-700">✓ {s}</p>) : <p className="mt-2 text-xs text-emerald-700">No matches yet</p>}</div><div className="rounded-xl bg-amber-50 p-4"><b className="text-xs text-amber-800">Skills to add ({readiness.missing.length})</b>{readiness.missing.length ? readiness.missing.map((s) => <p key={s} className="mt-2 text-xs text-amber-700">+ {s}</p>) : <p className="mt-2 text-xs text-amber-700">All required skill names covered</p>}</div></div></> : <p className={muted}>Choose a role to see the skills coverage.</p>}<p className="mt-5 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">This is a transparent demo calculation, not a validated hiring prediction. It uses self-assessed proficiency levels and does not verify practical ability, portfolio quality or experience.</p></section>
  </div>;

  if (active === "Skill Gap Analysis") return <section className={panel}><div className="flex items-center gap-2"><Target className="text-indigo-600"/><h3 className="font-bold">Your skill gap snapshot</h3></div><p className={muted + " mt-1"}>Choose a role in Job Readiness to explore missing skills and skills with lower self-assessed proficiency:</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{(readiness?.missing || []).map((skill) => <div key={skill} className="rounded-xl border border-amber-100 bg-amber-50 p-4"><b className="text-sm text-amber-900">{skill}</b><p className="mt-1 text-xs text-amber-800">Not listed in your current profile. This is an evidence gap, not proof that you lack the skill.</p></div>)}{(readiness?.developing || []).map((skill) => <div key={skill} className="rounded-xl border border-orange-100 bg-orange-50 p-4"><b className="text-sm text-orange-900">{skill} · {getSkillLevel(skills, skill)}%</b><p className="mt-1 text-xs text-orange-800">You have started learning this skill. Build a small project to strengthen your practical evidence.</p></div>)}{(readiness?.matched || []).filter((skill) => getSkillLevel(skills, skill) >= 60).map((skill) => <div key={skill} className="rounded-xl border border-emerald-100 bg-emerald-50 p-4"><b className="text-sm text-emerald-900">{skill} · {getSkillLevel(skills, skill)}%</b><p className="mt-1 text-xs text-emerald-800">A stronger self-assessed area. Add project evidence to demonstrate practical use.</p></div>)}</div><div className="mt-5 flex gap-3 rounded-xl bg-indigo-50 p-4 text-xs leading-5 text-indigo-800"><Lightbulb size={18} className="shrink-0"/>Prioritize one missing skill at a time, then add a small project that demonstrates it.</div><AiAssistantPanel task="skill-gap" title="AI skill-gap coach" description="Gemini explains which gaps matter most for this role and suggests practical evidence-building projects." payload={{targetRole: job?.title || profile.goal, skills, missingSkills: [...(readiness?.missing || []), ...(readiness?.developing || [])]}}/></section>;

  if (active === "Learning Roadmap") return <section className={panel}><h3 className="font-bold text-slate-900">Personal learning checklist</h3><p className={muted + " mt-1"}>Track a practical sequence of learning tasks. Toggle tasks as you complete them.</p><div className="mt-5 space-y-3">{tasks.map((task, index) => <button key={task.title} onClick={() => setTasks((current) => current.map((item, i) => i === index ? { ...item, done: !item.done } : item))} className="flex w-full items-center gap-3 rounded-xl border border-slate-100 p-4 text-left hover:border-indigo-200"><span className={task.done ? "text-emerald-600" : "text-slate-300"}>{task.done ? <CheckCircle2/> : <Circle/>}</span><span className="min-w-0 flex-1"><b className={task.done ? "text-xs text-slate-400 line-through" : "text-xs text-slate-800"}>{task.title}</b><small className="mt-1 block text-[10px] text-slate-400">{task.skill} · {task.priority} priority</small></span><span className="text-[10px] font-semibold text-slate-400">{task.done ? "Completed" : "Mark done"}</span></button>)}</div><div className="mt-5 rounded-xl bg-indigo-50 p-4"><div className="flex justify-between text-xs font-semibold text-indigo-800"><span>Roadmap progress</span><span>{tasks.filter((task) => task.done).length}/{tasks.length}</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-indigo-100"><div className="h-full rounded-full bg-indigo-600" style={{ width: (tasks.filter((task) => task.done).length / tasks.length * 100) + "%" }}/></div></div><p className="mt-4 text-[10px] text-slate-400">Roadmap progress is saved locally in this browser. It is not synced to a cloud account.</p><AiAssistantPanel task="learning-roadmap" title="Generate a personalized four-week roadmap" description="Gemini creates a practical weekly plan from your target role, current skills and missing skills." payload={{targetRole: profile.goal, skills, missingSkills: readiness?.missing || [], hoursPerWeek: 6}}/></section>;

  if (active === "Mock Interview") return <section className={panel}><div className="flex items-center gap-2"><MessageSquareText className="text-indigo-600"/><h3 className="font-bold">Frontend developer practice</h3></div><p className={muted + " mt-1"}>Answer the sample questions in your own words. Submit your completed answers for live Gemini feedback.</p>{questionIndex < interviewQuestions.length ? <div className="mt-6"><p className="text-xs font-semibold text-indigo-600">QUESTION {questionIndex + 1} OF {interviewQuestions.length}</p><h4 className="mt-2 text-lg font-bold text-slate-900">{interviewQuestions[questionIndex]}</h4><textarea value={answer} onChange={(event) => setAnswer(event.target.value)} rows={5} placeholder="Write your answer here..." className="mt-5 w-full rounded-xl border border-slate-200 p-4 text-sm outline-none focus:border-indigo-400"/><button onClick={submitAnswer} disabled={!answer.trim()} className="mt-3 rounded-xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white disabled:opacity-40">Save answer and continue</button></div> : <div className="mt-6 rounded-xl bg-emerald-50 p-5"><b className="text-emerald-900">Practice session completed</b><p className="mt-1 text-xs text-emerald-800">You answered {answers.length} questions. Review your answers and consider adding concrete examples from your projects.</p><button onClick={() => { setQuestionIndex(0); setAnswers([]); }} className="mt-4 rounded-lg bg-white px-4 py-2 text-xs font-bold text-emerald-800">Restart practice</button></div>}{answers.length > 0 && <div className="mt-5 space-y-2">{answers.map((item, index) => <div key={index} className="rounded-lg bg-slate-50 p-3"><b className="text-xs">Your answer {index + 1}</b><p className="mt-1 whitespace-pre-wrap text-xs text-slate-600">{item}</p></div>)}</div>}{answers.length > 0 && <AiAssistantPanel task="interview-evaluation" title="AI mock interview evaluator" description="Get feedback on correctness, clarity, completeness and practical examples for each answer you submitted." payload={{targetRole: profile.goal, answers: answers.map((text, index) => ({question: interviewQuestions[index], answer: text}))}} buttonLabel="Evaluate my answers with Gemini"/>}</section>;

  if (active === "Resume Analyzer") return <section className={panel}><div className="flex items-center gap-2"><FileText className="text-indigo-600"/><h3 className="font-bold">Resume content checklist</h3></div><p className={muted + " mt-1"}>Paste anonymized resume text for a local section check or optional Gemini review. The text is not stored in local storage; Gemini receives it only when you request an AI review.</p><textarea value={resumeText} onChange={(event) => { setResumeText(event.target.value); setResumeResult(null); }} rows={9} placeholder="Paste anonymized resume text here..." className="mt-5 w-full rounded-xl border border-slate-200 p-4 text-sm outline-none focus:border-indigo-400"/><button onClick={evaluateResume} disabled={!resumeText.trim()} className="mt-3 rounded-xl bg-indigo-600 px-5 py-3 text-xs font-bold text-white disabled:opacity-40"><Sparkles size={14} className="mr-2 inline"/>Check resume sections</button>{resumeResult && <div className="mt-5 rounded-xl bg-slate-50 p-5"><b className="text-sm text-slate-900">Section coverage: {resumeResult.count}/5</b><div className="mt-3 grid gap-2 sm:grid-cols-2">{resumeResult.checks.map(([label, passed]) => <p key={label} className={"text-xs " + (passed ? "text-emerald-700" : "text-amber-700")}>{passed ? "✓" : "○"} {label}</p>)}</div><p className="mt-4 text-xs leading-5 text-slate-500">This is a simple keyword checklist, not an AI review or an assessment of resume quality. Review accuracy, clarity and evidence manually.</p></div>}<AiAssistantPanel task="resume-review" title="Gemini AI resume review" description="Get role-specific feedback on evidence, structure, clarity and prioritized improvements. Resume text is sent to Gemini only when you click this button and is not saved by this app." payload={{targetRole: profile.goal, skills, resumeText}} buttonLabel="Review resume with Gemini"/></section>;

  return <section className={panel}><p className={muted}>Select a module from the sidebar.</p></section>;
}
