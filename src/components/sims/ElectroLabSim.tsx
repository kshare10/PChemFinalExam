"use client";

import React, { useMemo, useState } from "react";
import { MathText } from "@/components/MathText";

const SALTS = [
  { name: "NaCl (1:1)", zp: 1, zm: 1, nuP: 1, nuM: 1 },
  { name: "MgCl₂ (2:1)", zp: 2, zm: 1, nuP: 1, nuM: 2 },
  { name: "Na₂SO₄ (1:2)", zp: 1, zm: 2, nuP: 2, nuM: 1 },
  { name: "CuSO₄ (2:2)", zp: 2, zm: 2, nuP: 1, nuM: 1 },
  { name: "FeCl₃ (3:1)", zp: 3, zm: 1, nuP: 1, nuM: 3 },
];

const ELECTRODES = [
  { label: "Ag⁺ / Ag", E0: 0.800, nu: 1 },
  { label: "Fe³⁺ / Fe²⁺", E0: 0.771, nu: 1 },
  { label: "Cu²⁺ / Cu", E0: 0.342, nu: 2 },
  { label: "Sn⁴⁺ / Sn²⁺", E0: 0.151, nu: 2 },
  { label: "H⁺ / H₂ (SHE)", E0: 0.000, nu: 2 },
  { label: "Cd²⁺ / Cd", E0: -0.403, nu: 2 },
  { label: "Fe²⁺ / Fe", E0: -0.447, nu: 2 },
  { label: "Zn²⁺ / Zn", E0: -0.762, nu: 2 },
];

