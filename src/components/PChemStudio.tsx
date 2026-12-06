"use client";

import React, { useCallback, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  Calculator,
  Check,
  Download,
  Moon,
  RefreshCw,
  RotateCcw,
  Sun,
  Upload,
} from "lucide-react";
import { ALL_SECTIONS, getSectionsByModule } from "@/data/curriculum";
import { ALL_QUESTIONS } from "@/data/questions";
import { BADGES, MODULES } from "@/data/modules";
import {
  commitProgress,
  DEFAULT_PROGRESS,
  evaluateBadges,
  getDueQuestionIds,
  getProgressServerSnapshot,
  getProgressSnapshot,
  getTodayStr,
  recordQuestionAttempt,
  sm2NextState,
  subscribeProgress,
} from "@/lib/progress";
import { MockResult, ModuleId, QuestionItem, UserProgress } from "@/types/curriculum";
import { StudyLessonView } from "@/components/StudyLessonView";
import { DrillArena, DrillFilterMode } from "@/components/DrillArena";
import { MockExamMode } from "@/components/MockExamMode";
import { FormulaVault } from "@/components/FormulaVault";
import { GasRealBarometricSim } from "@/components/sims/GasRealBarometricSim";
import { ThermoPVCarnotGibbsSim } from "@/components/sims/ThermoPVCarnotGibbsSim";
import { ElectroLabSim } from "@/components/sims/ElectroLabSim";
import { KineticsLabSim } from "@/components/sims/KineticsLabSim";
import { MathText } from "@/components/MathText";
import { ScientificCalculator } from "@/components/ScientificCalculator";

type NavTab = "overview" | "study" | "practice" | "labs" | "mock" | "formulas";

const ROMAN_NUMERALS = ["I", "II", "III", "IV"];

