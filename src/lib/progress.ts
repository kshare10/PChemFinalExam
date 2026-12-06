import { ALL_QUESTIONS } from "@/data/questions";
import { MODULES } from "@/data/modules";
import { QuestionItem, SpacedCardState, UserProgress } from "@/types/curriculum";

const STORAGE_KEY = "chem300-pchem-progress-v1";

export function getTodayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export const DEFAULT_PROGRESS: UserProgress = {
  version: 1,
  xp: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  currentCombo: 0,
  bestCombo: 0,
  lastStudyDate: "",
  studyDays: 0,
  readSections: [],
  masteredCheckpoints: [],
  exploredSims: [],
  cardStates: {},
  mistakeIds: [],
  unlockedBadges: [],
  mockResults: [],
};

export function loadProgress(): UserProgress {
  if (typeof window === "undefined") return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      cardStates: parsed.cardStates ?? {},
      readSections: parsed.readSections ?? [],
      masteredCheckpoints: parsed.masteredCheckpoints ?? [],
      exploredSims: parsed.exploredSims ?? [],
      mistakeIds: parsed.mistakeIds ?? [],
      unlockedBadges: parsed.unlockedBadges ?? [],
      mockResults: parsed.mockResults ?? [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota errors cleanly
  }
}

const progressListeners = new Set<() => void>();
let cachedSnapshot: UserProgress | null = null;