export function ElectroLabSim({
  initialTab = "dh",
  onExplore,
}: {
  initialTab?: "dh" | "galvanic";
  onExplore?: () => void;
}) {
  const [tab, setTab] = useState<"dh" | "galvanic">(initialTab);
  const [saltIdx, setSaltIdx] = useState(3);
  const [molality, setMolality] = useState(0.01);

  const [cathIdx, setCathIdx] = useState(2);
  const [anodIdx, setAnodIdx] = useState(7);
  const [cCath, setCCath] = useState(1.0);
  const [cAnod, setCAnod] = useState(1.0);
  const [isConcCell, setIsConcCell] = useState(false);

  const salt = SALTS[saltIdx];
  const I = 0.5 * (molality * salt.nuP * salt.zp ** 2 + molality * salt.nuM * salt.zm ** 2);
  const sqrtI = Math.sqrt(I);
  const logGamma = -0.509 * salt.zp * salt.zm * sqrtI;
  const gammaPm = Math.pow(10, logGamma);
  const kappa = 7.35e7 * Math.sqrt(I * 1000);
  const debyeAngstrom = kappa > 0 ? 1e10 / kappa : 0;

  const dhSvg = useMemo(() => {
    const w = 380;
    const h = 185;
    const padL = 44;
    const padB = 24;
    const padT = 14;
    const padR = 14;
    const maxSqrtI = 0.4;
    const minLogG = -0.9;

    const mapX = (sI: number) => padL + (sI / maxSqrtI) * (w - padL - padR);
    const mapY = (lg: number) => padT + ((0 - lg) / (0 - minLogG)) * (h - padT - padB);

    const pts = [0, maxSqrtI].map((s) => `${mapX(s).toFixed(1)},${mapY(-0.509 * salt.zp * salt.zm * s).toFixed(1)}`);
    const curX = mapX(Math.min(maxSqrtI, sqrtI));
    const curY = mapY(Math.max(minLogG, logGamma));

    return { w, h, padL, padB, line: `M ${pts[0]} L ${pts[1]}`, curX, curY };
  }, [salt, sqrtI, logGamma]);

  const cath = ELECTRODES[cathIdx];
  const anod = isConcCell ? cath : ELECTRODES[anodIdx];
  const E0cell = isConcCell ? 0 : cath.E0 - anod.E0;
  const nuCell = isConcCell ? cath.nu : cath.nu === anod.nu ? cath.nu : cath.nu * anod.nu;
  const Q = isConcCell ? cAnod / cCath : Math.pow(cAnod, cath.nu) / Math.pow(cCath, anod.nu);
  const Ecell = E0cell - (0.0257 / nuCell) * Math.log(Q);
  const dG0 = -nuCell * 96.485 * E0cell;
  const lnK = (nuCell * 96485 * E0cell) / (8.314 * 298.15);

  return (
    <div
      className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-4"
      onClick={() => onExplore?.()}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
            Interactive Model · Ch. 7 & 9
          </span>
          <h3 className="font-editorial text-lg font-semibold text-[var(--ink)]">
            Debye–Hückel Atmosphere & Nernst Cell Builder
          </h3>
        </div>
        <div className="flex rounded-md border border-[var(--border)] bg-[var(--surface-alt)] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setTab("dh")}
            className={`px-3 py-1 rounded font-medium transition cursor-pointer ${
              tab === "dh"
                ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            Debye–Hückel
          </button>
          <button
            type="button"
            onClick={() => setTab("galvanic")}
            className={`px-3 py-1 rounded font-medium transition cursor-pointer ${
              tab === "galvanic"
                ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            Galvanic & Nernst
          </button>
        </div>
      </div>

      {tab === "dh" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {SALTS.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setSaltIdx(i)}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono border transition cursor-pointer ${
                    i === saltIdx
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                      : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)] mb-1">
                <span>Salt Molality m</span>
                <span className="font-mono font-semibold text-[var(--ink)]">{molality.toFixed(3)} m</span>
              </div>
              <input
                type="range"
                min={0.001}
                max={0.05}
                step={0.001}
                value={molality}
                onChange={(e) => setMolality(Number(e.target.value))}
                className="w-full accent-[var(--ok)]"
              />
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-md bg-[var(--surface-alt)] p-2.5 border border-[var(--border)]">
                <div className="text-[11px] text-[var(--muted)]">Ionic Strength I</div>
                <div className="text-sm font-mono font-semibold text-[var(--ink)]">{I.toFixed(4)} m</div>
              </div>
              <div className="rounded-md bg-[var(--ok-soft)] p-2.5 border border-[var(--ok-border)]">
                <div className="text-[11px] text-[var(--muted)]">Activity Coeff γ±</div>
                <div className="text-sm font-mono font-semibold text-[var(--ok)]">{gammaPm.toFixed(3)}</div>
              </div>
              <div className="rounded-md bg-[var(--surface-alt)] p-2.5 border border-[var(--border)]">
                <div className="text-[11px] text-[var(--muted)]">Debye Radius 1/κ</div>
                <div className="text-sm font-mono font-semibold text-[var(--accent)]">{debyeAngstrom.toFixed(1)} Å</div>
              </div>
            </div>
            <p className="text-xs text-[var(--muted)]">
              <MathText
                text={`Higher charge $|z_+ z_-| = ${salt.zp * salt.zm}$ steepens the limiting-law slope ($-0.509\\,|z_+ z_-|$) and shrinks the ionic atmosphere $1/\\kappa$. ${
                  I > 0.01 ? "Caution: $I > 0.01\\text{ m}$ stretches the dilute limiting law." : "Within dilute limiting-law regime ($I \\le 0.01\\text{ m}$)."
                }`}
              />
            </p>
          </div>

          <div className="rounded-md bg-[var(--plot-bg)] border border-[var(--border)] p-2">
            <svg viewBox={`0 0 ${dhSvg.w} ${dhSvg.h}`} className="w-full h-auto">
              <line x1={dhSvg.padL} y1={14} x2={dhSvg.padL} y2={dhSvg.h - dhSvg.padB} stroke="var(--plot-axis)" strokeWidth="1" />
              <line x1={dhSvg.padL} y1={14} x2={dhSvg.w - 14} y2={14} stroke="var(--plot-axis)" strokeWidth="1" />
              <path d={dhSvg.line} fill="none" stroke="#15803d" strokeWidth="2.4" />
              <circle cx={dhSvg.curX} cy={dhSvg.curY} r="5" fill="#b45309" stroke="var(--surface)" strokeWidth="1.5" />
              <text x={dhSvg.w / 2} y={dhSvg.h - 5} fill="var(--muted)" fontSize="10" textAnchor="middle">√I (0 to 0.40)</text>
              <text x={14} y={dhSvg.h / 2} fill="var(--muted)" fontSize="10" textAnchor="middle" transform={`rotate(-90 14 ${dhSvg.h / 2})`}>log₁₀ γ±</text>
            </svg>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[var(--ink-soft)]">Cell Mode</span>
              <button
                type="button"
                onClick={() => setIsConcCell(!isConcCell)}
                className={`px-3 py-1 rounded-md border font-medium cursor-pointer ${
                  isConcCell
                    ? "border-[var(--ok)] bg-[var(--ok-soft)] text-[var(--ok)]"
                    : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--ink-soft)]"
                }`}
              >
                {isConcCell ? "Concentration Cell (E° = 0)" : "Galvanic / Voltaic Cell"}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <label className="space-y-1">
                <span className="text-[var(--muted)]">Anode (Left, Oxidized)</span>
                <select
                  disabled={isConcCell}
                  value={isConcCell ? cathIdx : anodIdx}
                  onChange={(e) => setAnodIdx(Number(e.target.value))}
                  className="w-full rounded-md bg-[var(--surface-alt)] border border-[var(--border)] px-2 py-1.5 text-[var(--ink)]"
                >
                  {ELECTRODES.map((el, i) => (
                    <option key={el.label} value={i}>{el.label} ({el.E0 >= 0 ? "+" : ""}{el.E0}V)</option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-[var(--muted)]">Cathode (Right, Reduced)</span>
                <select
                  value={cathIdx}
                  onChange={(e) => setCathIdx(Number(e.target.value))}
                  className="w-full rounded-md bg-[var(--surface-alt)] border border-[var(--border)] px-2 py-1.5 text-[var(--ink)]"
                >
                  {ELECTRODES.map((el, i) => (
                    <option key={el.label} value={i}>{el.label} ({el.E0 >= 0 ? "+" : ""}{el.E0}V)</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <div className="flex justify-between text-[var(--ink-soft)]">
                  <span>[Anode ion]</span>
                  <span className="font-mono font-semibold text-[var(--ink)]">{cAnod.toFixed(2)} M</span>
                </div>
                <input type="range" min={0.01} max={2.0} step={0.01} value={cAnod} onChange={(e) => setCAnod(Number(e.target.value))} className="w-full accent-[var(--accent)]" />
              </div>
              <div>
                <div className="flex justify-between text-[var(--ink-soft)]">
                  <span>[Cathode ion]</span>
                  <span className="font-mono font-semibold text-[var(--ink)]">{cCath.toFixed(2)} M</span>
                </div>
                <input type="range" min={0.01} max={2.0} step={0.01} value={cCath} onChange={(e) => setCCath(Number(e.target.value))} className="w-full accent-[var(--ok)]" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-md bg-[var(--surface-alt)] p-2.5 border border-[var(--border)]">
                <div className="text-[11px] text-[var(--muted)]">E° (298 K)</div>
                <div className="text-sm font-mono font-semibold text-[var(--ink)]">{E0cell.toFixed(3)} V</div>
              </div>
              <div className="rounded-md bg-[var(--ok-soft)] p-2.5 border border-[var(--ok-border)]">
                <div className="text-[11px] text-[var(--muted)]">Nernst E</div>
                <div className={`text-sm font-mono font-semibold ${Ecell > 0 ? "text-[var(--ok)]" : "text-[var(--err)]"}`}>
                  {Ecell.toFixed(3)} V
                </div>
              </div>
              <div className="rounded-md bg-[var(--surface-alt)] p-2.5 border border-[var(--border)]">
                <div className="text-[11px] text-[var(--muted)]">ΔG° (ν={nuCell})</div>
                <div className="text-sm font-mono font-semibold text-[var(--warn)]">{dG0.toFixed(0)} kJ</div>
              </div>
            </div>
          </div>

          <div className="rounded-md bg-[var(--plot-bg)] border border-[var(--border)] p-4 space-y-3 text-xs">
            <div className="text-center font-mono text-[var(--ink)]">
              {anod.label.split("/")[1]} | {anod.label.split("/")[0]} ({cAnod.toFixed(2)} M) || {cath.label.split("/")[0]} ({cCath.toFixed(2)} M) | {cath.label.split("/")[1]}
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex-1 rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] p-2.5 text-center">
                <div className="font-semibold text-[var(--accent)]">ANODE (−)</div>
                <div className="text-[11px] text-[var(--muted)]">Oxidation · Anions →</div>
              </div>
              <div className="text-center font-mono font-semibold text-[var(--ink)] px-2">
                {Ecell >= 0 ? "e⁻ ───▶" : "◀─── e⁻ (rev)"}
                <div className="text-[10px] text-[var(--muted)] font-normal">Salt Bridge</div>
              </div>
              <div className="flex-1 rounded-md bg-[var(--ok-soft)] border border-[var(--ok-border)] p-2.5 text-center">
                <div className="font-semibold text-[var(--ok)]">CATHODE (+)</div>
                <div className="text-[11px] text-[var(--muted)]">Reduction · ← Cations</div>
              </div>
            </div>
            <div className="text-center text-[var(--muted)] font-mono">
              {Ecell > 0
                ? `Spontaneous forward (ΔG < 0), ln K = ${lnK.toFixed(1)}`
                : Ecell < 0
                ? "E < 0: reverse reaction is spontaneous (needs electrolysis to run forward)"
                : "E = 0: cell is at equilibrium"}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
