"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, RotateCcw, X } from "lucide-react";

interface DesmosAnalysisEntry {
  isError?: boolean;
  evaluation?: {
    type: string;
    value: number | number[];
  };
}

interface DesmosBasicCalculator {
  getState: () => unknown;
  setState: (state: unknown, options?: unknown) => void;
  setBlank: (options?: unknown) => void;
  updateSettings: (options: Record<string, unknown>) => void;
  undo: () => void;
  redo: () => void;
  clearHistory: () => void;
  resize: () => void;
  focusFirstExpression: () => void;
  observeEvent: (event: string, cb: () => void) => void;
  unobserveEvent: (event: string) => void;
  destroy: () => void;
  observe?: (prop: string, cb: () => void) => void;
  unobserve?: (prop: string) => void;
  expressionAnalysis?: Record<string, DesmosAnalysisEntry>;
}

interface DesmosGlobal {
  ScientificCalculator: (
    element: HTMLElement,
    options?: Record<string, unknown>
  ) => DesmosBasicCalculator;
}

declare global {
  interface Window {
    Desmos?: DesmosGlobal;
  }
}

const PCHEM_CONSTANTS: Array<{
  id: string;
  base: string;
  sub?: string;
  displayVal: string;
  copyVal: string;
  title: string;
}> = [
  { id: "R", base: "R", displayVal: "8.314", copyVal: "8.314", title: "8.314 J K⁻¹ mol⁻¹" },
  { id: "RL", base: "R", sub: "L", displayVal: "0.08206", copyVal: "0.08206", title: "0.08206 L atm K⁻¹ mol⁻¹" },
  { id: "F", base: "F", displayVal: "96485", copyVal: "96485", title: "96485 C mol⁻¹" },
  { id: "RTF", base: "RT/F", displayVal: "0.0257", copyVal: "0.0257", title: "0.0257 V at 298 K" },
  { id: "kB", base: "k", sub: "B", displayVal: "1.381×10⁻²³", copyVal: "1.381*10^-23", title: "1.381×10⁻²³ J K⁻¹" },
  { id: "NA", base: "N", sub: "A", displayVal: "6.022×10²³", copyVal: "6.022*10^23", title: "6.022×10²³ mol⁻¹" },
  { id: "h", base: "h", displayVal: "6.626×10⁻³⁴", copyVal: "6.626*10^-34", title: "6.626×10⁻³⁴ J s" },
];

let desmosLoaderPromise: Promise<DesmosGlobal> | null = null;

function loadDesmosApi(): Promise<DesmosGlobal> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Browser only"));
  }
  if (window.Desmos?.ScientificCalculator) {
    return Promise.resolve(window.Desmos);
  }
  if (!desmosLoaderPromise) {
    desmosLoaderPromise = new Promise<DesmosGlobal>((resolve, reject) => {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[data-desmos-api="true"]'
      );
      if (existing) {
        existing.addEventListener("load", () => {
          if (window.Desmos?.ScientificCalculator) resolve(window.Desmos);
          else reject(new Error("Desmos API unavailable"));
        });
        existing.addEventListener("error", () => {
          desmosLoaderPromise = null;
          reject(new Error("Could not load Desmos Scientific API"));
        });
        return;
      }

      const script = document.createElement("script");
      script.src = "/api/desmos";
      script.async = true;
      script.dataset.desmosApi = "true";
      script.onload = () => {
        if (window.Desmos?.ScientificCalculator) {
          resolve(window.Desmos);
        } else {
          desmosLoaderPromise = null;
          reject(new Error("Desmos API did not initialize"));
        }
      };
      script.onerror = () => {
        desmosLoaderPromise = null;
        reject(new Error("Failed to load /api/desmos (check DESMOS_API_KEY)"));
      };
      document.head.appendChild(script);
    });
  }
  return desmosLoaderPromise;
}

function formatNumericValue(val: number): string {
  if (Object.is(val, -0) || Math.abs(val) < 1e-14) return "0";
  const abs = Math.abs(val);
  if (abs >= 1e6 || abs < 1e-4) {
    return val.toExponential(5).replace(/\.?0+e/, "e");
  }
  return Number(val.toPrecision(8)).toString();
}

function normalizeDesmosNumberText(raw: string): string | null {
  const normalized = raw
    .replace(/^=\s*/, "")
    .replace(/−/g, "-")
    .replace(/×10/g, "e")
    .replace(/,/g, "")
    .replace(/\s+/g, "");
  if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(normalized)) {
    return normalized;
  }
  return null;
}

function extractEvaluationFromDom(root: HTMLElement): string | null {
  const evalEls = root.querySelectorAll(
    ".dcg-exp-output-container .dcg-basic-expression-value"
  );
  for (let i = evalEls.length - 1; i >= 0; i--) {
    const el = evalEls[i];
    const frac = el.querySelector(".dcg-mq-fraction");
    if (frac) {
      const numRaw = frac.querySelector(".dcg-mq-numerator")?.textContent ?? "";
      const denRaw = frac.querySelector(".dcg-mq-denominator")?.textContent ?? "";
      const numStr = normalizeDesmosNumberText(numRaw);
      const denStr = normalizeDesmosNumberText(denRaw);
      if (numStr && denStr && Number(denStr) !== 0) {
        const prefixMinus = (el.textContent ?? "").trim().startsWith("=-") ||
          (el.textContent ?? "").trim().startsWith("=−")
          ? -1
          : 1;
        return formatNumericValue((prefixMinus * Number(numStr)) / Number(denStr));
      }
    }
    const rootBlock = el.querySelector(".dcg-mq-root-block") ?? el;
    const val = normalizeDesmosNumberText(rootBlock.textContent ?? "");
    if (val) return val;
  }
  return null;
}