export function PChemStudio() {
  const progress = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getProgressServerSnapshot
  );
  const [activeTab, setActiveTab] = useState<NavTab>("overview");
  const [studyModule, setStudyModule] = useState<ModuleId>("gases-ktg");
  const [drillInitMode, setDrillInitMode] = useState<DrillFilterMode>("interleaved");
  const [drillInitModule, setDrillInitModule] = useState<ModuleId | "all">("all");
  const [nightMode, setNightMode] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcInsertFn, setCalcInsertFn] = useState<((val: string) => void) | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const registerCalcInsert = useCallback((fn: ((val: string) => void) | null) => {
    setCalcInsertFn(() => fn);
  }, []);

  const showNotice = (msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => {
      setStatusNotice((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const toggleNightMode = () => {
    const next = !nightMode;
    setNightMode(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", next);
    }
  };

  const dueIds = useMemo(() => getDueQuestionIds(progress), [progress]);
  const dueCount = new Set([...progress.mistakeIds, ...dueIds]).size;

  const accuracyPct =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;

  const totalReadinessPct = useMemo(() => {
    const masteredQ = ALL_QUESTIONS.filter((q) => progress.cardStates[q.id]?.lastCorrect).length;
    const totalItems = ALL_SECTIONS.length + ALL_QUESTIONS.length;
    return Math.round(((progress.readSections.length + masteredQ) / Math.max(1, totalItems)) * 100);
  }, [progress.readSections.length, progress.cardStates]);

  const bestMockPct = useMemo(() => {
    if (progress.mockResults.length === 0) return null;
    return Math.max(
      ...progress.mockResults.map((m) => Math.round((m.score / Math.max(1, m.total)) * 100))
    );
  }, [progress.mockResults]);

  const updateProgress = (updater: (prev: UserProgress) => UserProgress) => {
    const prev = getProgressSnapshot();
    const next = updater(prev);
    const afterBadges = evaluateBadges(next);
    commitProgress({ ...next, unlockedBadges: afterBadges });
  };

  const handleMarkSectionRead = (sectionId: string) => {
    updateProgress((prev) => {
      if (prev.readSections.includes(sectionId)) return prev;
      return {
        ...prev,
        xp: prev.xp + 20,
        lastStudyDate: getTodayStr(),
        readSections: [...prev.readSections, sectionId],
      };
    });
  };

  const handleMasterCheckpoint = (cpId: string) => {
    updateProgress((prev) => {
      if (prev.masteredCheckpoints.includes(cpId)) return prev;
      return {
        ...prev,
        xp: prev.xp + 10,
        masteredCheckpoints: [...prev.masteredCheckpoints, cpId],
      };
    });
  };

  const handleExploreSim = (simId: string) => {
    updateProgress((prev) => {
      if (prev.exploredSims.includes(simId)) return prev;
      return {
        ...prev,
        xp: prev.xp + 15,
        exploredSims: [...prev.exploredSims, simId],
      };
    });
  };

  const handleDrillOutcome = (q: QuestionItem, isCorrect: boolean, isCurated: boolean) => {
    updateProgress((prev) => recordQuestionAttempt(prev, q, isCorrect, isCurated));
  };

  const handleCompleteMock = (
    result: MockResult,
    wrong: QuestionItem[],
    right: QuestionItem[]
  ) => {
    updateProgress((prev) => {
      const nextStates = { ...prev.cardStates };
      for (const q of right) {
        nextStates[q.id] = sm2NextState(nextStates[q.id], q.id, true);
      }
      for (const q of wrong) {
        nextStates[q.id] = sm2NextState(nextStates[q.id], q.id, false);
      }
      const nextMistakes = Array.from(
        new Set([
          ...prev.mistakeIds.filter((id) => !right.some((r) => r.id === id)),
          ...wrong.map((w) => w.id),
        ])
      );
      return {
        ...prev,
        xp: prev.xp + result.score * 18 + 30,
        totalAnswered: prev.totalAnswered + result.total,
        totalCorrect: prev.totalCorrect + result.score,
        cardStates: nextStates,
        mistakeIds: nextMistakes,
        mockResults: [result, ...prev.mockResults].slice(0, 10),
      };
    });
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `chem300-progress-${getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotice("Study progress exported.");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as UserProgress;
        if (typeof parsed.xp === "number" && Array.isArray(parsed.readSections)) {
          commitProgress({ ...DEFAULT_PROGRESS, ...parsed });
          showNotice("Study progress restored.");
        }
      } catch {
        showNotice("Invalid JSON backup file.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleReset = () => {
    if (window.confirm("Reset all CHEM 300 review and practice records?")) {
      commitProgress(DEFAULT_PROGRESS);
      showNotice("Records cleared.");
    }
  };

  const moduleStats = useMemo(() => {
    return MODULES.map((m) => {
      const secs = getSectionsByModule(m.id);
      const readCount = secs.filter((s) => progress.readSections.includes(s.id)).length;
      const qs = ALL_QUESTIONS.filter((q) => q.moduleId === m.id);
      const masteredQs = qs.filter((q) => progress.cardStates[q.id]?.lastCorrect).length;
      const pct = Math.round(
        ((readCount + masteredQs) / Math.max(1, secs.length + qs.length)) * 100
      );
      return { meta: m, secs, readCount, qs, masteredQs, pct };
    });
  }, [progress.readSections, progress.cardStates]);

  const weakestModule = useMemo(() => {
    return [...moduleStats].sort((a, b) => a.pct - b.pct)[0];
  }, [moduleStats]);

  const openModuleStudy = (id: ModuleId) => {
    setStudyModule(id);
    setActiveTab("study");
  };

  const openModuleDrill = (id: ModuleId | "all", mode: DrillFilterMode = "interleaved") => {
    setDrillInitModule(id);
    setDrillInitMode(mode);
    setActiveTab("practice");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)] text-[var(--ink)]">
      {statusNotice && (
        <div className="fixed bottom-5 right-5 z-50 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink)] shadow-lg">
          {statusNotice}
        </div>
      )}

      {/* Editorial Masthead */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-3.5 pb-2 flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2.5">
              <h1 className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink)]">
                CHEM 300 · Physical Chemistry Final Review
              </h1>
            </div>
            <p className="text-xs text-[var(--muted)]">
              Chang &amp; Thoman · Verified Course Scope (Ch. 1–5, 7, 9, 15) &amp; Problem Sets
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setCalcOpen((o) => !o)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border cursor-pointer ${
                calcOpen
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                  : "border-[var(--border)] bg-[var(--surface-alt)] hover:border-[var(--accent)] text-[var(--ink)]"
              }`}
              title="Toggle Scientific Calculator"
            >
              <Calculator className="w-3.5 h-3.5 text-[var(--accent)]" />
              Calculator
            </button>

            <button
              type="button"
              onClick={() => openModuleDrill("all", "spaced")}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] hover:border-[var(--accent)] text-[var(--ink)] font-mono cursor-pointer"
            >
              <RefreshCw className="w-3 h-3 text-[var(--accent)]" />
              Due: {dueCount}
            </button>

            <button
              type="button"
              onClick={toggleNightMode}
              title={nightMode ? "Switch to Daylight Paper" : "Switch to Night Study"}
              className="p-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] hover:border-[var(--border-strong)] text-[var(--ink-soft)] cursor-pointer"
            >
              {nightMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={handleExport}
              title="Export study records (JSON)"
              className="p-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] hover:border-[var(--border-strong)] text-[var(--ink-soft)] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Import study records (JSON)"
              className="p-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] hover:border-[var(--border-strong)] text-[var(--ink-soft)] cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={handleImport}
            />
            <button
              type="button"
              onClick={handleReset}
              title="Reset study records"
              className="p-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] hover:border-[var(--err)] text-[var(--muted)] hover:text-[var(--err)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Clean Underline Navigation */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 flex gap-5 overflow-x-auto text-xs sm:text-[13px]">
          {(
            [
              ["overview", "Syllabus"],
              ["study", "Study Guides"],
              ["practice", "Practice Sets"],
              ["labs", "Interactive Models"],
              ["mock", "Mock Final"],
              ["formulas", "Formula Sheet"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`py-2.5 border-b-2 whitespace-nowrap transition cursor-pointer ${
                activeTab === id
                  ? "border-[var(--accent)] text-[var(--accent)] font-semibold"
                  : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-7">
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left Main Column: Course Syllabus Index */}
            <div className="lg:col-span-8 space-y-5">
              <div className="border-b border-[var(--border)] pb-3 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold text-[var(--ink)]">
                    Exam Syllabus &amp; Course Units
                  </h2>
                  <p className="text-xs text-[var(--muted)] mt-0.5">
                    Covers only the assigned textbook subsections, class handouts (4b–5f, enzymes), and Quiz 8 material.
                  </p>
                </div>
                <span className="text-xs font-mono text-[var(--muted)]">
                  {ALL_SECTIONS.length} sections · {ALL_QUESTIONS.length} curated problems
                </span>
              </div>

              <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                {moduleStats.map(({ meta, secs, readCount, qs, masteredQs, pct }, idx) => (
                  <div key={meta.id} className="p-5 space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-serif text-sm font-semibold text-[var(--accent)]">
                          Unit {ROMAN_NUMERALS[idx]}.
                        </span>
                        <h3 className="font-editorial text-lg font-semibold text-[var(--ink)]">
                          {meta.title}
                        </h3>
                      </div>
                      <span className="text-xs font-mono text-[var(--muted)]">{meta.chapters}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-[var(--ink-soft)] leading-relaxed">
                      <MathText text={meta.bigIdea} />
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-3 text-xs font-mono text-[var(--muted)]">
                        <div className="w-28 h-1.5 rounded-full bg-[var(--surface-alt)] border border-[var(--border)] overflow-hidden">
                          <div
                            className="h-full bg-[var(--accent)] transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span>
                          {readCount}/{secs.length} sections · {masteredQs}/{qs.length} problems
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs">
                        <button
                          type="button"
                          onClick={() => openModuleStudy(meta.id)}
                          className="px-3 py-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface-alt)] hover:border-[var(--accent)] text-[var(--ink)] font-medium transition cursor-pointer"
                        >
                          Read Guide
                        </button>
                        <button
                          type="button"
                          onClick={() => openModuleDrill(meta.id, "interleaved")}
                          className="px-3 py-1.5 rounded-md bg-[var(--accent)] hover:opacity-90 text-white font-medium transition cursor-pointer"
                        >
                          Practice
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Sidebar: Study Ledger & Recommended Focus */}
            <aside className="lg:col-span-4 space-y-5">
              {/* Readiness Summary Ledger */}
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--muted)] border-b border-[var(--border)] pb-2">
                  Study Progress
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-md bg-[var(--surface-alt)] border border-[var(--border)] p-3">
                    <div className="text-[11px] text-[var(--muted)]">Overall Mastery</div>
                    <div className="text-xl font-mono font-semibold text-[var(--ink)] mt-0.5">
                      {totalReadinessPct}%
                    </div>
                  </div>
                  <div className="rounded-md bg-[var(--surface-alt)] border border-[var(--border)] p-3">
                    <div className="text-[11px] text-[var(--muted)]">Practice Accuracy</div>
                    <div className="text-xl font-mono font-semibold text-[var(--ink)] mt-0.5">
                      {progress.totalAnswered > 0 ? `${accuracyPct}%` : "—"}
                    </div>
                  </div>
                  <div className="rounded-md bg-[var(--surface-alt)] border border-[var(--border)] p-3">
                    <div className="text-[11px] text-[var(--muted)]">Due for Review</div>
                    <div className="text-xl font-mono font-semibold text-[var(--accent)] mt-0.5">
                      {dueCount}
                    </div>
                  </div>
                  <div className="rounded-md bg-[var(--surface-alt)] border border-[var(--border)] p-3">
                    <div className="text-[11px] text-[var(--muted)]">Best Mock Exam</div>
                    <div className="text-xl font-mono font-semibold text-[var(--ok)] mt-0.5">
                      {bestMockPct !== null ? `${bestMockPct}%` : "—"}
                    </div>
                  </div>
                </div>

                {/* Recommended next action */}
                <div className="space-y-2 pt-2 border-t border-[var(--border)]">
                  <div className="text-xs font-medium text-[var(--ink)]">Suggested Next Session</div>
                  <button
                    type="button"
                    onClick={() => openModuleDrill("all", dueCount > 0 ? "spaced" : "interleaved")}
                    className="w-full rounded-md bg-[var(--accent)] hover:opacity-90 text-white text-xs font-medium py-2.5 px-3 transition cursor-pointer"
                  >
                    {dueCount > 0
                      ? `Clear ${dueCount} Spaced-Review Items`
                      : "Start Interleaved Mixed Practice"}
                  </button>
                  <button
                    type="button"
                    onClick={() => openModuleStudy(weakestModule.meta.id)}
                    className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--surface-alt)] hover:border-[var(--accent)] text-[var(--ink)] text-xs font-medium py-2 px-3 transition cursor-pointer"
                  >
                    Review {weakestModule.meta.title} ({weakestModule.pct}%)
                  </button>
                </div>
              </div>

              {/* Focused Study Modes */}
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2.5">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--muted)] border-b border-[var(--border)] pb-2">
                  Targeted Practice Modes
                </h3>
                <button
                  type="button"
                  onClick={() => openModuleDrill("all", "traps")}
                  className="w-full text-left rounded-md border border-[var(--border)] bg-[var(--surface-alt)] hover:border-[var(--accent)] p-3 space-y-0.5 transition cursor-pointer"
                >
                  <div className="text-xs font-semibold text-[var(--ink)]">
                    Conceptual &amp; Common Pitfalls
                  </div>
                  <div className="text-[11px] text-[var(--muted)]">
                    <MathText text={"Sign conventions, $\\ln$ vs $\\log_{10}$, $S^\\circ(\\text{O}_2)\\neq 0$, and $E^\\circ$ rules."} />
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => openModuleDrill("all", "numerical")}
                  className="w-full text-left rounded-md border border-[var(--border)] bg-[var(--surface-alt)] hover:border-[var(--accent)] p-3 space-y-0.5 transition cursor-pointer"
                >
                  <div className="text-xs font-semibold text-[var(--ink)]">
                    Guided Multi-Step Calculations
                  </div>
                  <div className="text-[11px] text-[var(--muted)]">
                    Step-by-step worked scaffolding for homework &amp; handouts 4b–5f.
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => openModuleDrill("all", "infinite")}
                  className="w-full text-left rounded-md border border-[var(--border)] bg-[var(--surface-alt)] hover:border-[var(--accent)] p-3 space-y-0.5 transition cursor-pointer"
                >
                  <div className="text-xs font-semibold text-[var(--ink)]">
                    Randomized Problem Generator
                  </div>
                  <div className="text-[11px] text-[var(--muted)]">
                    Fresh numerical parameters for Debye–Hückel, Nernst, Arrhenius &amp; gas laws.
                  </div>
                </button>
              </div>

              {/* Quiet Course Milestones Checklist */}
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
                    Study Milestones
                  </h3>
                  <span className="text-xs font-mono text-[var(--muted)]">
                    {progress.unlockedBadges.length}/{BADGES.length}
                  </span>
                </div>
                <ul className="space-y-2">
                  {BADGES.map((b) => {
                    const done = progress.unlockedBadges.includes(b.id);
                    return (
                      <li key={b.id} className="flex items-start gap-2 text-xs">
                        <span
                          className={`mt-0.5 h-4 w-4 rounded flex items-center justify-center border shrink-0 ${
                            done
                              ? "border-[var(--ok)] bg-[var(--ok-soft)] text-[var(--ok)]"
                              : "border-[var(--border-strong)] text-transparent"
                          }`}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                        <div>
                          <div className={done ? "font-medium text-[var(--ink)]" : "text-[var(--ink-soft)]"}>
                            {b.title}
                          </div>
                          <div className="text-[11px] text-[var(--muted)] leading-snug">
                            <MathText text={b.description} />
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>
        )}

        {activeTab === "study" && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {MODULES.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setStudyModule(m.id)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium border transition cursor-pointer ${
                    studyModule === m.id
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {ROMAN_NUMERALS[idx]}. {m.title}
                </button>
              ))}
            </div>
            <StudyLessonView
              key={studyModule}
              moduleMeta={MODULES.find((m) => m.id === studyModule)!}
              sections={getSectionsByModule(studyModule)}
              progress={progress}
              onMarkSectionRead={handleMarkSectionRead}
              onMasterCheckpoint={handleMasterCheckpoint}
              onExploreSim={handleExploreSim}
              onStartModuleDrill={(modId) => openModuleDrill(modId, "interleaved")}
            />
          </div>
        )}

        {activeTab === "practice" && (
          <DrillArena
            key={`${drillInitMode}-${drillInitModule}`}
            progress={progress}
            initialMode={drillInitMode}
            initialModule={drillInitModule}
            onSubmitOutcome={handleDrillOutcome}
            onRegisterCalcInsert={registerCalcInsert}
          />
        )}

        {activeTab === "labs" && (
          <div className="space-y-6">
            <div className="border-b border-[var(--border)] pb-3">
              <h2 className="font-editorial text-2xl font-semibold text-[var(--ink)]">
                Interactive Quantitative Models
              </h2>
              <p className="text-xs text-[var(--muted)] mt-0.5">
                Manipulate state variables, ionic strength, cell concentrations, and kinetic parameters to verify curve behavior.
              </p>
            </div>
            <GasRealBarometricSim onExplore={() => handleExploreSim("gas-vdw")} />
            <ThermoPVCarnotGibbsSim onExplore={() => handleExploreSim("pv-work")} />
            <ElectroLabSim onExplore={() => handleExploreSim("galvanic")} />
            <KineticsLabSim onExplore={() => handleExploreSim("kinetics-orders")} />
          </div>
        )}

        {activeTab === "mock" && (
          <MockExamMode
            onCompleteMock={handleCompleteMock}
            onRegisterCalcInsert={registerCalcInsert}
          />
        )}

        {activeTab === "formulas" && <FormulaVault />}
      </main>

      {/* Docked Floating Desmos-style Scientific Calculator */}
      {calcOpen && (
        <div className="fixed bottom-4 right-4 z-40 w-[calc(100vw-2rem)] max-w-[380px]">
          <ScientificCalculator
            onClose={() => setCalcOpen(false)}
            canInsert={Boolean(calcInsertFn)}
            onInsertValue={(val) => calcInsertFn?.(val)}
          />
        </div>
      )}
    </div>
  );
}
