"use client";

import { useState } from "react";
import { Sparkles, LoaderCircle, AlertCircle, CheckCircle2, ExternalLink, GraduationCap, Target } from "lucide-react";

export default function AiAssistantPanel({ task, payload, title, description, buttonLabel = "Analyze with Groq", onComplete }) {
  const [result, setResult] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [model, setModel] = useState("");

  async function runAnalysis() {
    setLoading(true); setError(""); setResult(""); setAnalysis(null);
    try {
      const response = await fetch("/api/ai", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task, payload }), signal: AbortSignal.timeout(50000)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "AI request failed.");
      setResult(data.result || "");
      setAnalysis(data.analysis || null);
      setModel(data.model || "Groq");
      onComplete?.(data.analysis || data.result);
    } catch (err) {
      setError(err.name === "TimeoutError" || err.name === "AbortError"
        ? "This AI request took too long. Please try again."
        : err.message || "Could not complete the AI request.");
    } finally { setLoading(false); }
  }

  return <section className="mt-5 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
    <div className="flex items-start gap-3">
      <span className="rounded-xl bg-indigo-50 p-2.5 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"><Sparkles size={19}/></span>
      <div className="min-w-0 flex-1"><h4 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h4><p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">{description}</p></div>
      <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">Groq AI</span>
    </div>
    <button onClick={runAnalysis} disabled={loading} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-xs font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
      {loading ? <LoaderCircle size={15} className="animate-spin"/> : <Sparkles size={15}/>}
      {loading ? "Analyzing your profile..." : buttonLabel}
    </button>
    {error && <div role="alert" className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs leading-5 text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300"><AlertCircle size={16} className="mt-0.5 shrink-0"/>{error}</div>}
    {analysis && <div className="mt-5 space-y-5">
      <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/50"><div className="mb-2 flex items-center gap-2 text-xs font-bold text-indigo-800 dark:text-indigo-200"><Sparkles size={14}/> Profile assessment</div><p className="text-sm leading-6 text-slate-700 dark:text-slate-200">{analysis.summary}</p></div>
      {!!analysis.matchedRoles?.length && <div><h5 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white"><Target size={16}/> Best-fit role profiles</h5><div className="grid gap-3 md:grid-cols-2">{analysis.matchedRoles.map((role,i)=><article key={i} className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"><b className="text-sm text-slate-900 dark:text-white">{role.role}</b><p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">{role.matchReason}</p><div className="mt-3 flex flex-wrap gap-1">{(role.strengths||[]).map((s,j)=><span key={j} className="rounded-md bg-emerald-50 px-2 py-1 text-[10px] text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">{s}</span>)}</div></article>)}</div></div>}
      {!!analysis.priorityGaps?.length && <div><div className="mb-2 flex items-center justify-between gap-2"><h5 className="text-sm font-bold text-slate-900 dark:text-white">Priority skills to develop</h5><span className="text-[9px] text-slate-400">{analysis.priorityGaps.length} identified</span></div><div className="grid gap-2 sm:grid-cols-2">{analysis.priorityGaps.map((gap,i)=><article key={i} className="flex min-w-0 items-center gap-2.5 rounded-xl border border-amber-100 bg-amber-50/50 px-3 py-2.5 dark:border-amber-900/50 dark:bg-amber-950/20"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-amber-700 dark:bg-slate-900 dark:text-amber-300"><Target size={13}/></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-1.5"><b className="text-[11px] text-slate-800 dark:text-slate-100">{gap.skill}</b><span className="rounded-full bg-white px-1.5 py-0.5 text-[8px] font-bold text-amber-800 dark:bg-slate-900 dark:text-amber-300">{gap.priority}</span></div><p className="mt-0.5 truncate text-[9px] text-slate-500 dark:text-slate-400">{gap.nextStep || gap.reason}</p></div></article>)}</div></div>}
      {!!analysis.courseRecommendations?.length && <section className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-950/60 sm:p-5"><div className="mb-4 flex flex-wrap items-end justify-between gap-3"><div><div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white"><GraduationCap size={18} className="text-indigo-600"/> Recommended learning</div><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Course discovery selected around your priority skill gaps.</p></div><span className="rounded-full bg-indigo-100 px-3 py-1 text-[10px] font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">{analysis.courseRecommendations.length} suggestions</span></div><div className="grid gap-4 lg:grid-cols-2">{analysis.courseRecommendations.map((course,i)=><article key={i} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-indigo-800 dark:hover:shadow-none"><div className={"relative flex min-h-[142px] items-end justify-between overflow-hidden p-4 text-white " + (course.platform === "Coursera" ? "bg-gradient-to-br from-[#075b86] via-[#147da4] to-[#6bb6c8]" : "bg-gradient-to-br from-[#381a61] via-[#702b9a] to-[#d15b86]")}><div className="absolute -right-5 -top-10 h-40 w-40 rounded-full border-[18px] border-white/10"/><div className="absolute right-12 top-5 h-16 w-16 rounded-full bg-white/10 blur-xl"/><div className="relative"><span className="rounded-full border border-white/25 bg-white/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider">{course.platform} learning</span><p className="mt-5 text-[10px] font-medium text-white/80">PERSONALIZED COURSE DISCOVERY</p><p className="mt-1 max-w-[230px] text-lg font-bold leading-tight">{course.skill}</p></div><span className="relative rounded-2xl border border-white/20 bg-white/15 p-3 backdrop-blur"><GraduationCap size={25}/></span></div><div className="p-5"><div className="mb-3 flex flex-wrap gap-2"><span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">{course.skill}</span><span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">Suggested topic</span></div><h6 className="text-base font-bold leading-snug text-slate-900 dark:text-white">{course.courseTitle}</h6><p className="mt-2 min-h-10 text-xs leading-5 text-slate-500 dark:text-slate-400">{course.why}</p><div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800"><span className="text-[10px] text-slate-400">Opens official platform search</span><a href={course.searchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-3.5 py-2.5 text-[11px] font-bold text-white transition hover:bg-indigo-700">Explore courses <ExternalLink size={13}/></a></div></div></article>)}</div><p className="mt-4 text-[10px] leading-5 text-slate-400">These are search suggestions, not verified individual course listings. Review the syllabus, instructor, language, availability and price on the provider's site.</p></section>}
      {!!analysis.profileImprovements?.length && <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700"><h5 className="text-sm font-bold text-slate-900 dark:text-white">Improve your profile evidence</h5><ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-5 text-slate-600 dark:text-slate-300">{analysis.profileImprovements.map((item,i)=><li key={i}>{item}</li>)}</ul></div>}
      <p className="text-[10px] text-slate-400">Generated by {model}. AI guidance may be inaccurate. Course links are official platform search pages, not endorsements or verification of a specific course.</p>
    </div>}
    {result && !analysis && <div className="mt-4 rounded-xl border border-indigo-100 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800"><div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300"><CheckCircle2 size={13}/> Generated by {model}</div><div className="whitespace-pre-wrap break-words text-xs leading-6 text-slate-700 dark:text-slate-200">{result}</div></div>}
  </section>;
}