interface ScientificCalculatorProps {
  onClose?: () => void;
  onInsertValue?: (val: string) => void;
  canInsert?: boolean;
  compact?: boolean;
}

export function ScientificCalculator({
  onClose,
  onInsertValue,
  canInsert = false,
  compact = false,
}: ScientificCalculatorProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const calcRef = useRef<DesmosBasicCalculator | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [latestValue, setLatestValue] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let instance: DesmosBasicCalculator | null = null;
    let themeObserver: MutationObserver | null = null;

    const readLatest = () => {
      if (cancelled || !instance || !hostRef.current) return;
      // 1. Prefer API expressionAnalysis if exposed
      if (instance.expressionAnalysis) {
        const entries = Object.values(instance.expressionAnalysis);
        for (let i = entries.length - 1; i >= 0; i--) {
          const ev = entries[i]?.evaluation;
          if (ev && typeof ev.value === "number" && Number.isFinite(ev.value)) {
            setLatestValue(formatNumericValue(ev.value));
            return;
          }
        }
      }
      // 2. Fallback: read rendered Desmos evaluation text from widget DOM
      const domVal = extractEvaluationFromDom(hostRef.current);
      setLatestValue(domVal);
    };

    loadDesmosApi()
      .then((Desmos) => {
        if (cancelled || !hostRef.current) return;
        const isDark = document.documentElement.classList.contains("dark");
        instance = Desmos.ScientificCalculator(hostRef.current, {
          autosize: true,
          fontSize: compact ? 14 : 15,
          degreeMode: false,
          settingsMenu: true,
          links: false,
          decimalToFraction: true,
          functionDefinition: true,
          allowComplex: true,
          invertedColors: isDark,
        });
        calcRef.current = instance;
        setStatus("ready");

        instance.observeEvent("change", () => {
          setTimeout(readLatest, 60);
        });
        instance.observe?.("expressionAnalysis", readLatest);

        themeObserver = new MutationObserver(() => {
          const nowDark = document.documentElement.classList.contains("dark");
          instance?.updateSettings({ invertedColors: nowDark });
        });
        themeObserver.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["class"],
        });
      })
      .catch((err) => {
        if (cancelled) return;
        setStatus("error");
        setErrorMsg(
          err instanceof Error
            ? err.message
            : "Unable to initialize Desmos Scientific Calculator."
        );
      });

    return () => {
      cancelled = true;
      themeObserver?.disconnect();
      if (instance) {
        try {
          instance.destroy();
        } catch {
          // ignore cleanup errors on rapid unmount
        }
      }
      calcRef.current = null;
    };
  }, [compact]);

  const handleCopyConstant = (label: string, val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedKey(label);
    setTimeout(() => setCopiedKey((prev) => (prev === label ? null : prev)), 1300);
  };

  return (
    <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] shadow-sm overflow-hidden w-full text-[var(--ink)]">
      {/* Compact integration bar for Clear / Insert Answer / Close */}
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-[var(--border)] bg-[var(--surface-alt)]">
        <span className="text-[11px] font-medium text-[var(--ink-soft)]">
          Desmos Scientific Calculator
        </span>
        <div className="flex items-center gap-1.5">
          {canInsert && onInsertValue && latestValue && (
            <button
              type="button"
              onClick={() => onInsertValue(latestValue)}
              className="px-2 py-0.5 rounded bg-[var(--accent)] hover:opacity-90 text-white text-[11px] font-mono font-medium cursor-pointer"
              title={`Insert ${latestValue} into answer input`}
            >
              Use {latestValue}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              calcRef.current?.setBlank();
              setLatestValue(null);
            }}
            disabled={status !== "ready"}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[11px] text-[var(--ink-soft)] disabled:opacity-40 cursor-pointer"
            title="Reset calculator worksheet"
          >
            <RotateCcw className="w-3 h-3" />
            Clear
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close calculator"
              className="p-1 rounded hover:bg-[var(--border)] text-[var(--muted)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Official Desmos.ScientificCalculator Embed */}
      <div className="relative bg-[var(--surface)]">
        {status === "loading" && (
          <div className="absolute inset-0 flex items-center justify-center bg-[var(--surface)] text-xs text-[var(--muted)] z-10">
            Loading Desmos Scientific Calculator…
          </div>
        )}
        {status === "error" && (
          <div className="p-4 bg-[var(--surface)] text-xs text-[var(--err)] space-y-1">
            <div className="font-semibold">Desmos calculator failed to load</div>
            <div className="text-[var(--muted)]">{errorMsg}</div>
          </div>
        )}
        <div
          ref={hostRef}
          className="w-full"
          style={{ height: compact ? "420px" : "470px" }}
        />
      </div>

      {/* Click-to-copy PChem Constants helper bar */}
      <div className="px-2.5 py-1.5 border-t border-[var(--border)] bg-[var(--surface-alt)] flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--muted)] mr-0.5">
          Copy:
        </span>
        {PCHEM_CONSTANTS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => handleCopyConstant(c.id, c.copyVal)}
            title={`${c.title} (click to copy ${c.copyVal})`}
            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[10px] font-mono text-[var(--ink-soft)] cursor-pointer"
          >
            {copiedKey === c.id ? (
              <Check className="w-2.5 h-2.5 text-[var(--ok)]" />
            ) : (
              <Copy className="w-2.5 h-2.5 text-[var(--muted)]" />
            )}
            <span>
              {c.base}
              {c.sub && <sub>{c.sub}</sub>}={c.displayVal}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
