/**
 * Explainable application-side scoring for CareerPilot AI.
 * These scores are guidance indicators for the demo, not validated employment predictions.
 */
const normalize = (value) => String(value ?? "").trim().toLowerCase();

export function calculateJobMatch(studentSkills = [], job = {}) {
  const owned = new Set(studentSkills.map((item) => normalize(typeof item === "string" ? item : item.skill_name)));
  const required = (job.required_skills ?? []).map(normalize).filter(Boolean);
  const preferred = (job.preferred_skills ?? []).map(normalize).filter(Boolean);
  if (!required.length) return { score: null, matchedSkills: [], missingSkills: [], preferredMatches: [], assessed: false };

  const matchedSkills = required.filter((skill) => owned.has(skill));
  const missingSkills = required.filter((skill) => !owned.has(skill));
  const preferredMatches = preferred.filter((skill) => owned.has(skill));
  const requiredScore = (matchedSkills.length / required.length) * 85;
  const preferredScore = preferred.length ? (preferredMatches.length / preferred.length) * 15 : 15;
  return {
    score: Math.round(requiredScore + preferredScore),
    matchedSkills,
    missingSkills,
    preferredMatches,
    assessed: true,
    explanation: `${matchedSkills.length} of ${required.length} required skills matched; ${preferredMatches.length} preferred skills matched.`,
  };
}

export function calculateReadiness({ studentSkills = [], job = {}, hasResume = false, hasProjectEvidence = false } = {}) {
  const match = calculateJobMatch(studentSkills, job);
  if (!match.assessed) return { score: null, status: "not_assessed", factors: { skills: null, resume: null, projects: null }, missingSkills: [] };
  // Evidence factors are weighted explicitly; unavailable evidence is excluded and weights are rebalanced.
  const factors = [{ key: "skills", value: match.score, weight: 0.7 }];
  if (hasResume) factors.push({ key: "resume", value: 100, weight: 0.15 });
  if (hasProjectEvidence) factors.push({ key: "projects", value: 100, weight: 0.15 });
  const weightTotal = factors.reduce((sum, factor) => sum + factor.weight, 0);
  const score = Math.round(factors.reduce((sum, factor) => sum + factor.value * factor.weight, 0) / weightTotal);
  const status = score >= 80 ? "ready" : score >= 60 ? "nearly_ready" : "needs_development";
  return { score, status, factors: Object.fromEntries(factors.map(({ key, value }) => [key, value])), missingSkills: match.missingSkills, explanation: match.explanation };
}
