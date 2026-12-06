"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Infinity as InfinityIcon,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { ALL_QUESTIONS } from "@/data/questions";
import { MODULES } from "@/data/modules";
import { ModuleId, QuestionItem, UserProgress } from "@/types/curriculum";
import { MathText } from "@/components/MathText";
import { ScientificCalculator } from "@/components/ScientificCalculator";
import { checkNumericTarget, getDueQuestionIds, getProgressSnapshot } from "@/lib/progress";
import { generateProceduralQuestion } from "@/lib/procedural";

export type DrillFilterMode = "interleaved" | "traps" | "numerical" | "spaced" | "infinite";

interface DrillArenaProps {
  progress: UserProgress;
  initialMode?: DrillFilterMode;
  initialModule?: ModuleId | "all";
  onSubmitOutcome: (q: QuestionItem, isCorrect: boolean, isCurated: boolean) => void;
  onRegisterCalcInsert?: (fn: ((val: string) => void) | null) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function DrillArena({
  progress,
  initialMode = "interleaved",
  initialModule = "all",
  onSubmitOutcome,
  onRegisterCalcInsert,
}: DrillArenaProps) {
  const [mode, setMode] = useState<DrillFilterMode>(initialMode);
  const [moduleFilter, setModuleFilter] = useState<ModuleId | "all">(initialModule);
  const [deckSeed, setDeckSeed] = useState(0);
  const [index, setIndex] = useState(0);

  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [numericInput, setNumericInput] = useState("");
  const [hintLevel, setHintLevel] = useState(0);
  const [submitted, setSubmitted] = useState<{
    correct: boolean;
    signFlipOnly?: boolean;
    message: string;
  } | null>(null);

  const [stepIdx, setStepIdx] = useState(0);
  const [stepHintShown, setStepHintShown] = useState(false);
  const [stepCorrectCount, setStepCorrectCount] = useState(0);
  const [stepSubmitted, setStepSubmitted] = useState<{
    correct: boolean;
    signFlipOnly?: boolean;
    explanation: string;
  } | null>(null);

  const [procQuestion, setProcQuestion] = useState<QuestionItem>(() =>
    generateProceduralQuestion(initialModule === "all" ? undefined : initialModule)
  );

  const dueIds = useMemo(() => getDueQuestionIds(progress), [progress]);

  const deck = useMemo(() => {
    void deckSeed;
    const snap = getProgressSnapshot();
    const snapDue = getDueQuestionIds(snap);
    let pool = ALL_QUESTIONS;
    if (moduleFilter !== "all") {
      pool = pool.filter((q) => q.moduleId === moduleFilter);
    }

    if (mode === "traps") {
      pool = pool.filter((q) => q.kind === "trap" || q.kind === "conceptual");
    } else if (mode === "numerical") {
      pool = pool.filter((q) => q.kind === "numerical" || q.kind === "multi-step");
    } else if (mode === "spaced") {
      const prioritySet = new Set([...snap.mistakeIds, ...snapDue]);
      const duePool = pool.filter((q) => prioritySet.has(q.id));
      pool = duePool.length > 0 ? duePool : pool.filter((q) => !snap.cardStates[q.id]);
      if (pool.length === 0) pool = ALL_QUESTIONS;
    }

    return shuffle(pool);
  }, [mode, moduleFilter, deckSeed]);

  const activeQ: QuestionItem | undefined =
    mode === "infinite" ? procQuestion : deck[index % Math.max(1, deck.length)];

  const hasNumericField = Boolean(
    activeQ &&
      (activeQ.numericTarget ||
        (activeQ.steps && activeQ.steps[stepIdx]?.numericTarget))
  );
  const isCalcProblem = Boolean(
    activeQ && (activeQ.kind === "numerical" || activeQ.kind === "multi-step")
  );

  useEffect(() => {
    if (!onRegisterCalcInsert) return;
    if (hasNumericField) {
      onRegisterCalcInsert((val: string) => setNumericInput(val));
    } else {
      onRegisterCalcInsert(null);
    }
    return () => onRegisterCalcInsert(null);
  }, [hasNumericField, onRegisterCalcInsert]);

  const resetQuestionUI = () => {
    setSelectedOpt(null);
    setNumericInput("");
    setHintLevel(0);
    setSubmitted(null);
    setStepIdx(0);
    setStepHintShown(false);
    setStepCorrectCount(0);
    setStepSubmitted(null);
  };

  const handleNext = () => {
    resetQuestionUI();
    if (mode === "infinite") {
      setProcQuestion(
        generateProceduralQuestion(moduleFilter === "all" ? undefined : moduleFilter)
      );
    } else {
      setIndex((i) => i + 1);
    }
  };

  const handleSwitchMode = (nextMode: DrillFilterMode) => {
    setMode(nextMode);
    setIndex(0);
    resetQuestionUI();
    if (nextMode === "infinite") {
      setProcQuestion(
        generateProceduralQuestion(moduleFilter === "all" ? undefined : moduleFilter)
      );
    }
  };

  const handleCheckSingle = () => {
    if (!activeQ || submitted) return;
    if (activeQ.options && activeQ.correctIndex !== undefined) {
      if (selectedOpt === null) return;
      const isCorrect = selectedOpt === activeQ.correctIndex;
      setSubmitted({
        correct: isCorrect,
        message: isCorrect
          ? "Correct."
          : "Incorrect — review the worked solution and pitfall note below.",
      });
      onSubmitOutcome(activeQ, isCorrect, mode !== "infinite");
    } else if (activeQ.numericTarget) {
      const res = checkNumericTarget(numericInput, activeQ.numericTarget);
      if (res.parsed === null) {
        setSubmitted({
          correct: false,
          message: "Could not parse a number. Try formats like 5.44 or 2.0e-11.",
        });
        return;
      }
      setSubmitted({
        correct: res.correct,
        signFlipOnly: res.signFlipOnly,
        message: res.correct
          ? `Correct (${res.parsed} ${activeQ.numericTarget.unit}).`
          : res.signFlipOnly
          ? `Magnitude matches, but check the sign (expected ${activeQ.numericTarget.value}).`
          : `Expected ~${activeQ.numericTarget.value} ${activeQ.numericTarget.unit} (entered ${res.parsed}).`,
      });
      onSubmitOutcome(activeQ, res.correct, mode !== "infinite");
    }
  };

  const handleCheckStep = () => {
    if (!activeQ?.steps || stepSubmitted) return;
    const step = activeQ.steps[stepIdx];
    let isCorrect = false;
    let signFlip = false;

    if (step.options && step.correctIndex !== undefined) {
      if (selectedOpt === null) return;
      isCorrect = selectedOpt === step.correctIndex;
    } else if (step.numericTarget) {
      const res = checkNumericTarget(numericInput, step.numericTarget);
      if (res.parsed === null) return;
      isCorrect = res.correct;
      signFlip = res.signFlipOnly;
    }

    if (isCorrect) setStepCorrectCount((c) => c + 1);
    setStepSubmitted({
      correct: isCorrect,
      signFlipOnly: signFlip,
      explanation: step.explanation,
    });

    if (stepIdx === activeQ.steps.length - 1) {
      const totalRight = stepCorrectCount + (isCorrect ? 1 : 0);
      const overallOk = totalRight === activeQ.steps.length;
      onSubmitOutcome(activeQ, overallOk, mode !== "infinite");
    }
  };

  const handleNextStep = () => {
    if (!activeQ?.steps) return;
    setStepIdx((s) => s + 1);
    setSelectedOpt(null);
    setNumericInput("");
    setStepHintShown(false);
    setStepSubmitted(null);
  };

  const dueCount = new Set([...progress.mistakeIds, ...dueIds]).size;

  return (
    <div className={`space-y-5 mx-auto ${isCalcProblem ? "max-w-6xl" : "max-w-4xl"}`}>
      {/* Mode & Topic Filter */}
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["interleaved", "Mixed Review"],
                ["traps", "Conceptual & Pitfalls"],
                ["numerical", "Worked & Numerical"],
                ["spaced", `Spaced Queue (${dueCount})`],
                ["infinite", "Randomized Drills"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => handleSwitchMode(id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition cursor-pointer ${
                  mode === id
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                    : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {id === "spaced" && <RefreshCw className="w-3 h-3" />}
                {id === "infinite" && <InfinityIcon className="w-3.5 h-3.5" />}
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setDeckSeed((s) => s + 1);
              setIndex(0);
              resetQuestionUI();
            }}
            className="px-2.5 py-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] hover:border-[var(--border-strong)] text-xs text-[var(--ink-soft)] cursor-pointer"
          >
            Reshuffle Set
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs pt-1 border-t border-[var(--border)]">
          <span className="text-[var(--muted)] mr-1">Topic:</span>
          <button
            type="button"
            onClick={() => {
              setModuleFilter("all");
              setIndex(0);
              resetQuestionUI();
            }}
            className={`px-2.5 py-1 rounded transition cursor-pointer ${
              moduleFilter === "all"
                ? "bg-[var(--ink)] text-[var(--surface)] font-medium"
                : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-alt)]"
            }`}
          >
            All Units (Interleaved)
          </button>
          {MODULES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setModuleFilter(m.id);
                setIndex(0);
                resetQuestionUI();
                if (mode === "infinite") {
                  setProcQuestion(generateProceduralQuestion(m.id));
                }
              }}
              className={`px-2.5 py-1 rounded transition cursor-pointer ${
                moduleFilter === m.id
                  ? "bg-[var(--ink)] text-[var(--surface)] font-medium"
                  : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-alt)]"
              }`}
            >
              {m.title}
            </button>
          ))}
        </div>
      </div>

      {/* Active Question Sheet (+ Omnipresent Desmos Scientific Calculator for Calculation Problems) */}
      {activeQ ? (
        <div className={isCalcProblem ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" : ""}>
          <div className={`${isCalcProblem ? "lg:col-span-7" : ""} rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7 space-y-5`}>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] font-mono font-medium">
                § {activeQ.sectionId === "15.E" ? "Enzymes" : activeQ.sectionId}
              </span>
              <span className="text-[var(--muted)] font-mono">{activeQ.source}</span>
              <span className="text-[var(--muted)]">·</span>
              <span className="text-[var(--ink-soft)]">
                {activeQ.kind === "multi-step"
                  ? "Guided Multi-Step"
                  : activeQ.kind === "trap"
                  ? "Common Pitfall"
                  : activeQ.kind === "numerical"
                  ? "Numerical"
                  : "Conceptual"}
              </span>
            </div>
            <div className="font-mono text-[var(--muted)]">
              {mode === "infinite"
                ? "Randomized Drill"
                : `Problem ${(index % deck.length) + 1} of ${deck.length}`}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-editorial text-xl font-semibold text-[var(--ink)]"><MathText text={activeQ.title} /></h3>
            <p className="text-sm sm:text-base text-[var(--ink-soft)] leading-relaxed">
              <MathText text={activeQ.prompt} />
            </p>
          </div>

          {activeQ.steps && activeQ.steps.length > 0 ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--muted)]">
                {activeQ.steps.map((_, sIdx) => (
                  <div
                    key={sIdx}
                    className={`h-1.5 flex-1 rounded-full ${
                      sIdx < stepIdx
                        ? "bg-[var(--ok)]"
                        : sIdx === stepIdx
                        ? "bg-[var(--accent)]"
                        : "bg-[var(--border)]"
                    }`}
                  />
                ))}
                <span>
                  Step {stepIdx + 1} / {activeQ.steps.length}
                </span>
              </div>

              {(() => {
                const step = activeQ.steps[stepIdx];
                return (
                  <div className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] p-4 space-y-3">
                    <div className="text-sm font-medium text-[var(--ink)]">
                      <MathText text={step.prompt} />
                    </div>

                    {step.options ? (
                      <div className="space-y-2">
                        {step.options.map((opt, i) => (
                          <button
                            key={i}
                            type="button"
                            disabled={!!stepSubmitted}
                            onClick={() => setSelectedOpt(i)}
                            className={`w-full text-left rounded-md border p-3 text-sm transition cursor-pointer ${
                              selectedOpt === i
                                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]"
                                : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-soft)] hover:border-[var(--border-strong)]"
                            }`}
                          >
                            <MathText text={opt} />
                          </button>
                        ))}
                      </div>
                    ) : step.numericTarget ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          disabled={!!stepSubmitted}
                          value={numericInput}
                          onChange={(e) => setNumericInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleCheckStep();
                          }}
                          placeholder={`Value in ${step.numericTarget.unit} (e.g. 5.44 or 2.0e-11)`}
                          className="flex-1 min-w-[220px] rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm font-mono text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                        />
                        <span className="text-xs font-mono text-[var(--muted)] px-2">
                          {step.numericTarget.unit}
                        </span>
                      </div>
                    ) : null}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setStepHintShown(!stepHintShown)}
                        className="inline-flex items-center gap-1.5 text-xs text-[var(--warn)] hover:underline cursor-pointer"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        {stepHintShown ? "Hide Hint" : "Show Hint"}
                      </button>

                      {!stepSubmitted ? (
                        <button
                          type="button"
                          onClick={handleCheckStep}
                          className="px-4 py-2 rounded-md bg-[var(--accent)] hover:opacity-90 text-white text-xs font-medium transition cursor-pointer"
                        >
                          Check Step {stepIdx + 1}
                        </button>
                      ) : stepIdx < activeQ.steps.length - 1 ? (
                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="px-4 py-2 rounded-md bg-[var(--accent)] hover:opacity-90 text-white text-xs font-medium transition cursor-pointer"
                        >
                          Continue to Step {stepIdx + 2} →
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleNext}
                          className="px-4 py-2 rounded-md bg-[var(--ok)] hover:opacity-90 text-white text-xs font-medium transition cursor-pointer"
                        >
                          Next Problem →
                        </button>
                      )}
                    </div>

                    {stepHintShown && (
                      <div className="rounded-md bg-[var(--warn-soft)] border border-[var(--warn-border)] p-2.5 text-xs text-[var(--ink)]">
                        <span className="font-semibold text-[var(--warn)]">Hint: </span>
                        <MathText text={step.hint} />
                      </div>
                    )}

                    {stepSubmitted && (
                      <div
                        className={`rounded-md border p-3 text-xs space-y-1 ${
                          stepSubmitted.correct
                            ? "border-[var(--ok-border)] bg-[var(--ok-soft)] text-[var(--ink)]"
                            : "border-[var(--err-border)] bg-[var(--err-soft)] text-[var(--ink)]"
                        }`}
                      >
                        <div className="font-semibold flex items-center gap-1.5">
                          {stepSubmitted.correct ? (
                            <CheckCircle2 className="w-4 h-4 text-[var(--ok)]" />
                          ) : (
                            <XCircle className="w-4 h-4 text-[var(--err)]" />
                          )}
                          {stepSubmitted.correct
                            ? "Step verified."
                            : stepSubmitted.signFlipOnly
                            ? "Magnitude matches — check the sign."
                            : "Review step working:"}
                        </div>
                        <div className="text-[var(--ink-soft)]">
                          <MathText text={stepSubmitted.explanation} />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          ) : (
            <div className="space-y-4">
              {activeQ.options ? (
                <div className="space-y-2">
                  {activeQ.options.map((opt, i) => {
                    const isPicked = selectedOpt === i;
                    const isRight = submitted && i === activeQ.correctIndex;
                    const isWrongPicked = submitted && isPicked && !isRight;
                    return (
                      <button
                        key={i}
                        type="button"
                        disabled={!!submitted}
                        onClick={() => setSelectedOpt(i)}
                        className={`w-full text-left rounded-md border p-3.5 text-sm transition cursor-pointer flex items-start gap-2.5 ${
                          isRight
                            ? "border-[var(--ok)] bg-[var(--ok-soft)] text-[var(--ink)]"
                            : isWrongPicked
                            ? "border-[var(--err)] bg-[var(--err-soft)] text-[var(--ink)]"
                            : isPicked
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]"
                            : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--ink-soft)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <span className="font-mono text-xs mt-0.5 text-[var(--muted)]">
                          {String.fromCharCode(65 + i)}.
                        </span>
                        <span className="flex-1">
                          <MathText text={opt} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : activeQ.numericTarget ? (
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    disabled={!!submitted}
                    value={numericInput}
                    onChange={(e) => setNumericInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleCheckSingle();
                    }}
                    placeholder={`Enter answer in ${activeQ.numericTarget.unit} (e.g. -182.7 or 2.0e-11)`}
                    className="flex-1 min-w-[240px] rounded-md border border-[var(--border-strong)] bg-[var(--surface-alt)] px-3.5 py-2.5 text-sm font-mono text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  <span className="text-xs font-mono px-2.5 py-2 rounded-md bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--muted)]">
                    {activeQ.numericTarget.unit}
                  </span>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  {activeQ.hints && hintLevel < activeQ.hints.length && !submitted && (
                    <button
                      type="button"
                      onClick={() => setHintLevel((h) => h + 1)}
                      className="inline-flex items-center gap-1.5 text-xs text-[var(--warn)] hover:underline cursor-pointer"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      Show Hint ({hintLevel + 1}/{activeQ.hints.length})
                    </button>
                  )}
                </div>
                <div className="flex gap-2">
                  {!submitted ? (
                    <button
                      type="button"
                      onClick={handleCheckSingle}
                      className="px-4 py-2 rounded-md bg-[var(--accent)] hover:opacity-90 text-white text-xs font-medium transition cursor-pointer"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-4 py-2 rounded-md bg-[var(--ok)] hover:opacity-90 text-white text-xs font-medium transition cursor-pointer"
                    >
                      Next Problem →
                    </button>
                  )}
                </div>
              </div>

              {activeQ.hints && hintLevel > 0 && !submitted && (
                <div className="space-y-1.5">
                  {activeQ.hints.slice(0, hintLevel).map((h, i) => (
                    <div
                      key={i}
                      className="rounded-md bg-[var(--warn-soft)] border border-[var(--warn-border)] p-2.5 text-xs text-[var(--ink)]"
                    >
                      <span className="font-semibold text-[var(--warn)]">Hint {i + 1}: </span>
                      <MathText text={h} />
                    </div>
                  ))}
                </div>
              )}

              {submitted && (
                <div
                  className={`rounded-md border p-4 space-y-2 text-xs ${
                    submitted.correct
                      ? "border-[var(--ok-border)] bg-[var(--ok-soft)] text-[var(--ink)]"
                      : "border-[var(--err-border)] bg-[var(--err-soft)] text-[var(--ink)]"
                  }`}
                >
                  <div className="font-semibold text-sm flex items-center gap-1.5">
                    {submitted.correct ? (
                      <CheckCircle2 className="w-4 h-4 text-[var(--ok)]" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[var(--err)]" />
                    )}
                    {submitted.message}
                  </div>
                  {activeQ.trapWarning && (
                    <div className="flex items-start gap-2 rounded-md bg-[var(--warn-soft)] border border-[var(--warn-border)] p-2.5 text-[var(--ink)]">
                      <AlertTriangle className="w-4 h-4 shrink-0 text-[var(--warn)] mt-0.5" />
                      <span>
                        <MathText text={activeQ.trapWarning} />
                      </span>
                    </div>
                  )}
                  <div className="space-y-1 text-[var(--ink-soft)] pt-1">
                    {activeQ.fullSolution.map((line, idx) => (
                      <div key={idx}>
                        <MathText text={line} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
          </div>
          {isCalcProblem && (
            <aside className="lg:col-span-5 lg:sticky lg:top-24">
              <ScientificCalculator
                compact
                canInsert={hasNumericField}
                onInsertValue={(val) => setNumericInput(val)}
              />
            </aside>
          )}
        </div>
      ) : null}
    </div>
  );
}
