"use client";

import React, { useMemo, useState } from "react";
import { MathText } from "@/components/MathText";

const GIBBS_PRESETS = [
  { name: "CaCO₃ → CaO + CO₂", dH: 178, dS: 161 },
  { name: "N₂ + 3H₂ → 2NH₃", dH: -92.6, dS: -198 },
  { name: "2H₂O₂ → 2H₂O + O₂", dH: -196, dS: 125 },
  { name: "3O₂ → 2O₃", dH: 285.4, dS: -137 },
  { name: "H₂O(s) → H₂O(l)", dH: 6.01, dS: 22.0 },
];

export function ThermoPVCarnotGibbsSim({
  initialTab = "pv",
  onExplore,
}: {
  initialTab?: "pv" | "carnot" | "gibbs";
  onExplore?: () => void;
}) {
  const [tab, setTab] = useState<"pv" | "carnot" | "gibbs">(initialTab);
  const [vRatio, setVRatio] = useState(3.0);
  const [tStart, setTStart] = useState(300);
  const [gamma, setGamma] = useState<1.667 | 1.4>(1.667);

  const [tCold, setTCold] = useState(300);
  const [tHot, setTHot] = useState(600);
  const [qHot, setQHot] = useState(1000);

  const [dH, setDH] = useState(178);
  const [dS, setDS] = useState(161);
  const [tGibbs, setTGibbs] = useState(298);

  const R = 8.314;
  const n = 1.0;
  const V1 = 10;
  const V2 = V1 * vRatio;
  const P1 = (n * 0.08206 * tStart) / V1;
  const P2Iso = (n * 0.08206 * tStart) / V2;
  const wRevIso = (-n * R * tStart * Math.log(vRatio)) / 1000;
  const wConstP = (-P2Iso * (V2 - V1) * 101.3) / 1000;
  const T2Adiab = tStart * Math.pow(1 / vRatio, gamma - 1);
  const Cv = gamma === 1.667 ? 1.5 * R : 2.5 * R;
  const wRevAdiab = (n * Cv * (T2Adiab - tStart)) / 1000;

  const pvSvg = useMemo(() => {
    const w = 380;
    const h = 190;
    const padL = 40;
    const padB = 24;
    const padT = 14;
    const padR = 14;
    const maxV = 55;
    const maxP = Math.max(P1 * 1.1, 4.5);

    const mapX = (v: number) => padL + ((v - 8) / (maxV - 8)) * (w - padL - padR);
    const mapY = (p: number) => h - padB - (Math.min(maxP, p) / maxP) * (h - padT - padB);

    const isoPts: string[] = [];
    const adiabPts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const v = V1 + ((V2 - V1) * i) / 40;
      const pI = (n * 0.08206 * tStart) / v;
      const pA = P1 * Math.pow(V1 / v, gamma);
      isoPts.push(`${mapX(v).toFixed(1)},${mapY(pI).toFixed(1)}`);
      adiabPts.push(`${mapX(v).toFixed(1)},${mapY(pA).toFixed(1)}`);
    }

    const isoArea =
      `M ${mapX(V1).toFixed(1)},${mapY(0).toFixed(1)} L ` +
      isoPts.join(" L ") +
      ` L ${mapX(V2).toFixed(1)},${mapY(0).toFixed(1)} Z`;

    const rectX = mapX(V1);
    const rectW = mapX(V2) - mapX(V1);
    const rectY = mapY(P2Iso);
    const rectH = mapY(0) - rectY;

    return {
      w,
      h,
      padL,
      padB,
      isoPath: "M " + isoPts.join(" L "),
      adiabPath: "M " + adiabPts.join(" L "),
      isoArea,
      rectX,
      rectW,
      rectY,
      rectH,
    };
  }, [V1, V2, P1, P2Iso, tStart, gamma]);

  const safeTHot = Math.max(tCold + 20, tHot);
  const eta = 1 - tCold / safeTHot;
  const wOut = eta * qHot;
  const qDump = qHot - wOut;
  const copFridge = tCold / (safeTHot - tCold);
  const copHP = safeTHot / (safeTHot - tCold);

  const dG = dH - (tGibbs * dS) / 1000;
  const sameSign = (dH > 0 && dS > 0) || (dH < 0 && dS < 0);
  const tSwitch = sameSign ? Math.abs((dH * 1000) / dS) : null;

  const gibbsSvg = useMemo(() => {
    const w = 380;
    const h = 190;
    const padL = 44;
    const padB = 24;
    const padT = 16;
    const padR = 14;
    const tMin = 100;
    const tMax = 1400;
    const gVals = [tMin, tMax].map((T) => dH - (T * dS) / 1000);
    const absMax = Math.max(150, Math.abs(gVals[0]), Math.abs(gVals[1]), Math.abs(dG)) * 1.1;

    const mapX = (T: number) => padL + ((T - tMin) / (tMax - tMin)) * (w - padL - padR);
    const mapY = (gVal: number) =>
      padT + ((absMax - gVal) / (2 * absMax)) * (h - padT - padB);

    const zeroY = mapY(0);
    return {
      w,
      h,
      padL,
      padB,
      zeroY,
      x1: mapX(tMin),
      y1: mapY(gVals[0]),
      x2: mapX(tMax),
      y2: mapY(gVals[1]),
      curX: mapX(tGibbs),
      curY: mapY(dG),
    };
  }, [dH, dS, tGibbs, dG]);

  return (
    <div
      className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-4"
      onClick={() => onExplore?.()}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
            Interactive Model · Ch. 3, 4 & 5
          </span>
          <h3 className="font-editorial text-lg font-semibold text-[var(--ink)]">
            Thermodynamics: P–V Work, Carnot Cycle & Gibbs ΔG(T)
          </h3>
        </div>
        <div className="flex rounded-md border border-[var(--border)] bg-[var(--surface-alt)] p-0.5 text-xs">
          {(
            [
              ["pv", "P–V Work"],
              ["carnot", "Carnot"],
              ["gibbs", "Gibbs ΔG(T)"],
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

      {tab === "pv" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)] mb-1">
                <span>Expansion Ratio V₂ / V₁ (V₁ = 10 L)</span>
                <span className="font-mono font-semibold text-[var(--ink)]">
                  {vRatio.toFixed(1)}× (V₂ = {V2.toFixed(0)} L)
                </span>
              </div>
              <input
                type="range"
                min={1.5}
                max={5.0}
                step={0.1}
                value={vRatio}
                onChange={(e) => setVRatio(Number(e.target.value))}
                className="w-full accent-[var(--accent)]"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)] mb-1">
                <span>Initial Temperature T₁</span>
                <span className="font-mono font-semibold text-[var(--ink)]">{tStart} K</span>
              </div>
              <input
                type="range"
                min={200}
                max={500}
                step={10}
                value={tStart}
                onChange={(e) => setTStart(Number(e.target.value))}
                className="w-full accent-[var(--accent)]"
              />
            </div>
            <div className="flex gap-2 text-xs">
              <button
                type="button"
                onClick={() => setGamma(1.667)}
                className={`px-3 py-1.5 rounded-md border cursor-pointer ${
                  gamma === 1.667
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                    : "border-[var(--border)] text-[var(--muted)]"
                }`}
              >
                Monatomic (γ = 5/3)
              </button>
              <button
                type="button"
                onClick={() => setGamma(1.4)}
                className={`px-3 py-1.5 rounded-md border cursor-pointer ${
                  gamma === 1.4
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                    : "border-[var(--border)] text-[var(--muted)]"
                }`}
              >
                Diatomic (γ = 7/5)
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-md bg-[var(--warn-soft)] p-2.5 border border-[var(--warn-border)]">
                <div className="text-[11px] text-[var(--muted)]">Rev. Isothermal</div>
                <div className="text-sm font-mono font-semibold text-[var(--warn)]">
                  {wRevIso.toFixed(2)} kJ
                </div>
              </div>
              <div className="rounded-md bg-[var(--accent-soft)] p-2.5 border border-[var(--accent-border)]">
                <div className="text-[11px] text-[var(--muted)]">Const P<sub>ext</sub> = P₂</div>
                <div className="text-sm font-mono font-semibold text-[var(--accent)]">
                  {wConstP.toFixed(2)} kJ
                </div>
              </div>
              <div className="rounded-md bg-[var(--err-soft)] p-2.5 border border-[var(--err-border)]">
                <div className="text-[11px] text-[var(--muted)]">Rev. Adiabatic</div>
                <div className="text-sm font-mono font-semibold text-[var(--err)]">
                  {wRevAdiab.toFixed(2)} kJ
                </div>
              </div>
            </div>
            <p className="text-xs text-[var(--muted)]">
              Adiabatic final temperature drops to{" "}
              <span className="font-mono font-semibold text-[var(--err)]">{T2Adiab.toFixed(0)} K</span> (q = 0), so
              its curve falls steeper than the isotherm and delivers less work.
            </p>
          </div>

          <div className="rounded-md bg-[var(--plot-bg)] border border-[var(--border)] p-2">
            <svg viewBox={`0 0 ${pvSvg.w} ${pvSvg.h}`} className="w-full h-auto">
              <path d={pvSvg.isoArea} fill="rgba(180, 83, 9, 0.12)" />
              <rect
                x={pvSvg.rectX}
                y={pvSvg.rectY}
                width={pvSvg.rectW}
                height={pvSvg.rectH}
                fill="rgba(29, 78, 216, 0.12)"
                stroke="#1d4ed8"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <line x1={pvSvg.padL} y1={14} x2={pvSvg.padL} y2={pvSvg.h - pvSvg.padB} stroke="var(--plot-axis)" strokeWidth="1" />
              <line x1={pvSvg.padL} y1={pvSvg.h - pvSvg.padB} x2={pvSvg.w - 14} y2={pvSvg.h - pvSvg.padB} stroke="var(--plot-axis)" strokeWidth="1" />
              <path d={pvSvg.isoPath} fill="none" stroke="#b45309" strokeWidth="2.4" />
              <path d={pvSvg.adiabPath} fill="none" stroke="#b91c1c" strokeWidth="2.4" />
              <text x={pvSvg.w - 18} y={24} fill="#b45309" fontSize="9" textAnchor="end">― Isotherm</text>
              <text x={pvSvg.w - 18} y={36} fill="#b91c1c" fontSize="9" textAnchor="end">― Adiabat (q=0)</text>
              <text x={pvSvg.w - 18} y={48} fill="#1d4ed8" fontSize="9" textAnchor="end">
                ▭ Const P<tspan dy="2" fontSize="6.5">ext</tspan>
              </text>
              <text x={pvSvg.w / 2} y={pvSvg.h - 5} fill="var(--muted)" fontSize="10" textAnchor="middle">Volume V (L)</text>
            </svg>
          </div>
        </div>
      )}

      {tab === "carnot" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)] mb-1">
                <span>Cold Reservoir T₁</span>
                <span className="font-mono font-semibold text-[var(--ink)]">{tCold} K</span>
              </div>
              <input type="range" min={200} max={500} step={5} value={tCold} onChange={(e) => setTCold(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
            </div>
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)] mb-1">
                <span>Hot Reservoir T₂</span>
                <span className="font-mono font-semibold text-[var(--ink)]">{safeTHot} K</span>
              </div>
              <input type="range" min={tCold + 20} max={1200} step={10} value={safeTHot} onChange={(e) => setTHot(Number(e.target.value))} className="w-full accent-[var(--warn)]" />
            </div>
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)] mb-1">
                <span>Heat Absorbed q₂</span>
                <span className="font-mono font-semibold text-[var(--ink)]">{qHot} J</span>
              </div>
              <input type="range" min={200} max={5000} step={100} value={qHot} onChange={(e) => setQHot(Number(e.target.value))} className="w-full accent-[var(--ink)]" />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-md bg-[var(--warn-soft)] p-2.5 border border-[var(--warn-border)]">
                <div className="text-[11px] text-[var(--muted)]">Engine η</div>
                <div className="text-sm font-mono font-semibold text-[var(--warn)]">{(eta * 100).toFixed(1)}%</div>
              </div>
              <div className="rounded-md bg-[var(--accent-soft)] p-2.5 border border-[var(--accent-border)]">
                <div className="text-[11px] text-[var(--muted)]">COP (Fridge)</div>
                <div className="text-sm font-mono font-semibold text-[var(--accent)]">{copFridge.toFixed(2)}</div>
              </div>
              <div className="rounded-md bg-[var(--ok-soft)] p-2.5 border border-[var(--ok-border)]">
                <div className="text-[11px] text-[var(--muted)]">COP (Heat Pump)</div>
                <div className="text-sm font-mono font-semibold text-[var(--ok)]">{copHP.toFixed(2)}</div>
              </div>
            </div>
          </div>

          <div className="rounded-md bg-[var(--plot-bg)] border border-[var(--border)] p-4 space-y-3 text-xs">
            <div className="flex items-center justify-between px-3 py-2 rounded-md bg-[var(--warn-soft)] border border-[var(--warn-border)]">
              <span className="font-medium text-[var(--ink)]">Hot Source (T₂ = {safeTHot} K)</span>
              <span className="font-mono font-semibold text-[var(--warn)]">q₂ = +{qHot} J</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <div className="px-3 py-2 rounded-md bg-[var(--surface)] border border-[var(--border)] text-center">
                <div className="text-[var(--muted)]">Carnot Cycle</div>
                <div className="font-mono font-semibold text-[var(--ink)]">∮ dq/T = 0</div>
              </div>
              <div className="px-3 py-2 rounded-md bg-[var(--ok-soft)] border border-[var(--ok-border)] text-[var(--ok)] font-mono font-semibold">
                Work Out = {wOut.toFixed(0)} J
              </div>
            </div>
            <div className="flex items-center justify-between px-3 py-2 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)]">
              <span className="font-medium text-[var(--ink)]">Cold Sink (T₁ = {tCold} K)</span>
              <span className="font-mono font-semibold text-[var(--accent)]">q₁ = −{qDump.toFixed(0)} J</span>
            </div>
            <div className="text-[var(--muted)] text-center">
              COP(heat pump) = COP(fridge) + 1 always holds.
            </div>
          </div>
        </div>
      )}

      {tab === "gibbs" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {GIBBS_PRESETS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => {
                    setDH(p.dH);
                    setDS(p.dS);
                  }}
                  className="px-2 py-1 rounded text-[11px] font-mono bg-[var(--surface-alt)] hover:bg-[var(--border)] text-[var(--ink-soft)] border border-[var(--border)] cursor-pointer"
                >
                  {p.name}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <div className="flex justify-between text-xs text-[var(--ink-soft)]">
                  <span>ΔH (kJ)</span>
                  <span className="font-mono font-semibold text-[var(--ink)]">{dH}</span>
                </div>
                <input type="range" min={-250} max={300} step={2} value={dH} onChange={(e) => setDH(Number(e.target.value))} className="w-full accent-[var(--warn)]" />
              </div>
              <div>
                <div className="flex justify-between text-xs text-[var(--ink-soft)]">
                  <span>ΔS (J/K)</span>
                  <span className="font-mono font-semibold text-[var(--ink)]">{dS}</span>
                </div>
                <input type="range" min={-250} max={250} step={2} value={dS} onChange={(e) => setDS(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)]">
                <span>Temperature T</span>
                <span className="font-mono font-semibold text-[var(--ink)]">{tGibbs} K</span>
              </div>
              <input type="range" min={100} max={1400} step={5} value={tGibbs} onChange={(e) => setTGibbs(Number(e.target.value))} className="w-full accent-[var(--ink)]" />
            </div>

            <div className="rounded-md bg-[var(--surface-alt)] p-3 border border-[var(--border)] text-xs space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-[var(--muted)]">ΔG = ΔH − TΔS</span>
                <span className={`text-sm font-mono font-bold ${dG < 0 ? "text-[var(--ok)]" : dG > 0 ? "text-[var(--err)]" : "text-[var(--warn)]"}`}>
                  {dG.toFixed(1)} kJ/mol ({dG < 0 ? "Spontaneous" : dG > 0 ? "Nonspontaneous" : "Equilibrium"})
                </span>
              </div>
              <div className="text-[var(--muted)]">
                <MathText
                  text={
                    tSwitch !== null
                      ? `Crossover temperature $T = \\Delta H / \\Delta S = ${tSwitch.toFixed(0)}\\text{ K}$ (${
                          dH > 0 ? "spontaneous above" : "spontaneous below"
                        }).`
                      : dH < 0
                      ? "$\\Delta H < 0, \\Delta S > 0$: spontaneous at ALL temperatures."
                      : "$\\Delta H > 0, \\Delta S < 0$: NEVER spontaneous at any temperature."
                  }
                />
              </div>
            </div>
          </div>

          <div className="rounded-md bg-[var(--plot-bg)] border border-[var(--border)] p-2">
            <svg viewBox={`0 0 ${gibbsSvg.w} ${gibbsSvg.h}`} className="w-full h-auto">
              <line x1={gibbsSvg.padL} y1={gibbsSvg.zeroY} x2={gibbsSvg.w - 14} y2={gibbsSvg.zeroY} stroke="var(--plot-axis)" strokeDasharray="4 4" strokeWidth="1" />
              <line x1={gibbsSvg.padL} y1={14} x2={gibbsSvg.padL} y2={gibbsSvg.h - gibbsSvg.padB} stroke="var(--plot-axis)" strokeWidth="1" />
              <line x1={gibbsSvg.x1} y1={gibbsSvg.y1} x2={gibbsSvg.x2} y2={gibbsSvg.y2} stroke="#b45309" strokeWidth="2.4" />
              <circle cx={gibbsSvg.curX} cy={gibbsSvg.curY} r="5" fill={dG < 0 ? "#15803d" : "#b91c1c"} stroke="var(--surface)" strokeWidth="1.5" />
              <text x={gibbsSvg.padL + 6} y={gibbsSvg.zeroY - 5} fill="var(--muted)" fontSize="9">ΔG = 0</text>
              <text x={gibbsSvg.w / 2} y={gibbsSvg.h - 5} fill="var(--muted)" fontSize="10" textAnchor="middle">Temperature T (100 to 1400 K)</text>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
