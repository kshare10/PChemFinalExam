"use client";

import React, { useMemo, useState } from "react";
import { Search, AlertTriangle } from "lucide-react";
import { ALL_SECTIONS } from "@/data/curriculum";
import { COURSE_CONSTANTS, MODULES } from "@/data/modules";
import { ModuleId } from "@/types/curriculum";
import { MathBlock, MathText } from "@/components/MathText";

export function FormulaVault() {
  const [query, setQuery] = useState("");
  const [modFilter, setModFilter] = useState<ModuleId | "all">("all");

  const equations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_SECTIONS.flatMap((sec) =>
      sec.equations.map((eq) => ({
        ...eq,
        sectionId: sec.id,
        moduleId: sec.moduleId,
        sectionTitle: sec.title,
      }))
    ).filter((item) => {
      if (modFilter !== "all" && item.moduleId !== modFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.whenToUse.toLowerCase().includes(q) ||
        item.sectionId.toLowerCase().includes(q) ||
        item.variables.some(
          (v) =>
            v.symbol.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q)
        )
      );
    });
  }, [query, modFilter]);

  return (
    <div className="space-y-6">
      {/* Constants Reference Table */}
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
        <h2 className="font-editorial text-xl font-semibold text-[var(--ink)]">
          Physical Constants &amp; Unit Conversions
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-strong)] text-[var(--muted)]">
                <th className="py-2 pr-4 font-medium">Symbol</th>
                <th className="py-2 pr-4 font-medium">Quantity</th>
                <th className="py-2 font-medium">Value / Units</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {COURSE_CONSTANTS.map((c) => (
                <tr key={c.symbol}>
                  <td className="py-2 pr-4 font-mono font-semibold text-[var(--accent)]"><MathText text={c.symbol} /></td>
                  <td className="py-2 pr-4 text-[var(--ink-soft)]"><MathText text={c.meaning} /></td>
                  <td className="py-2 font-mono text-[var(--ink)]"><MathText text={c.value} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Filter + Search */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter formulas by name, symbol (γ±, ΔG), or section..."
            className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--surface)] pl-9 pr-3 py-2 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setModFilter("all")}
            className={`px-3 py-1.5 rounded-md border cursor-pointer ${
              modFilter === "all"
                ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--surface)] font-medium"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]"
            }`}
          >
            All ({equations.length})
          </button>
          {MODULES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModFilter(m.id)}
              className={`px-3 py-1.5 rounded-md border cursor-pointer ${
                modFilter === m.id
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--surface)] font-medium"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]"
              }`}
            >
              {m.title}
            </button>
          ))}
        </div>
      </div>

      {/* Equation Reference List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {equations.map((eq) => (
          <div
            key={eq.id}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2">
              <span className="font-semibold text-[var(--ink)] text-sm"><MathText text={eq.title} /></span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--muted)]">
                § {eq.sectionId} {eq.eqNumber ? `· ${eq.eqNumber}` : ""}
              </span>
            </div>
            <div className="overflow-x-auto text-[var(--ink)] py-1">
              <MathBlock latex={eq.latex} display />
            </div>
            <p className="text-xs text-[var(--ink-soft)]">
              <MathText text={eq.whenToUse} />
            </p>
            {eq.pitfall && (
              <div className="flex items-start gap-1.5 text-xs text-[var(--warn)] bg-[var(--warn-soft)] border border-[var(--warn-border)] rounded-md p-2">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>
                  <MathText text={eq.pitfall} />
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
