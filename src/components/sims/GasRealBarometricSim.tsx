"use client";

import React, { useMemo, useState } from "react";
import { MathText } from "@/components/MathText";

const GASES = [
  { name: "CO₂", a: 3.60, b: 0.0427, Tc: 304.2, Pc: 73.0, M: 0.04401, color: "#1d4ed8" },
  { name: "CH₄", a: 2.26, b: 0.0430, Tc: 190.2, Pc: 45.4, M: 0.01604, color: "#15803d" },
  { name: "N₂", a: 1.35, b: 0.0386, Tc: 126.1, Pc: 33.6, M: 0.02801, color: "#7c3aed" },
  { name: "H₂O", a: 5.54, b: 0.0305, Tc: 647.6, Pc: 217.7, M: 0.01802, color: "#b45309" },
  { name: "He", a: 0.0341, b: 0.0237, Tc: 5.2, Pc: 2.25, M: 0.004003, color: "#be123c" },
];

export function GasRealBarometricSim({
  initialTab = "vdw",
  onExplore,
}: {
  initialTab?: "vdw" | "barometric";
  onExplore?: () => void;
}) {
  const [tab, setTab] = useState<"vdw" | "barometric">(initialTab);
  const [gasIdx, setGasIdx] = useState(0);
  const [tempK, setTempK] = useState(300);
  const [vBar, setVBar] = useState(0.25);
  const [altitudeKm, setAltitudeKm] = useState(15);

  const gas = GASES[gasIdx];
  const R_L = 0.08206;
  const R_SI = 8.314;

  const pIdeal = (R_L * tempK) / vBar;
  const pVdW = Math.max(0, (R_L * tempK) / (vBar - gas.b) - gas.a / (vBar * vBar));
  const Z = (pVdW * vBar) / (R_L * tempK);

  const plotData = useMemo(() => {
    const vMin = Math.max(gas.b * 1.35, 0.08);
    const vMax = 1.0;
    const ptsIdeal: string[] = [];
    const ptsVdW: string[] = [];
    const w = 380;
    const h = 190;
    const padL = 42;
    const padB = 24;
    const padT = 14;
    const padR = 14;
    const maxP = 180;

    for (let i = 0; i <= 50; i++) {
      const v = vMin + ((vMax - vMin) * i) / 50;
      const x = padL + ((v - vMin) / (vMax - vMin)) * (w - padL - padR);
      const pi = Math.min(maxP, (R_L * tempK) / v);
      const pv = Math.max(0, Math.min(maxP, (R_L * tempK) / (v - gas.b) - gas.a / (v * v)));
      const yi = h - padB - (pi / maxP) * (h - padT - padB);
      const yv = h - padB - (pv / maxP) * (h - padT - padB);
      ptsIdeal.push(`${x.toFixed(1)},${yi.toFixed(1)}`);
      ptsVdW.push(`${x.toFixed(1)},${yv.toFixed(1)}`);
    }
    const selX = padL + ((Math.min(vMax, Math.max(vMin, vBar)) - vMin) / (vMax - vMin)) * (w - padL - padR);
    const selY = h - padB - (Math.min(maxP, pVdW) / maxP) * (h - padT - padB);

    return {
      idealPath: "M " + ptsIdeal.join(" L "),
      vdwPath: "M " + ptsVdW.join(" L "),
      selX,
      selY,
      w,
      h,
      padL,
      padB,
    };
  }, [gas, tempK, vBar, pVdW]);

  const kB = 1.381e-23;
  const eTrans = 1.5 * kB * tempK;
  const vRms = Math.sqrt((3 * R_SI * tempK) / gas.M);
  const g = 9.81;
  const baroRatio = Math.exp((-g * gas.M * (altitudeKm * 1000)) / (R_SI * tempK));

  const baroData = useMemo(() => {
    const w = 380;
    const h = 190;
    const padL = 42;
    const padB = 24;
    const padT = 14;
    const padR = 14;
    const maxH = 50;
    const curves = GASES.slice(0, 4).map((gItem) => {
      const pts: string[] = [];
      for (let i = 0; i <= 40; i++) {
        const alt = (maxH * i) / 40;
        const ratio = Math.exp((-g * gItem.M * (alt * 1000)) / (R_SI * tempK));
        const x = padL + (alt / maxH) * (w - padL - padR);
        const y = h - padB - ratio * (h - padT - padB);
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return { name: gItem.name, color: gItem.color, path: "M " + pts.join(" L ") };
    });
    const curX = padL + (altitudeKm / maxH) * (w - padL - padR);
    const curY = h - padB - baroRatio * (h - padT - padB);
    return { curves, curX, curY, w, h, padL, padB };
  }, [tempK, altitudeKm, baroRatio]);

  return (
    <div
      className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-4"
      onClick={() => onExplore?.()}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
            Interactive Model · Ch. 1 & 2
          </span>
          <h3 className="font-editorial text-lg font-semibold text-[var(--ink)]">
            Real Gases, Critical State & Barometric KTG
          </h3>
        </div>
        <div className="flex rounded-md border border-[var(--border)] bg-[var(--surface-alt)] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setTab("vdw")}
            className={`px-3 py-1 rounded font-medium transition cursor-pointer ${
              tab === "vdw"
                ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            Real Gas & vdW
          </button>
          <button
            type="button"
            onClick={() => setTab("barometric")}
            className={`px-3 py-1 rounded font-medium transition cursor-pointer ${
              tab === "barometric"
                ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            KTG & Barometric
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {GASES.map((gItem, i) => (
          <button
            key={gItem.name}
            type="button"
            onClick={() => setGasIdx(i)}
            className={`px-2.5 py-1 rounded-md text-xs font-mono border transition cursor-pointer ${
              i === gasIdx
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            {gItem.name} (Tc={gItem.Tc}K)
          </button>
        ))}
      </div>

      {tab === "vdw" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)] mb-1">
                <span>Temperature T</span>
                <span className="font-mono font-semibold text-[var(--ink)]">{tempK} K</span>
              </div>
              <input
                type="range"
                min={180}
                max={680}
                step={5}
                value={tempK}
                onChange={(e) => setTempK(Number(e.target.value))}
                className="w-full accent-[var(--accent)]"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)] mb-1">
                <span>Molar Volume V̄</span>
                <span className="font-mono font-semibold text-[var(--ink)]">{vBar.toFixed(2)} L/mol</span>
              </div>
              <input
                type="range"
                min={0.10}
                max={1.00}
                step={0.02}
                value={vBar}
                onChange={(e) => setVBar(Number(e.target.value))}
                className="w-full accent-[var(--accent)]"
              />
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-md bg-[var(--surface-alt)] p-2.5 border border-[var(--border)]">
                <div className="text-[11px] text-[var(--muted)]">Ideal P</div>
                <div className="text-sm font-mono font-semibold text-[var(--ink)]">
                  {pIdeal.toFixed(1)} atm
                </div>
              </div>
              <div className="rounded-md bg-[var(--accent-soft)] p-2.5 border border-[var(--accent-border)]">
                <div className="text-[11px] text-[var(--muted)]">vdW P</div>
                <div className="text-sm font-mono font-semibold text-[var(--accent)]">
                  {pVdW.toFixed(1)} atm
                </div>
              </div>
              <div className="rounded-md bg-[var(--surface-alt)] p-2.5 border border-[var(--border)]">
                <div className="text-[11px] text-[var(--muted)]">Compressibility Z</div>
                <div
                  className={`text-sm font-mono font-semibold ${
                    Z < 0.98
                      ? "text-[var(--ok)]"
                      : Z > 1.02
                      ? "text-[var(--warn)]"
                      : "text-[var(--ink)]"
                  }`}
                >
                  {Z.toFixed(3)}
                </div>
              </div>
            </div>

            <div className="text-xs rounded-md bg-[var(--surface-alt)] p-3 border border-[var(--border)] text-[var(--ink-soft)] space-y-1">
              <div>
                <span className="font-semibold text-[var(--ink)]">Phase Status: </span>
                {tempK > gas.Tc ? (
                  <span className="text-[var(--warn)] font-medium">
                    <MathText text={`Supercritical ($T > T_c = ${gas.Tc}\\text{ K}$) — cannot condense at any $P$.`} />
                  </span>
                ) : (
                  <span className="text-[var(--accent)] font-medium">
                    <MathText text={`Subcritical ($T < T_c = ${gas.Tc}\\text{ K}$) — liquefies on compression.`} />
                  </span>
                )}
              </div>
              <div className="text-[var(--muted)]">
                <MathText
                  text={
                    Z < 0.98
                      ? "$Z < 1$: long-range attractions ($a$) reduce wall impact pressure."
                      : Z > 1.02
                      ? "$Z > 1$: excluded molecular volume ($b$) makes gas harder to compress."
                      : "$Z \\approx 1$: near ideal behavior."
                  }
                />
              </div>
            </div>
          </div>

          <div className="rounded-md bg-[var(--plot-bg)] border border-[var(--border)] p-2">
            <svg viewBox={`0 0 ${plotData.w} ${plotData.h}`} className="w-full h-auto">
              <line x1={plotData.padL} y1={14} x2={plotData.padL} y2={plotData.h - plotData.padB} stroke="var(--plot-axis)" strokeWidth="1" />
              <line x1={plotData.padL} y1={plotData.h - plotData.padB} x2={plotData.w - 14} y2={plotData.h - plotData.padB} stroke="var(--plot-axis)" strokeWidth="1" />
              <path d={plotData.idealPath} fill="none" stroke="var(--plot-axis)" strokeWidth="1.5" strokeDasharray="4 4" />
              <path d={plotData.vdwPath} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
              <circle cx={plotData.selX} cy={plotData.selY} r="5" fill="#b45309" stroke="var(--surface)" strokeWidth="1.5" />
              <text x={plotData.w / 2} y={plotData.h - 5} fill="var(--muted)" fontSize="10" textAnchor="middle">
                Molar Volume V̄ (L/mol)
              </text>
              <text x={14} y={plotData.h / 2} fill="var(--muted)" fontSize="10" textAnchor="middle" transform={`rotate(-90 14 ${plotData.h / 2})`}>
                P (atm)
              </text>
              <text x={plotData.w - 20} y={24} fill="var(--muted)" fontSize="9" textAnchor="end">--- Ideal</text>
              <text x={plotData.w - 20} y={36} fill="var(--accent)" fontSize="9" textAnchor="end">― van der Waals</text>
            </svg>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)] mb-1">
                <span>Temperature T</span>
                <span className="font-mono font-semibold text-[var(--ink)]">{tempK} K</span>
              </div>
              <input
                type="range"
                min={150}
                max={600}
                step={5}
                value={tempK}
                onChange={(e) => setTempK(Number(e.target.value))}
                className="w-full accent-[var(--accent)]"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs text-[var(--ink-soft)] mb-1">
                <span>Altitude h</span>
                <span className="font-mono font-semibold text-[var(--ink)]">{altitudeKm} km</span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                step={1}
                value={altitudeKm}
                onChange={(e) => setAltitudeKm(Number(e.target.value))}
                className="w-full accent-[var(--accent)]"
              />
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-md bg-[var(--surface-alt)] p-2.5 border border-[var(--border)]">
                <div className="text-[11px] text-[var(--muted)]">Ē<sub>trans</sub> (all)</div>
                <div className="text-xs font-mono font-semibold text-[var(--ok)]">
                  {(eTrans * 1e21).toFixed(2)}×10⁻²¹ J
                </div>
              </div>
              <div className="rounded-md bg-[var(--accent-soft)] p-2.5 border border-[var(--accent-border)]">
                <div className="text-[11px] text-[var(--muted)]">v<sub>rms</sub> ({gas.name})</div>
                <div className="text-sm font-mono font-semibold text-[var(--accent)]">
                  {vRms.toFixed(0)} m/s
                </div>
              </div>
              <div className="rounded-md bg-[var(--surface-alt)] p-2.5 border border-[var(--border)]">
                <div className="text-[11px] text-[var(--muted)]">P(h) / P₀</div>
                <div className="text-sm font-mono font-semibold text-[var(--warn)]">
                  {(baroRatio * 100).toFixed(1)}%
                </div>
              </div>
            </div>
            <p className="text-xs text-[var(--muted)]">
              <MathText text="Notice: $\bar{E}_{\text{trans}} = \frac{3}{2}k_B T$ is identical for every gas at $T$, while heavier gases ($\text{CO}_2$, $\text{N}_2$) have lower $v_{\text{rms}}$ and decay faster with altitude $h$." />
            </p>
          </div>

          <div className="rounded-md bg-[var(--plot-bg)] border border-[var(--border)] p-2">
            <svg viewBox={`0 0 ${baroData.w} ${baroData.h}`} className="w-full h-auto">
              <line x1={baroData.padL} y1={14} x2={baroData.padL} y2={baroData.h - baroData.padB} stroke="var(--plot-axis)" strokeWidth="1" />
              <line x1={baroData.padL} y1={baroData.h - baroData.padB} x2={baroData.w - 14} y2={baroData.h - baroData.padB} stroke="var(--plot-axis)" strokeWidth="1" />
              {baroData.curves.map((c) => (
                <path
                  key={c.name}
                  d={c.path}
                  fill="none"
                  stroke={c.color}
                  strokeWidth={c.name === gas.name ? "2.6" : "1.2"}
                  opacity={c.name === gas.name ? 1 : 0.4}
                />
              ))}
              <circle cx={baroData.curX} cy={baroData.curY} r="5" fill="#b45309" stroke="var(--surface)" strokeWidth="1.5" />
              <text x={baroData.w / 2} y={baroData.h - 5} fill="var(--muted)" fontSize="10" textAnchor="middle">
                Altitude h (0 to 50 km)
              </text>
              <text x={14} y={baroData.h / 2} fill="var(--muted)" fontSize="10" textAnchor="middle" transform={`rotate(-90 14 ${baroData.h / 2})`}>
                P / P₀
              </text>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
