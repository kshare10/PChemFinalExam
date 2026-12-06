"use client";

import React, { useMemo, useState } from "react";
import { MathText } from "@/components/MathText";

export function KineticsLabSim({
  initialTab = "orders",
  onExplore,
}: {
  initialTab?: "orders" | "arrhenius" | "mm";
  onExplore?: () => void;
}) {
  const [tab, setTab] = useState<"orders" | "arrhenius" | "mm">(initialTab);
  const [trueOrder, setTrueOrder] = useState<0 | 1 | 2>(1);
  const [plotType, setPlotType] = useState<"A" | "lnA" | "invA">("lnA");

  const [Ea, setEa] = useState(65);
  const [tempK, setTempK] = useState(310);
  const [dSddagger, setDSddagger] = useState(-30);

  const [Vmax, setVmax] = useState(80);
  const [Km, setKm] = useState(15);

  const ordersSvg = useMemo(() => {
    const w = 380;
    const h = 185;
    const padL = 44;
    const padB = 24;
    const padT = 14;
    const padR = 14;
    const A0 = 1.0;
    const tMax = 10;
    const k0 = 0.08;
    const k1 = 0.25;
    const k2 = 0.4;

    const ys: number[] = [];
    const ts: number[] = [];
    for (let i = 0; i <= 40; i++) {
      const t = (tMax * i) / 40;
      const A =
        trueOrder === 0
          ? Math.max(0.05, A0 - k0 * t)
          : trueOrder === 1
          ? A0 * Math.exp(-k1 * t)
          : A0 / (1 + k2 * A0 * t);
      const val = plotType === "A" ? A : plotType === "lnA" ? Math.log(A) : 1 / A;
      ts.push(t);
      ys.push(val);
    }
    const yMin = Math.min(...ys);
    const yMax = Math.max(...ys);
    const span = Math.max(0.1, yMax - yMin);

    const pts = ts.map((t, idx) => {
      const x = padL + (t / tMax) * (w - padL - padR);
      const y = h - padB - ((ys[idx] - yMin) / span) * (h - padT - padB);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    const isLinear =
      (trueOrder === 0 && plotType === "A") ||
      (trueOrder === 1 && plotType === "lnA") ||
      (trueOrder === 2 && plotType === "invA");

    return { w, h, padL, padB, path: "M " + pts.join(" L "), isLinear };
  }, [trueOrder, plotType]);

  const R = 8.314;
  const kB = 1.381e-23;
  const hPlanck = 6.626e-34;
  const eNum = Math.E;
  const dHddagger = Ea - (R * tempK) / 1000;
  const dGddagger = dHddagger - (tempK * dSddagger) / 1000;
  const Afactor = eNum * ((kB * tempK) / hPlanck) * Math.exp(dSddagger / R);
  const kRate = Afactor * Math.exp((-Ea * 1000) / (R * tempK));

  const arrhSvg = useMemo(() => {
    const w = 380;
    const h = 185;
    const padL = 44;
    const padB = 24;
    const padT = 14;
    const padR = 14;
    const xMin = 1 / 600;
    const xMax = 1 / 250;
    const evalLnK = (invT: number) => Math.log(Afactor) - (Ea * 1000 * invT) / R;
    const yAtMin = evalLnK(xMin);
    const yAtMax = evalLnK(xMax);
    const yLo = Math.min(yAtMin, yAtMax) - 2;
    const yHi = Math.max(yAtMin, yAtMax) + 2;

    const mapX = (invT: number) => padL + ((invT - xMin) / (xMax - xMin)) * (w - padL - padR);
    const mapY = (lnk: number) => h - padB - ((lnk - yLo) / (yHi - yLo)) * (h - padT - padB);

    const curInvT = 1 / tempK;
    return {
      w,
      h,
      padL,
      padB,
      x1: mapX(xMin),
      y1: mapY(yAtMin),
      x2: mapX(xMax),
      y2: mapY(yAtMax),
      curX: mapX(curInvT),
      curY: mapY(evalLnK(curInvT)),
    };
  }, [Ea, tempK, Afactor]);

  const mmSvg = useMemo(() => {
    const w = 380;
    const h = 185;
    const padL = 44;
    const padB = 24;
    const padT = 14;
    const padR = 14;
    const maxS = 100;
    const maxV = 110;
    const mapX = (s: number) => padL + (s / maxS) * (w - padL - padR);
    const mapY = (v: number) => h - padB - (v / maxV) * (h - padT - padB);

    const pts: string[] = [];
    for (let i = 0; i <= 50; i++) {
      const s = (maxS * i) / 50;
      const v = (Vmax * s) / (Km + s);
      pts.push(`${mapX(s).toFixed(1)},${mapY(v).toFixed(1)}`);
    }
    return {
      w,
      h,
      padL,
      padB,
      path: "M " + pts.join(" L "),
      vmaxY: mapY(Vmax),
      halfVY: mapY(Vmax / 2),
      kmX: mapX(Km),
      zeroY: mapY(0),
      endX: mapX(maxS),
    };
  }, [Vmax, Km]);

  return (
    <div
      className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-4"
      onClick={() => onExplore?.()}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
            Interactive Model · Ch. 15
          </span>
          <h3 className="font-editorial text-lg font-semibold text-[var(--ink)]">
            Kinetics: Diagnostic Plots, Eyring TST & Michaelis–Menten
          </h3>
        </div>
        <div className="flex rounded-md border border-[var(--border)] bg-[var(--surface-alt)] p-0.5 text-xs">
          {(
            [
              ["orders", "Order Plots"],
              ["arrhenius", "Arrhenius & TST"],
              ["mm", "Enzyme M–M"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3 py-1 rounded font-medium transition cursor-pointer ${
                tab === id
                  ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === "orders" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
          <div className="space-y-3">
            <div className="space-y-1.5">
              <div className="text-xs text-[var(--muted)]">1. Choose Reaction&apos;s True Order:</div>
              <div className="flex gap-2 text-xs">
                {([0, 1, 2] as const).map((ord) => (
                  <button
                    key={ord}
                    type="button"
                    onClick={() => setTrueOrder(ord)}
                    className={`px-3 py-1.5 rounded-md border font-medium cursor-pointer ${
                      trueOrder === ord
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                        : "border-[var(--border)] text-[var(--muted)]"
                    }`}
                  >
                    {ord === 0 ? "Zero Order" : ord === 1 ? "First Order" : "Second Order"}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs text-[var(--muted)]">2. Pick Diagnostic Plot (y-axis vs t):</div>
              <div className="flex gap-2 text-xs">
                {(
                  [
                    ["A", "[A] vs t"],
                    ["lnA", "ln[A] vs t"],
                    ["invA", "1/[A] vs t"],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPlotType(id)}
                    className={`px-3 py-1.5 rounded-md border font-mono cursor-pointer ${
                      plotType === id
                        ? "border-[var(--ok)] bg-[var(--ok-soft)] text-[var(--ok)] font-semibold"
                        : "border-[var(--border)] text-[var(--muted)]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-[var(--surface-alt)] p-3 border border-[var(--border)] text-xs space-y-1">
              <div className="font-semibold">
                {ordersSvg.isLinear ? (
                  <span className="text-[var(--ok)]">✓ Linear Diagnostic Match</span>
                ) : (
                  <span className="text-[var(--warn)]">Curved (non-matching plot)</span>
                )}
              </div>
              <div className="text-[var(--muted)]">
                <MathText
                  text={
                    trueOrder === 0
                      ? "Zero order: $[A]$ vs $t$ is linear (slope $= -k$), $t_{1/2} = [A]_0/(2k)$ halves each step."
                      : trueOrder === 1
                      ? "First order: $\\ln[A]$ vs $t$ is linear (slope $= -k$), $t_{1/2} = 0.693/k$ stays constant."
                      : "Second order: $1/[A]$ vs $t$ is linear (slope $= +k$), $t_{1/2} = 1/(k[A]_0)$ doubles each step."
                  }
                />
              </div>
            </div>
          </div>

          <div className="rounded-md bg-[var(--plot-bg)] border border-[var(--border)] p-2">
            <svg viewBox={`0 0 ${ordersSvg.w} ${ordersSvg.h}`} className="w-full h-auto">
              <line x1={ordersSvg.padL} y1={14} x2={ordersSvg.padL} y2={ordersSvg.h - ordersSvg.padB} stroke="var(--plot-axis)" strokeWidth="1" />
              <line x1={ordersSvg.padL} y1={ordersSvg.h - ordersSvg.padB} x2={ordersSvg.w - 14} y2={ordersSvg.h - ordersSvg.padB} stroke="var(--plot-axis)" strokeWidth="1" />
              <path d={ordersSvg.path} fill="none" stroke={ordersSvg.isLinear ? "#15803d" : "#1d4ed8"} strokeWidth="2.5" />
              <text x={ordersSvg.w / 2} y={ordersSvg.h - 5} fill="var(--muted)" fontSize="10" textAnchor="middle">Time t</text>
              <text x={14} y={ordersSvg.h / 2} fill="var(--muted)" fontSize="10" textAnchor="middle" transform={`rotate(-90 14 ${ordersSvg.h / 2})`}>
                {plotType === "A" ? "[A]" : plotType === "lnA" ? "ln[A]" : "1/[A]"}
              </text>
            </svg>
          </div>
        </div>
      )}

      {tab === "arrhenius" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)]">
                <span>Activation Energy E<sub>a</sub></span>
                <span className="font-mono font-semibold text-[var(--ink)]">{Ea} kJ/mol</span>
              </div>
              <input type="range" min={10} max={140} step={2} value={Ea} onChange={(e) => setEa(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
            </div>
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)]">
                <span>Temperature T</span>
                <span className="font-mono font-semibold text-[var(--ink)]">{tempK} K</span>
              </div>
              <input type="range" min={250} max={600} step={5} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="w-full accent-[var(--warn)]" />
            </div>
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)]">
                <span>Activation Entropy ΔS‡</span>
                <span className="font-mono font-semibold text-[var(--ink)]">{dSddagger} J/(K·mol)</span>
              </div>
              <input type="range" min={-100} max={40} step={2} value={dSddagger} onChange={(e) => setDSddagger(Number(e.target.value))} className="w-full accent-[var(--ink)]" />
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-md bg-[var(--surface-alt)] p-2 border border-[var(--border)]">
                <div className="text-[11px] text-[var(--muted)]">ΔH‡ (Ea−RT)</div>
                <div className="text-xs font-mono font-semibold text-[var(--ink)]">{dHddagger.toFixed(1)} kJ</div>
              </div>
              <div className="rounded-md bg-[var(--surface-alt)] p-2 border border-[var(--border)]">
                <div className="text-[11px] text-[var(--muted)]">ΔG‡</div>
                <div className="text-xs font-mono font-semibold text-[var(--warn)]">{dGddagger.toFixed(1)} kJ</div>
              </div>
              <div className="rounded-md bg-[var(--accent-soft)] p-2 border border-[var(--accent-border)]">
                <div className="text-[11px] text-[var(--muted)]">k (1st order)</div>
                <div className="text-xs font-mono font-semibold text-[var(--accent)]">{kRate.toExponential(2)} s⁻¹</div>
              </div>
            </div>
          </div>

          <div className="rounded-md bg-[var(--plot-bg)] border border-[var(--border)] p-2">
            <svg viewBox={`0 0 ${arrhSvg.w} ${arrhSvg.h}`} className="w-full h-auto">
              <line x1={arrhSvg.padL} y1={14} x2={arrhSvg.padL} y2={arrhSvg.h - arrhSvg.padB} stroke="var(--plot-axis)" strokeWidth="1" />
              <line x1={arrhSvg.padL} y1={arrhSvg.h - arrhSvg.padB} x2={arrhSvg.w - 14} y2={arrhSvg.h - arrhSvg.padB} stroke="var(--plot-axis)" strokeWidth="1" />
              <line x1={arrhSvg.x1} y1={arrhSvg.y1} x2={arrhSvg.x2} y2={arrhSvg.y2} stroke="#1d4ed8" strokeWidth="2.4" />
              <circle cx={arrhSvg.curX} cy={arrhSvg.curY} r="5" fill="#b45309" stroke="var(--surface)" strokeWidth="1.5" />
              <text x={arrhSvg.w / 2} y={arrhSvg.h - 5} fill="var(--muted)" fontSize="10" textAnchor="middle">1 / T (K⁻¹) — hotter is left</text>
              <text x={14} y={arrhSvg.h / 2} fill="var(--muted)" fontSize="10" textAnchor="middle" transform={`rotate(-90 14 ${arrhSvg.h / 2})`}>ln k (slope = −E<tspan dy="2" fontSize="7">a</tspan><tspan dy="-2">/R)</tspan></text>
            </svg>
          </div>
        </div>
      )}

      {tab === "mm" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)]">
                <span>V<sub>max</sub> = k₂[E]₀</span>
                <span className="font-mono font-semibold text-[var(--ok)]">{Vmax} μM/s</span>
              </div>
              <input type="range" min={20} max={100} step={2} value={Vmax} onChange={(e) => setVmax(Number(e.target.value))} className="w-full accent-[var(--ok)]" />
            </div>
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)]">
                <span>Michaelis Constant K<sub>M</sub></span>
                <span className="font-mono font-semibold text-[var(--warn)]">{Km} μM</span>
              </div>
              <input type="range" min={4} max={50} step={1} value={Km} onChange={(e) => setKm(Number(e.target.value))} className="w-full accent-[var(--warn)]" />
            </div>
            <div className="rounded-md bg-[var(--surface-alt)] p-3 border border-[var(--border)] text-xs text-[var(--ink-soft)] space-y-1">
              <MathText text={`Low $[S] \\ll K_M$: linear 1st-order climb (slope $V_{\\max}/K_M = ${(Vmax / Km).toFixed(2)}\\text{ s}^{-1}$).`} />
              <div className="text-[var(--muted)]">
                <MathText text={`At $[S] = K_M = ${Km}\\,\\mu\\text{M}$, $v_0 = V_{\\max}/2 = ${(Vmax / 2).toFixed(0)}\\,\\mu\\text{M/s}$. At $[S] \\gg K_M$, enzyme saturates at $V_{\\max}$ (0th order).`} />
              </div>
            </div>
          </div>

          <div className="rounded-md bg-[var(--plot-bg)] border border-[var(--border)] p-2">
            <svg viewBox={`0 0 ${mmSvg.w} ${mmSvg.h}`} className="w-full h-auto">
              <line x1={mmSvg.padL} y1={14} x2={mmSvg.padL} y2={mmSvg.h - mmSvg.padB} stroke="var(--plot-axis)" strokeWidth="1" />
              <line x1={mmSvg.padL} y1={mmSvg.h - mmSvg.padB} x2={mmSvg.w - 14} y2={mmSvg.h - mmSvg.padB} stroke="var(--plot-axis)" strokeWidth="1" />
              <line x1={mmSvg.padL} y1={mmSvg.vmaxY} x2={mmSvg.endX} y2={mmSvg.vmaxY} stroke="#15803d" strokeDasharray="4 4" strokeWidth="1.2" />
              <line x1={mmSvg.padL} y1={mmSvg.halfVY} x2={mmSvg.kmX} y2={mmSvg.halfVY} stroke="#b45309" strokeDasharray="3 3" strokeWidth="1.2" />
              <line x1={mmSvg.kmX} y1={mmSvg.halfVY} x2={mmSvg.kmX} y2={mmSvg.zeroY} stroke="#b45309" strokeDasharray="3 3" strokeWidth="1.2" />
              <path d={mmSvg.path} fill="none" stroke="#1d4ed8" strokeWidth="2.5" />
              <circle cx={mmSvg.kmX} cy={mmSvg.halfVY} r="4.5" fill="#b45309" />
              <text x={mmSvg.endX - 4} y={mmSvg.vmaxY - 4} fill="#15803d" fontSize="9" textAnchor="end">
                V<tspan dy="2" fontSize="6.5">max</tspan><tspan dy="-2"> = {Vmax}</tspan>
              </text>
              <text x={mmSvg.kmX + 5} y={mmSvg.zeroY - 5} fill="#b45309" fontSize="9">
                K<tspan dy="2" fontSize="6.5">M</tspan><tspan dy="-2"> = {Km}</tspan>
              </text>
              <text x={mmSvg.w / 2} y={mmSvg.h - 5} fill="var(--muted)" fontSize="10" textAnchor="middle">[S] (μM)</text>
              <text x={14} y={mmSvg.h / 2} fill="var(--muted)" fontSize="10" textAnchor="middle" transform={`rotate(-90 14 ${mmSvg.h / 2})`}>v₀</text>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
