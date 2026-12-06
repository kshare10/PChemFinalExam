"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Clock, Flag, Play, RotateCcw } from "lucide-react";
import { ALL_QUESTIONS } from "@/data/questions";
import { MODULES } from "@/data/modules";
import { MockResult, ModuleId, QuestionItem } from "@/types/curriculum";
import { MathText } from "@/components/MathText";
import { ScientificCalculator } from "@/components/ScientificCalculator";
import { checkNumericTarget } from "@/lib/progress";

interface MockExamModeProps {
  onCompleteMock: (result: MockResult, wrongQuestions: QuestionItem[], rightQuestions: QuestionItem[]) => void;
  onRegisterCalcInsert?: (fn: ((val: string) => void) | null) => void;
}

export function MockExamMode({
  onCompleteMock,
  onRegisterCalcInsert,
}: MockExamModeProps) {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [currIdx, setCurrIdx] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [numAnswers, setNumAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [seed, setSeed] = useState(1);

  const examQuestions = useMemo(() => {
    void seed;
    const singlePool = ALL_QUESTIONS.filter((q) => !q.steps || q.steps.length === 0);
    const byMod = (id: ModuleId, count: number) => {
      const list = singlePool.filter((q) => q.moduleId === id);
      const copy = [...list].sort(() => Math.random() - 0.5);
      return copy.slice(0, count);
    };
    return [
      ...byMod("gases-ktg", 4),
      ...byMod("thermodynamics", 4),
      ...byMod("electrolytes-electrochem", 4),
      ...byMod("kinetics", 4),
    ];
  }, [seed]);

  useEffect(() => {
    if (!started || finished) return;
    const timer = setInterval(() => setSecondsElapsed((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [started, finished]);

  const currentQuestion = examQuestions[currIdx];
  const activeNumericId = started && !finished && currentQuestion?.numericTarget ? currentQuestion.id : null;

  useEffect(() => {
    if (!onRegisterCalcInsert) return;
    if (activeNumericId) {
      onRegisterCalcInsert((val: string) =>
        setNumAnswers((a) => ({ ...a, [activeNumericId]: val }))
      );
    } else {
      onRegisterCalcInsert(null);
    }
    return () => onRegisterCalcInsert(null);
  }, [activeNumericId, onRegisterCalcInsert]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  };

  const evaluateExam = () => {
    const byModule: Record<ModuleId, { correct: number; total: number }> = {
      "gases-ktg": { correct: 0, total: 0 },
      thermodynamics: { correct: 0, total: 0 },
      "electrolytes-electrochem": { correct: 0, total: 0 },
      kinetics: { correct: 0, total: 0 },
    };
    const wrong: QuestionItem[] = [];
    const right: QuestionItem[] = [];
    let score = 0;

    for (const q of examQuestions) {
      byModule[q.moduleId].total += 1;
      let isRight = false;
      if (q.options && q.correctIndex !== undefined) {
        isRight = mcqAnswers[q.id] === q.correctIndex;
      } else if (q.numericTarget) {
        const res = checkNumericTarget(numAnswers[q.id] ?? "", q.numericTarget);
        isRight = res.correct;
      }
      if (isRight) {
        score += 1;
        byModule[q.moduleId].correct += 1;
        right.push(q);
      } else {
        wrong.push(q);
      }
    }

    const result: MockResult = {
      id: `mock-${Date.now()}`,
      date: Date.now(),
      score,
      total: examQuestions.length,
      timeSeconds: secondsElapsed,
      byModule,
    };
    setFinished(true);
    onCompleteMock(result, wrong, right);
  };

  const handleRestart = () => {
    setStarted(true);
    setFinished(false);
    setSecondsElapsed(0);
    setCurrIdx(0);
    setMcqAnswers({});
    setNumAnswers({});
    setFlagged({});
    setSeed((s) => s + 1);
  };

  if (!started) {
    return (
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 max-w-2xl mx-auto space-y-4">
        <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
          Simulated Assessment · 16 Questions
        </div>
        <h2 className="font-editorial text-2xl font-semibold text-[var(--ink)]">
          CHEM 300 Timed Mock Final Exam
        </h2>
        <p className="text-sm text-[var(--ink-soft)] leading-relaxed">
          Samples 4 questions from each unit (Gases &amp; KTG, Thermodynamics, Electrolytes &amp; Electrochemistry,
          and Chemical Kinetics) without hints during testing. Any missed items are automatically queued for
          spaced-repetition review afterward.
        </p>
        <button
          type="button"
          onClick={() => setStarted(true)}
          className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] hover:opacity-90 text-white font-medium px-5 py-2.5 text-sm transition cursor-pointer"
        >
          <Play className="w-4 h-4" />
          Begin Timed Mock Exam
        </button>
      </div>
    );
  }

  if (finished) {
    let score = 0;
    const perMod: Record<ModuleId, { c: number; t: number }> = {
      "gases-ktg": { c: 0, t: 0 },
      thermodynamics: { c: 0, t: 0 },
      "electrolytes-electrochem": { c: 0, t: 0 },
      kinetics: { c: 0, t: 0 },
    };
    const outcomes = examQuestions.map((q) => {
      perMod[q.moduleId].t += 1;
      const ok = q.options
        ? mcqAnswers[q.id] === q.correctIndex
        : q.numericTarget
        ? checkNumericTarget(numAnswers[q.id] ?? "", q.numericTarget).correct
        : false;
      if (ok) {
        score += 1;
        perMod[q.moduleId].c += 1;
      }
      return { q, ok };
    });

    const pct = Math.round((score / examQuestions.length) * 100);

    return (
      <div className="space-y-5 max-w-4xl mx-auto">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
              Exam Summary · Time {formatTime(secondsElapsed)}
            </div>
            <h2 className="font-editorial text-2xl font-semibold text-[var(--ink)] mt-1">
              Score: {score} / {examQuestions.length} ({pct}%)
            </h2>
            <p className="text-xs text-[var(--muted)] mt-1">
              {pct >= 80
                ? "Strong exam readiness across all four course units."
                : "Missed items have been added to your Spaced Review Queue."}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface-alt)] hover:border-[var(--accent)] text-[var(--ink)] font-medium px-4 py-2 text-xs transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Generate New Mock Exam
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {MODULES.map((m) => (
            <div key={m.id} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5">
              <div className="text-xs text-[var(--muted)]">{m.title}</div>
              <div className="text-lg font-mono font-semibold text-[var(--ink)] mt-0.5">
                {perMod[m.id].c} / {perMod[m.id].t}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          {outcomes.map(({ q, ok }, idx) => (
            <div
              key={q.id}
              className={`rounded-lg border p-4 space-y-2 text-xs ${
                ok
                  ? "border-[var(--ok-border)] bg-[var(--ok-soft)]"
                  : "border-[var(--err-border)] bg-[var(--err-soft)]"
              }`}
            >
              <div className="flex justify-between font-semibold text-sm text-[var(--ink)]">
                <span>
                  Q{idx + 1}. <MathText text={q.title} /> (§ {q.sectionId})
                </span>
                <span className={ok ? "text-[var(--ok)]" : "text-[var(--err)]"}>
                  {ok ? "✓ Correct" : "✗ Missed"}
                </span>
              </div>
              <p className="text-[var(--ink-soft)]">
                <MathText text={q.prompt} />
              </p>
              <div className="text-[var(--muted)] space-y-1">
                {q.fullSolution.map((s, i) => (
                  <div key={i}>
                    <MathText text={s} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const q = currentQuestion;
  const isCalcQuestion = Boolean(q?.numericTarget);

  return (
    <div className={`space-y-4 mx-auto ${isCalcQuestion ? "max-w-6xl" : "max-w-4xl"}`}>
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[var(--ink)]">
            <Clock className="w-4 h-4 text-[var(--accent)]" />
            {formatTime(secondsElapsed)}
          </span>
          <span className="text-xs text-[var(--muted)]">
            Question {currIdx + 1} of {examQuestions.length}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFlagged((f) => ({ ...f, [q.id]: !f[q.id] }))}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs border cursor-pointer ${
              flagged[q.id]
                ? "border-[var(--warn)] bg-[var(--warn-soft)] text-[var(--warn)] font-medium"
                : "border-[var(--border)] text-[var(--muted)]"
            }`}
          >
            <Flag className="w-3.5 h-3.5" />
            Flag
          </button>
          <button
            type="button"
            onClick={evaluateExam}
            className="px-4 py-1.5 rounded-md bg-[var(--ok)] hover:opacity-90 text-white text-xs font-medium cursor-pointer"
          >
            Submit Exam
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {examQuestions.map((item, idx) => {
          const answered =
            item.options !== undefined
              ? mcqAnswers[item.id] !== undefined
              : Boolean((numAnswers[item.id] ?? "").trim());
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrIdx(idx)}
              className={`w-8 h-8 rounded-md text-xs font-mono border transition cursor-pointer ${
                idx === currIdx
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white font-semibold"
                  : flagged[item.id]
                  ? "border-[var(--warn)] bg-[var(--warn-soft)] text-[var(--warn)]"
                  : answered
                  ? "border-[var(--ok-border)] bg-[var(--ok-soft)] text-[var(--ok)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]"
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div className={isCalcQuestion ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" : ""}>
      <div className={`${isCalcQuestion ? "lg:col-span-7" : ""} rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-4`}>
        <div className="text-xs font-mono text-[var(--accent)]">
          § {q.sectionId} · {q.source}
        </div>
        <h3 className="font-editorial text-xl font-semibold text-[var(--ink)]"><MathText text={q.title} /></h3>
        <p className="text-sm sm:text-base text-[var(--ink-soft)]">
          <MathText text={q.prompt} />
        </p>

        {q.options ? (
          <div className="space-y-2">
            {q.options.map((opt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setMcqAnswers((a) => ({ ...a, [q.id]: i }))}
                className={`w-full text-left rounded-md border p-3.5 text-sm transition cursor-pointer ${
                  mcqAnswers[q.id] === i
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]"
                    : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--ink-soft)] hover:border-[var(--border-strong)]"
                }`}
              >
                <span className="font-mono text-xs text-[var(--muted)] mr-2">
                  {String.fromCharCode(65 + i)}.
                </span>
                <MathText text={opt} />
              </button>
            ))}
          </div>
        ) : q.numericTarget ? (
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={numAnswers[q.id] ?? ""}
              onChange={(e) => setNumAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
              placeholder={`Enter value (${q.numericTarget.unit})`}
              className="flex-1 rounded-md border border-[var(--border-strong)] bg-[var(--surface-alt)] px-3.5 py-2.5 text-sm font-mono text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
            />
            <span className="text-xs font-mono text-[var(--muted)]">{q.numericTarget.unit}</span>
          </div>
        ) : null}

        <div className="flex justify-between pt-2">
          <button
            type="button"
            disabled={currIdx === 0}
            onClick={() => setCurrIdx((i) => Math.max(0, i - 1))}
            className="px-3.5 py-2 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] disabled:opacity-40 text-xs text-[var(--ink)] cursor-pointer"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() =>
              currIdx < examQuestions.length - 1 ? setCurrIdx((i) => i + 1) : evaluateExam()
            }
            className="px-4 py-2 rounded-md bg-[var(--accent)] hover:opacity-90 text-white font-medium text-xs cursor-pointer"
          >
            {currIdx < examQuestions.length - 1 ? "Next →" : "Finish & Grade"}
          </button>
        </div>
      </div>
      {isCalcQuestion && (
        <aside className="lg:col-span-5 lg:sticky lg:top-24">
          <ScientificCalculator
            compact
            canInsert
            onInsertValue={(val) =>
              setNumAnswers((a) => ({ ...a, [q.id]: val }))
            }
          />
        </aside>
      )}
      </div>
    </div>
  );
}
