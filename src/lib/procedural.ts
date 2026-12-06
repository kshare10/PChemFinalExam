import { ModuleId, QuestionItem } from "@/types/curriculum";

function randChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Generates fresh randomized numerical PChem problems anchored strictly to the required sections.
 */
export function generateProceduralQuestion(moduleFilter?: ModuleId): QuestionItem {
  const generators: Record<ModuleId, (() => QuestionItem)[]> = {
    "gases-ktg": [
      () => {
        const gases = [
          { name: "He", M: 0.004003 },
          { name: "N₂", M: 0.02801 },
          { name: "O₂", M: 0.03200 },
          { name: "CO₂", M: 0.04401 },
        ];
        const g = randChoice(gases);
        const T = randChoice([250, 298, 350, 400, 500]);
        const vrms = Math.sqrt((3 * 8.314 * T) / g.M);
        return {
          id: `gen-vrms-${Date.now()}-${Math.random()}`,
          moduleId: "gases-ktg",
          sectionId: "2.3",
          source: "Practice Exercise",
          kind: "numerical",
          difficulty: 2,
          title: `Infinite Drill: v_rms of ${g.name} at ${T} K`,
          prompt: `Calculate the root-mean-square speed $v_{\\text{rms}}$ (in $\\text{m s}^{-1}$) of ${g.name} ($\\mathcal{M} = ${(g.M * 1000).toFixed(2)}\\text{ g mol}^{-1}$) at $T = ${T}\\text{ K}$.`,
          numericTarget: { value: Number(vrms.toFixed(1)), tolerancePercent: 2, unit: "m/s" },
          hints: [`Convert $\\mathcal{M} = ${g.M}\\text{ kg mol}^{-1}$ and apply $v_{\\text{rms}} = \\sqrt{3RT/\\mathcal{M}}$.`],
          fullSolution: [`$v_{\\text{rms}} = \\sqrt{3(8.314)(${T})/${g.M}} = ${vrms.toFixed(1)}\\text{ m s}^{-1}$.`],
        };
      },
      () => {
        const hKm = randChoice([10, 15, 20, 25, 35]);
        const P0 = randChoice([0.20, 0.78, 1.00]);
        const T = randChoice([273, 290, 298]);
        const M = 0.0290;
        const P = P0 * Math.exp((-9.81 * M * hKm * 1000) / (8.314 * T));
        return {
          id: `gen-baro-${Date.now()}-${Math.random()}`,
          moduleId: "gases-ktg",
          sectionId: "2.6",
          source: "Practice Exercise",
          kind: "numerical",
          difficulty: 2,
          title: `Infinite Drill: Barometric Pressure at ${hKm} km`,
          prompt: `Using the barometric formula with $\\mathcal{M}_{\\text{air}} = 0.0290\\text{ kg mol}^{-1}$ and constant $T = ${T}\\text{ K}$, find the pressure (in atm) at $h = ${hKm}\\text{ km}$ when sea-level pressure is $P_0 = ${P0}\\text{ atm}$.`,
          numericTarget: { value: Number(P.toPrecision(3)), tolerancePercent: 4, unit: "atm" },
          hints: [`$P = P_0\\,e^{-g\\mathcal{M}h/(RT)}$ with $h = ${hKm * 1000}\\text{ m}$.`],
          fullSolution: [`$P = ${P0}\\,e^{-(9.81)(0.0290)(${hKm * 1000})/[(8.314)(${T})]} = ${P.toPrecision(3)}\\text{ atm}$.`],
        };
      },
    ],
    thermodynamics: [
      () => {
        const n = randChoice([1.0, 1.5, 2.0, 2.5]);
        const T = randChoice([273, 298, 320, 350]);
        const ratio = randChoice([2, 3, 4, 5]);
        const w = (-n * 8.314 * T * Math.log(ratio)) / 1000;
        return {
          id: `gen-iso-${Date.now()}-${Math.random()}`,
          moduleId: "thermodynamics",
          sectionId: "3.1",
          source: "Practice Exercise",
          kind: "numerical",
          difficulty: 2,
          title: "Infinite Drill: Reversible Isothermal Work",
          prompt: `$${n.toFixed(1)}\\text{ mol}$ of an ideal gas at $${T}\\text{ K}$ expands isothermally and reversibly to $${ratio}\\times$ its initial volume. Calculate $w$ (in kJ, include sign).`,
          numericTarget: { value: Number(w.toFixed(2)), tolerancePercent: 3, unit: "kJ" },
          hints: [`$w = -nRT\\ln(V_2/V_1)$ with $R = 8.314\\text{ J K}^{-1}\\text{ mol}^{-1}$, then $\\div 1000$.`],
          fullSolution: [`$w = -(${n.toFixed(1)})(8.314)(${T})\\ln(${ratio})/1000 = ${w.toFixed(2)}\\text{ kJ}$.`],
        };
      },
      () => {
        const dH = randChoice([85, 120, 160, 210]);
        const dS = randChoice([110, 145, 180, 220]);
        const Tsw = (dH * 1000) / dS;
        return {
          id: `gen-gibbs-${Date.now()}-${Math.random()}`,
          moduleId: "thermodynamics",
          sectionId: "5.1",
          source: "Practice Exercise",
          kind: "numerical",
          difficulty: 2,
          title: "Infinite Drill: Gibbs Switch-Over Temperature",
          prompt: `A reaction has $\\Delta H^\\circ = +${dH}\\text{ kJ mol}^{-1}$ and $\\Delta S^\\circ = +${dS}\\text{ J K}^{-1}\\text{ mol}^{-1}$. Above what temperature $T$ (in K) does it become spontaneous?`,
          numericTarget: { value: Math.round(Tsw), tolerancePercent: 2, unit: "K" },
          hints: ["Set $\\Delta G = 0 \\Rightarrow T = \\Delta H / \\Delta S$ (convert $\\Delta H$ to J!)."],
          fullSolution: [`$T = ${dH * 1000} / ${dS} = ${Tsw.toFixed(0)}\\text{ K}$.`],
        };
      },
    ],
    "electrolytes-electrochem": [
      () => {
        const salts = [
          { name: "NaCl", nuP: 1, zP: 1, nuM: 1, zM: 1 },
          { name: "MgCl₂", nuP: 1, zP: 2, nuM: 2, zM: 1 },
          { name: "Na₂SO₄", nuP: 2, zP: 1, nuM: 1, zM: 2 },
          { name: "CuSO₄", nuP: 1, zP: 2, nuM: 1, zM: 2 },
        ];
        const s = randChoice(salts);
        const m = randChoice([0.005, 0.01, 0.02, 0.05]);
        const I = 0.5 * (m * s.nuP * s.zP ** 2 + m * s.nuM * s.zM ** 2);
        const gamma = Math.pow(10, -0.509 * s.zP * s.zM * Math.sqrt(I));
        return {
          id: `gen-dh-${Date.now()}-${Math.random()}`,
          moduleId: "electrolytes-electrochem",
          sectionId: "7.5",
          source: "Practice Exercise",
          kind: "numerical",
          difficulty: 2,
          title: `Infinite Drill: Debye–Hückel γ± for ${m} m ${s.name}`,
          prompt: `Compute the mean activity coefficient $\\gamma_\\pm$ for $${m}\\text{ m}$ aqueous $\\text{${s.name}}$ at $298\\text{ K}$ using the Debye–Hückel limiting law.`,
          numericTarget: { value: Number(gamma.toFixed(3)), tolerancePercent: 3, unit: "unitless" },
          hints: [
            `First find $I = ${I.toFixed(4)}\\text{ m}$.`,
            `Then $\\log_{10}\\gamma_\\pm = -0.509(${s.zP * s.zM})\\sqrt{${I.toFixed(4)}}$, and $\\gamma_\\pm = 10^{\\text{ans}}$.`,
          ],
          fullSolution: [`$I = ${I.toFixed(4)}\\text{ m} \\Rightarrow \\gamma_\\pm = ${gamma.toFixed(3)}$.`],
        };
      },
      () => {
        const cDil = randChoice([0.02, 0.05, 0.10, 0.15]);
        const cConc = randChoice([0.50, 1.0, 1.5, 2.0]);
        const nu = randChoice([1, 2]);
        const E = -(0.0257 / nu) * Math.log(cDil / cConc);
        return {
          id: `gen-conc-${Date.now()}-${Math.random()}`,
          moduleId: "electrolytes-electrochem",
          sectionId: "9.5",
          source: "Practice Exercise",
          kind: "numerical",
          difficulty: 2,
          title: "Infinite Drill: Concentration Cell EMF",
          prompt: `A concentration cell at $298\\text{ K}$ ($\\nu = ${nu}$) has $[M^{${nu}+}]_{\\text{anode}} = ${cDil}\\text{ M}$ and $[M^{${nu}+}]_{\\text{cathode}} = ${cConc}\\text{ M}$. Find the cell emf $E$ (in V).`,
          numericTarget: { value: Number(E.toFixed(4)), tolerancePercent: 3, unit: "V" },
          hints: [`$E = -(0.0257/${nu})\\ln(${cDil}/${cConc})$.`],
          fullSolution: [`$E = -(0.0257/${nu})\\ln(${cDil}/${cConc}) = ${E.toFixed(4)}\\text{ V}$.`],
        };
      },
    ],
    kinetics: [
      () => {
        const Ea = randChoice([45, 55, 75, 95, 110]); // kJ/mol
        const T1 = randChoice([290, 298, 310]);
        const T2 = T1 + randChoice([15, 25, 35]);
        const ratio = Math.exp(((Ea * 1000) / 8.314) * (1 / T1 - 1 / T2));
        return {
          id: `gen-arrh-${Date.now()}-${Math.random()}`,
          moduleId: "kinetics",
          sectionId: "15.5",
          source: "Practice Exercise",
          kind: "numerical",
          difficulty: 2,
          title: "Infinite Drill: Arrhenius Rate Ratio k₂/k₁",
          prompt: `A reaction has $E_a = ${Ea}\\text{ kJ mol}^{-1}$. By what factor $k_2 / k_1$ does the rate constant increase when heated from $T_1 = ${T1}\\text{ K}$ to $T_2 = ${T2}\\text{ K}$?`,
          numericTarget: { value: Number(ratio.toFixed(2)), tolerancePercent: 3, unit: "ratio" },
          hints: [`$\\ln(k_2/k_1) = \\frac{${Ea * 1000}}{8.314}\\left(\\frac{1}{${T1}} - \\frac{1}{${T2}}\\right)$, then take $e^{\\text{ans}}$.`],
          fullSolution: [`$k_2/k_1 = \\exp\\left[\\frac{${Ea * 1000}}{8.314}\\left(\\frac{1}{${T1}} - \\frac{1}{${T2}}\\right)\\right] = ${ratio.toFixed(2)}$.`],
        };
      },
      () => {
        const tHalf = randChoice([12, 25, 45, 80]);
        const pctLeft = randChoice([20, 30, 35, 65]);
        const k = Math.log(2) / tHalf;
        const t = -Math.log(pctLeft / 100) / k;
        return {
          id: `gen-1st-${Date.now()}-${Math.random()}`,
          moduleId: "kinetics",
          sectionId: "15.2",
          source: "Practice Exercise",
          kind: "numerical",
          difficulty: 2,
          title: "Infinite Drill: First-Order Decay Time",
          prompt: `A first-order reaction has half-life $t_{1/2} = ${tHalf}\\text{ min}$. How many minutes does it take until only $${pctLeft}\\%$ of the reactant remains?`,
          numericTarget: { value: Number(t.toFixed(1)), tolerancePercent: 3, unit: "min" },
          hints: [`$k = 0.69315/${tHalf}$, then $t = -\\ln(${pctLeft / 100})/k$.`],
          fullSolution: [`$k = ${k.toFixed(4)}\\text{ min}^{-1} \\Rightarrow t = -\\ln(${pctLeft / 100})/${k.toFixed(4)} = ${t.toFixed(1)}\\text{ min}$.`],
        };
      },
    ],
  };

  const pool = moduleFilter
    ? generators[moduleFilter]
    : Object.values(generators).flat();
  return randChoice(pool)();
}
