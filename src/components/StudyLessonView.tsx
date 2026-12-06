"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertTriangle, HelpCircle, ChevronRight } from "lucide-react";
import { ModuleMeta, SectionContent, UserProgress } from "@/types/curriculum";
import { MathBlock, MathText } from "@/components/MathText";
import { GasRealBarometricSim } from "@/components/sims/GasRealBarometricSim";
import { ThermoPVCarnotGibbsSim } from "@/components/sims/ThermoPVCarnotGibbsSim";
import { ElectroLabSim } from "@/components/sims/ElectroLabSim";
import { KineticsLabSim } from "@/components/sims/KineticsLabSim";

interface StudyLessonViewProps {
  moduleMeta: ModuleMeta;
  sections: SectionContent[];
  progress: UserProgress;
  onMarkSectionRead: (sectionId: string) => void;
  onMasterCheckpoint: (checkpointId: string) => void;
  onExploreSim: (simId: string) => void;
  onStartModuleDrill: (moduleId: ModuleMeta["id"]) => void;
}

export function StudyLessonView({
  moduleMeta,
  sections,
  progress,
  onMarkSectionRead,
  onMasterCheckpoint,
  onExploreSim,
  onStartModuleDrill,
}: StudyLessonViewProps) {
  const [selectedId, setSelectedId] = useState(sections[0]?.id ?? "");
  const [revealedCheckpoints, setRevealedCheckpoints] = useState<Record<string, boolean>>({});

  const active = sections.find((s) => s.id === selectedId) ?? sections[0];
  if (!active) return null;

  const isRead = progress.readSections.includes(active.id);
  const activeIdx = sections.findIndex((s) => s.id === active.id);
  const nextSection = activeIdx >= 0 && activeIdx < sections.length - 1 ? sections[activeIdx + 1] : null;

  const renderSimulator = () => {
    if (!active.simulatorId) return null;
    switch (active.simulatorId) {
      case "gas-vdw":
        return <GasRealBarometricSim initialTab="vdw" onExplore={() => onExploreSim("gas-vdw")} />;
      case "barometric":
        return <GasRealBarometricSim initialTab="barometric" onExplore={() => onExploreSim("barometric")} />;
      case "pv-work":
        return <ThermoPVCarnotGibbsSim initialTab="pv" onExplore={() => onExploreSim("pv-work")} />;
      case "carnot":
        return <ThermoPVCarnotGibbsSim initialTab="carnot" onExplore={() => onExploreSim("carnot")} />;
      case "gibbs":
        return <ThermoPVCarnotGibbsSim initialTab="gibbs" onExplore={() => onExploreSim("gibbs")} />;
      case "debye-huckel":
        return <ElectroLabSim initialTab="dh" onExplore={() => onExploreSim("debye-huckel")} />;
      case "galvanic":
        return <ElectroLabSim initialTab="galvanic" onExplore={() => onExploreSim("galvanic")} />;
      case "kinetics-orders":
        return <KineticsLabSim initialTab="orders" onExplore={() => onExploreSim("kinetics-orders")} />;
      case "arrhenius-eyring":
        return <KineticsLabSim initialTab="arrhenius" onExplore={() => onExploreSim("arrhenius-eyring")} />;
      case "michaelis-menten":
        return <KineticsLabSim initialTab="mm" onExplore={() => onExploreSim("michaelis-menten")} />;
      default:
        return null;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Sidebar: Section Table of Contents */}
      <aside className="lg:col-span-4 xl:col-span-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 space-y-4 lg:sticky lg:top-24">
        <div className="border-b border-[var(--border)] pb-3 space-y-1">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
            {moduleMeta.chapters}
          </div>
          <h2 className="font-editorial text-lg font-semibold text-[var(--ink)]">{moduleMeta.title}</h2>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            <MathText text={moduleMeta.bigIdea} />
          </p>
        </div>

        <nav className="space-y-1">
          {sections.map((sec) => {
            const done = progress.readSections.includes(sec.id);
            const isCurr = sec.id === active.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSelectedId(sec.id)}
                className={`w-full text-left flex items-center justify-between gap-2 px-2.5 py-2 rounded-md text-xs transition cursor-pointer ${
                  isCurr
                    ? "bg-[var(--accent-soft)] text-[var(--accent)] font-semibold border border-[var(--accent-border)]"
                    : "text-[var(--ink-soft)] hover:bg-[var(--surface-alt)] border border-transparent"
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-[11px] shrink-0 text-[var(--muted)]">
                    {sec.id === "15.E" ? "Enz." : sec.id}
                  </span>
                  <span className="truncate"><MathText text={sec.title} /></span>
                </span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-[var(--ok)] shrink-0" />}
              </button>
            );
          })}
        </nav>

        <div className="pt-2 border-t border-[var(--border)]">
          <button
            type="button"
            onClick={() => onStartModuleDrill(moduleMeta.id)}
            className="w-full rounded-md border border-[var(--accent)] bg-[var(--accent)] hover:opacity-90 text-white font-medium px-3 py-2 text-xs transition cursor-pointer"
          >
            Practice {moduleMeta.title} Problems →
          </button>
        </div>
      </aside>

      {/* Right Reading Column */}
      <article className="lg:col-span-8 xl:col-span-9 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 space-y-7">
        <header className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] pb-4">
          <div>
            <div className="text-xs font-mono text-[var(--muted)]">
              Chapter {active.chapter} · Section {active.id === "15.E" ? "Enzyme Kinetics Handout" : active.id}
            </div>
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--ink)] mt-1">
              <MathText text={active.title} />
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onMarkSectionRead(active.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium border transition cursor-pointer ${
              isRead
                ? "border-[var(--ok-border)] bg-[var(--ok-soft)] text-[var(--ok)]"
                : "border-[var(--border-strong)] bg-[var(--surface-alt)] text-[var(--ink)] hover:border-[var(--accent)]"
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isRead ? "Reviewed" : "Mark Section Reviewed"}
          </button>
        </header>

        {/* Core Idea */}
        <div className="border-l-2 border-[var(--accent)] pl-4 py-0.5 space-y-1">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)]">
            Key Principle
          </div>
          <p className="text-sm sm:text-base text-[var(--ink)] leading-relaxed">
            <MathText text={active.coreIdea} />
          </p>
        </div>

        {/* Key Bullets */}
        <ul className="space-y-2.5 text-sm text-[var(--ink-soft)] leading-relaxed">
          {active.keyBullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="mt-2 h-1 w-1 rounded-full bg-[var(--muted)] shrink-0" />
              <span>
                <MathText text={b} />
              </span>
            </li>
          ))}
        </ul>

        {/* Equations */}
        {active.equations.length > 0 && (
          <section className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--muted)] border-b border-[var(--border)] pb-1.5">
              Core Equations & Variable Keys
            </h4>
            {active.equations.map((eq) => (
              <div
                key={eq.id}
                className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[var(--ink)] text-sm"><MathText text={eq.title} /></span>
                  {eq.eqNumber && (
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)]">
                      {eq.eqNumber}
                    </span>
                  )}
                </div>
                <div className="overflow-x-auto py-1 text-[var(--ink)]">
                  <MathBlock latex={eq.latex} display />
                </div>
                <p className="text-xs text-[var(--ink-soft)]">
                  <span className="font-semibold text-[var(--ink)]">When to use: </span>
                  <MathText text={eq.whenToUse} />
                </p>
                {eq.variables.length > 0 && (
                  <div className="overflow-x-auto bg-[var(--surface)] rounded border border-[var(--border)] px-3 py-1">
                    <table className="w-full text-xs text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[var(--border)] text-[var(--muted)]">
                          <th className="py-1.5 pr-3 font-medium">Symbol</th>
                          <th className="py-1.5 pr-3 font-medium">Meaning</th>
                          <th className="py-1.5 font-medium">Unit</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {eq.variables.map((v, idx) => (
                          <tr key={idx}>
                            <td className="py-1.5 pr-3 font-mono text-[var(--accent)]"><MathText text={v.symbol} /></td>
                            <td className="py-1.5 pr-3 text-[var(--ink-soft)]"><MathText text={v.meaning} /></td>
                            <td className="py-1.5 font-mono text-[var(--muted)]"><MathText text={v.unit} /></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {eq.pitfall && (
                  <div className="flex items-start gap-2 rounded-md bg-[var(--warn-soft)] border border-[var(--warn-border)] p-2.5 text-xs text-[var(--warn)]">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      <MathText text={eq.pitfall} />
                    </span>
                  </div>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Interactive Simulator if attached */}
        {renderSimulator()}

        {/* Reference Tables */}
        {active.tables && active.tables.length > 0 && (
          <section className="space-y-4">
            {active.tables.map((tbl, idx) => (
              <div key={idx} className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-4">
                <h4 className="text-sm font-semibold text-[var(--ink)] mb-2"><MathText text={tbl.title} /></h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--border-strong)] text-[var(--muted)]">
                        {tbl.headers.map((h, i) => (
                          <th key={i} className="py-1.5 pr-4 font-medium">
                            <MathText text={h} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {tbl.rows.map((r, rIdx) => (
                        <tr key={rIdx}>
                          {r.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-1.5 pr-4 ${
                                cIdx === 0 ? "font-medium text-[var(--ink)]" : "text-[var(--ink-soft)] font-mono"
                              }`}
                            >
                              <MathText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Worked Examples */}
        {active.workedExamples && active.workedExamples.length > 0 && (
          <section className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[var(--muted)] border-b border-[var(--border)] pb-1.5">
              Worked Textbook Examples
            </h4>
            {active.workedExamples.map((ex) => (
              <div
                key={ex.id}
                className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--ink)]"><MathText text={ex.title} /></span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)]">
                    {ex.label}
                  </span>
                </div>
                <p className="text-xs text-[var(--muted)]">
                  <MathText text={ex.given} />
                </p>
                <ol className="list-decimal list-inside space-y-1 text-xs text-[var(--ink-soft)]">
                  {ex.steps.map((st, idx) => (
                    <li key={idx}>
                      <MathText text={st} />
                    </li>
                  ))}
                </ol>
                <div className="text-xs font-mono font-semibold text-[var(--accent)] pt-1">
                  Answer: <MathText text={ex.answer} />
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Traps */}
        {active.traps && active.traps.length > 0 && (
          <div className="space-y-2">
            {active.traps.map((t, idx) => (
              <div
                key={idx}
                className="rounded-md border border-[var(--warn-border)] bg-[var(--warn-soft)] p-3 text-xs text-[var(--ink)] space-y-1"
              >
                <div className="font-semibold text-[var(--warn)]">Common Pitfall: <MathText text={t.trap} /></div>
                <div className="text-[var(--ink-soft)]">
                  Correction: <MathText text={t.fix} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Active Recall Checkpoints */}
        <section className="space-y-3 pt-4 border-t border-[var(--border)]">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--ok)]">
            <HelpCircle className="w-3.5 h-3.5" />
            Self-Test Retrieval Check (Attempt before revealing)
          </div>
          {active.checkpoints.map((cp) => {
            const revealed = revealedCheckpoints[cp.id];
            const mastered = progress.masteredCheckpoints.includes(cp.id);
            return (
              <div
                key={cp.id}
                className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] p-4 space-y-2.5"
              >
                <div className="text-sm font-medium text-[var(--ink)]">
                  <MathText text={cp.question} />
                </div>
                {!revealed ? (
                  <button
                    type="button"
                    onClick={() => {
                      setRevealedCheckpoints((prev) => ({ ...prev, [cp.id]: true }));
                      onMasterCheckpoint(cp.id);
                    }}
                    className="px-3 py-1.5 rounded-md bg-[var(--surface)] hover:border-[var(--accent)] border border-[var(--border-strong)] text-xs font-medium text-[var(--ink)] transition cursor-pointer"
                  >
                    Show Answer & Check Off
                  </button>
                ) : (
                  <div className="space-y-1.5 rounded-md bg-[var(--ok-soft)] border border-[var(--ok-border)] p-3 text-xs">
                    <div className="text-[var(--ink)] font-medium">
                      <MathText text={cp.answer} />
                    </div>
                    <div className="text-[var(--muted)]">
                      Why it matters: <MathText text={cp.whyItMatters} />
                    </div>
                    {mastered && (
                      <div className="text-[11px] font-mono text-[var(--ok)]">✓ Recall Logged</div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {/* Next Section Footer */}
        {nextSection && (
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => {
                onMarkSectionRead(active.id);
                setSelectedId(nextSection.id);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface-alt)] hover:border-[var(--accent)] text-xs font-medium text-[var(--ink)] transition cursor-pointer"
            >
              Mark Reviewed & Continue: {nextSection.id} {nextSection.title}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </article>
    </div>
  );
}