export function subscribeProgress(listener: () => void): () => void {
  progressListeners.add(listener);
  if (typeof window === "undefined") {
    return () => {
      progressListeners.delete(listener);
    };
  }
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cachedSnapshot = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    progressListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function getProgressSnapshot(): UserProgress {
  if (!cachedSnapshot) {
    cachedSnapshot = loadProgress();
  }
  return cachedSnapshot;
}

export function getProgressServerSnapshot(): UserProgress {
  return DEFAULT_PROGRESS;
}

export function commitProgress(next: UserProgress): void {
  cachedSnapshot = next;
  saveProgress(next);
  progressListeners.forEach((l) => l());
}

export function getLevelInfo(xp: number) {
  const level = Math.floor(xp / 180) + 1;
  const currentLevelXp = (level - 1) * 180;
  const nextLevelXp = level * 180;
  const pct = Math.min(100, Math.round(((xp - currentLevelXp) / 180) * 100));
  const titles = [
    "Lab Apprentice",
    "Gas Law Navigator",
    "Calorimetry Analyst",
    "Entropy Accountant",
    "Debye–Hückel Scholar",
    "Nernst Architect",
    "Eyring Climber",
    "CHEM 300 Grandmaster",
  ];
  const title = titles[Math.min(titles.length - 1, level - 1)];
  return { level, title, pct, xpToNext: nextLevelXp - xp };
}

/**
 * Robust numeric parser supporting scientific notation (2.0e-11, 2.0×10^-11, 2.0*10^-11)
 * and stripping trailing text units if a student types "5.44 kJ".
 */
export function parseNumericInput(raw: string): number | null {
  const cleaned = raw
    .trim()
    .replace(/,/g, "")
    .replace(/−/g, "-")
    .replace(/\s*[×x*]\s*10\^?\s*\(?(-?\d+)\)?/gi, "e$1");
  const match = cleaned.match(/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i);
  if (!match) return null;
  const val = Number(match[0]);
  return Number.isFinite(val) ? val : null;
}

export function checkNumericTarget(
  raw: string,
  target: { value: number; tolerancePercent: number; acceptSignFlip?: boolean }
): { correct: boolean; parsed: number | null; signFlipOnly: boolean } {
  const parsed = parseNumericInput(raw);
  if (parsed === null) return { correct: false, parsed: null, signFlipOnly: false };

  if (target.value === 0) {
    return {
      correct: Math.abs(parsed) < 1e-9,
      parsed,
      signFlipOnly: false,
    };
  }

  const tol = Math.abs(target.value) * (target.tolerancePercent / 100);
  const exactMatch = Math.abs(parsed - target.value) <= Math.max(tol, 1e-15);
  const flippedMatch = Math.abs(parsed + target.value) <= Math.max(tol, 1e-15);

  if (exactMatch || (target.acceptSignFlip && flippedMatch)) {
    return { correct: true, parsed, signFlipOnly: false };
  }
  return {
    correct: false,
    parsed,
    signFlipOnly: flippedMatch,
  };
}

/**
 * SM-2 Spaced Repetition update
 */
export function sm2NextState(
  prev: SpacedCardState | undefined,
  questionId: string,
  isCorrect: boolean
): SpacedCardState {
  const now = Date.now();
  const base: SpacedCardState = prev ?? {
    questionId,
    reps: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    dueAt: now,
    lapses: 0,
    lastCorrect: false,
    lastReviewedAt: now,
  };

  if (!isCorrect) {
    return {
      ...base,
      reps: 0,
      intervalDays: 0,
      easeFactor: Math.max(1.3, base.easeFactor - 0.2),
      lapses: base.lapses + 1,
      lastCorrect: false,
      lastReviewedAt: now,
      dueAt: now + 1000 * 60 * 5, // due again in 5 min
    };
  }

  const nextReps = base.reps + 1;
  const nextInterval =
    nextReps === 1 ? 1 : nextReps === 2 ? 3 : Math.round(base.intervalDays * base.easeFactor);
  const nextEase = Math.min(2.8, base.easeFactor + 0.08);

  return {
    ...base,
    reps: nextReps,
    intervalDays: nextInterval,
    easeFactor: nextEase,
    lastCorrect: true,
    lastReviewedAt: now,
    dueAt: now + nextInterval * 24 * 60 * 60 * 1000,
  };
}

export function evaluateBadges(p: UserProgress): string[] {
  const unlocked = new Set(p.unlockedBadges);

  if (p.totalCorrect >= 1) unlocked.add("first-retrieval");
  if (p.bestCombo >= 5) unlocked.add("combo-5");
  if (p.exploredSims.length >= 4) unlocked.add("lab-explorer");

  // Count trap questions mastered
  const trapsCorrect = ALL_QUESTIONS.filter(
    (q) => q.kind === "trap" && p.cardStates[q.id]?.lastCorrect
  ).length;
  if (trapsCorrect >= 5) unlocked.add("trap-spotter");

  // Spaced reviews completed
  const reviewedCount = Object.values(p.cardStates).filter((c) => c.reps >= 1).length;
  if (reviewedCount >= 10) unlocked.add("spaced-scholar");

  // Module masteries
  const moduleBadgeMap: Record<string, { badge: string; minQ: number }> = {
    "gases-ktg": { badge: "gas-master", minQ: 6 },
    thermodynamics: { badge: "thermo-master", minQ: 10 },
    "electrolytes-electrochem": { badge: "electro-master", minQ: 8 },
    kinetics: { badge: "kinetics-master", minQ: 8 },
  };
  for (const mod of MODULES) {
    const req = moduleBadgeMap[mod.id];
    const allRead = mod.sectionIds.every((id) => p.readSections.includes(id));
    const qCorrect = ALL_QUESTIONS.filter(
      (q) => q.moduleId === mod.id && p.cardStates[q.id]?.lastCorrect
    ).length;
    if (allRead && qCorrect >= req.minQ) {
      unlocked.add(req.badge);
    }
  }

  if (p.mockResults.some((m) => m.total > 0 && m.score / m.total >= 0.8)) {
    unlocked.add("final-ready");
  }

  return Array.from(unlocked);
}

export function recordQuestionAttempt(
  prev: UserProgress,
  question: QuestionItem,
  isCorrect: boolean,
  isCurated = true
): UserProgress {
  const today = getTodayStr();
  const studyDays = prev.lastStudyDate === today ? prev.studyDays : prev.studyDays + 1;
  const nextCombo = isCorrect ? prev.currentCombo + 1 : 0;
  const xpGain = isCorrect ? 15 + question.difficulty * 10 + Math.min(20, nextCombo * 2) : 4;

  const nextCardStates = isCurated
    ? {
        ...prev.cardStates,
        [question.id]: sm2NextState(prev.cardStates[question.id], question.id, isCorrect),
      }
    : prev.cardStates;

  const nextMistakes = isCurated
    ? isCorrect
      ? prev.mistakeIds.filter((id) => id !== question.id)
      : Array.from(new Set([...prev.mistakeIds, question.id]))
    : prev.mistakeIds;

  const updated: UserProgress = {
    ...prev,
    xp: prev.xp + xpGain,
    totalAnswered: prev.totalAnswered + 1,
    totalCorrect: prev.totalCorrect + (isCorrect ? 1 : 0),
    currentCombo: nextCombo,
    bestCombo: Math.max(prev.bestCombo, nextCombo),
    lastStudyDate: today,
    studyDays,
    cardStates: nextCardStates,
    mistakeIds: nextMistakes,
  };
  updated.unlockedBadges = evaluateBadges(updated);
  return updated;
}

export function getDueQuestionIds(progress: UserProgress): string[] {
  if (typeof window === "undefined") return [];
  const entries = Object.values(progress.cardStates);
  if (entries.length === 0) return [];
  const now = Date.now();
  return entries
    .filter((c) => c.dueAt <= now)
    .sort((a, b) => a.dueAt - b.dueAt)
    .map((c) => c.questionId);
}
