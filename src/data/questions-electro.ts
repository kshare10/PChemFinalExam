import { QuestionItem } from "@/types/curriculum";

export const QUESTIONS_ELECTRO: QuestionItem[] = [
  {
    id: "e-conc-1",
    moduleId: "electrolytes-electrochem",
    sectionId: "7.2",
    source: "Class Handout",
    kind: "conceptual",
    difficulty: 2,
    title: "Handout 4b Q7: Hydrated Mg²⁺ vs Ba²⁺ Size",
    prompt:
      "Even though bare $\\text{Mg}^{2+}$ ($0.65\\text{ Å}$) is much smaller than bare $\\text{Ba}^{2+}$ ($1.35\\text{ Å}$), hydrated $\\text{Mg}^{2+}$ is LARGER and moves slower in an electric field. Why?",
    options: [
      "$\\text{Ba}^{2+}$ forms covalent bonds with water that shrink its radius",
      "Same $+2$ charge packed into a smaller radius gives a stronger electric field, binding a larger, tighter hydration shell",
      "Water's dielectric constant $\\varepsilon = 78.54$ selectively repels $\\text{Ba}^{2+}$",
      "$\\text{Mg}^{2+}$ is a structure-breaking ion that lowers water viscosity",
    ],
    correctIndex: 1,
    fullSolution: [
      "Hydrated radius runs opposite to bare ionic radius for ions of the same charge: smaller bare ion $\\Rightarrow$ higher surface charge density $\\Rightarrow$ stronger ion–dipole pull on more water layers.",
    ],
  },
  {
    id: "e-conc-benzene",
    moduleId: "electrolytes-electrochem",
    sectionId: "7.2",
    source: "Practice Exercise",
    kind: "conceptual",
    difficulty: 1,
    title: "Why NaCl Dissolves in Water but Not Benzene",
    prompt:
      "Using Coulomb's law in a solvent ($F = \\frac{q_1 q_2}{4\\pi\\varepsilon_0\\varepsilon r^2}$) and molecular interactions, why does $\\text{NaCl}$ dissolve readily in water ($\\varepsilon = 78.54$) yet stay insoluble in benzene ($\\varepsilon = 4.6$)?",
    options: [
      "Benzene has a higher dielectric constant than water, repelling $\\text{Na}^+$",
      "Water reacts covalently with $\\text{Cl}^-$ to form HCl",
      "In benzene, thermal energy $k_B T$ is zero at $298\\text{ K}$",
      "Water is polar (ion–dipole hydration) and its high $\\varepsilon = 78.54$ weakens ion attraction $\\sim 80\\times$, whereas nonpolar benzene cannot solvate ions and its tiny $\\varepsilon$ leaves them tightly bound",
    ],
    correctIndex: 3,
    fullSolution: [
      "Water stabilizes separated ions via polar ion–dipole hydration and reduces electrostatic attraction by $1/\\varepsilon = 1/78.54$. Nonpolar benzene cannot solvate ions and only weakens the force by $1/4.6$.",
    ],
  },
  {
    id: "e-conc-struct",
    moduleId: "electrolytes-electrochem",
    sectionId: "7.2",
    source: "Practice Exercise",
    kind: "conceptual",
    difficulty: 2,
    title: "Structure-Making vs Structure-Breaking Ions & H⁺ Mobility",
    prompt:
      "Why do small/multivalent ions (like $\\text{Li}^+, \\text{Mg}^{2+}, \\text{F}^-$) increase water viscosity, and why does $\\text{H}^+$ conduct dramatically faster than $\\text{Na}^+$ despite strong hydration?",
    options: [
      "$\\text{H}^+$ forms neutral ion pairs that move freely through water",
      "Structure-making ions order water beyond the first shell (raising viscosity), whereas $\\text{H}^+$ hops between adjacent water molecules instead of dragging a bulky hydration shell",
      "Structure-making ions break hydrogen bonds; $\\text{H}^+$ has the smallest hydrated shell",
      "Large $\\pm 1$ ions like $\\text{Cs}^+$ and $\\text{Cl}^-$ increase viscosity most strongly",
    ],
    correctIndex: 1,
    fullSolution: [
      "Small or highly charged ions order outer water layers (viscosity up), while large $\\pm 1$ ions ($\\text{K}^+, \\text{Cs}^+, \\text{Cl}^-, \\text{NO}_3^-$) break local structure (viscosity down). $\\text{H}^+$ is the mobility exception because protons hop across H-bonds.",
    ],
  },
  {
    id: "e-conc-neg-s",
    moduleId: "electrolytes-electrochem",
    sectionId: "7.3",
    source: "Practice Exercise",
    kind: "conceptual",
    difficulty: 2,
    title: "Negative Standard Molar Entropies of Aqueous Ions",
    prompt:
      "In Table 7.5, $\\bar{S}^\\circ[\\text{Mg}^{2+}(aq)] = -138.1\\text{ J K}^{-1}\\text{ mol}^{-1}$ and $\\bar{S}^\\circ[\\text{Fe}^{3+}(aq)] = -315.9\\text{ J K}^{-1}\\text{ mol}^{-1}$. How can an ion have a NEGATIVE standard entropy without violating the Third Law?",
    options: [
      "Hydration is an endothermic process so $q_{\\text{rev}} < 0$",
      "They violate the Third Law because aqueous solutions are non-crystalline",
      "Multivalent ions have $W < 1$ microstates at $298\\text{ K}$",
      "Ion thermodynamic tables set $\\bar{S}^\\circ[\\text{H}^+(aq)] = 0$ as reference; small/highly charged ions order water even more strongly than $\\text{H}^+$",
    ],
    correctIndex: 3,
    fullSolution: [
      "Single-ion values are measured relative to $\\text{H}^+(aq) = 0$. Ions that organize water more tightly than $\\text{H}^+$ show negative relative $\\bar{S}^\\circ$; large $\\pm 1$ ions ($\\text{NO}_3^- = +146.4$) are positive.",
    ],
  },
  {
    id: "e-conc-wien",
    moduleId: "electrolytes-electrochem",
    sectionId: "7.5",
    source: "Practice Exercise",
    kind: "conceptual",
    difficulty: 2,
    title: "The Wien Effect & Ionic Atmosphere Proof",
    prompt:
      "How does the Wien effect (conductance jumping sharply at electric fields around $2\\times 10^5\\text{ V/cm}$) provide experimental proof of the Debye–Hückel ionic atmosphere?",
    options: [
      "High electric fields freeze water molecules into ice around the ion",
      "The field neutralizes cation and anion charges into ion pairs",
      "In an intense field, the central ion escapes in $\\sim 5\\times 10^{-9}\\text{ s}$—faster than the oppositely charged atmosphere can re-form ($10^{-7}\\text{ s}$)—removing the drag",
      "At high fields, $\\gamma_\\pm$ drops to zero so concentration rises",
    ],
    correctIndex: 2,
    fullSolution: [
      "Normally an asymmetrical lagging ionic atmosphere drags a moving ion back. Escaping faster than the $10^{-7}\\text{ s}$ relaxation time eliminates that drag, confirming the cloud exists.",
    ],
  },
  {
    id: "e-conc-salting",
    moduleId: "electrolytes-electrochem",
    sectionId: "7.5",
    source: "Class Handout",
    kind: "conceptual",
    difficulty: 2,
    title: "Handout 4b Q6: Salting In vs Salting Out",
    prompt:
      "Why does adding small amounts of an inert salt ($I < 0.5\\text{ M}$) INCREASE the solubility of $\\text{AgCl}$ or a protein (salting in), whereas high salt precipitates proteins (salting out)?",
    options: [
      "Added inert salt shares a common ion with $\\text{AgCl}$",
      "Low $I$ raises $\\gamma_\\pm > 1$; high $I$ forms covalent bonds with the protein",
      "Low $I$ lowers $\\gamma_\\pm$ via the ionic atmosphere so more solid dissolves to satisfy $K^\\circ_{sp} = \\gamma_\\pm^2 K_{sp}$; high $I$ ties up water hydrating the added salt, leaving too little free water for the protein",
      "Debye–Hückel predicts $\\gamma_\\pm$ increases linearly with $\\sqrt{I}$",
    ],
    correctIndex: 2,
    fullSolution: [
      "Salting in: $\\log(S/S^\\circ) = +0.509|z_+z_-|\\sqrt{I} > 0$. Salting out: the $-K'I$ term dominates at high $I$ as water is sequestered by ions like $\\text{Na}_2\\text{SO}_4$ or $(\\text{NH}_4)_2\\text{SO}_4$.",
    ],
  },
  {
    id: "e-trap-1",
    moduleId: "electrolytes-electrochem",
    sectionId: "7.5",
    source: "Class Handout",
    kind: "trap",
    difficulty: 2,
    title: "Handout 4c: pH of Salty Water (0.25 M KCl)",
    prompt:
      "Pure water contains $0.25\\text{ M}$ $\\text{KCl}$ at $25\\,^\\circ\\text{C}$ ($K_w = a_{\\text{H}^+} a_{\\text{OH}^-} = 10^{-14}$). Compare concentration-pH ($-\\log[\\text{H}_3\\text{O}^+]$) vs activity-pH ($-\\log a_{\\text{H}_3\\text{O}^+}$).",
    options: [
      "Activity pH drops to $6.75$, while concentration pH stays $7.00$",
      "Both pH definitions remain $7.00$ because $\\text{KCl}$ is a neutral salt",
      "Both pH definitions rise above $7.00$ because $\\gamma < 1$",
      "Activity pH stays $7.00$, while concentration pH drops to $6.75$ (since $\\gamma = 0.557$ raises $[\\text{H}_3\\text{O}^+]$)",
    ],
    correctIndex: 3,
    trapWarning: "K_w is thermodynamic (activity-based)! When γ drops to 0.557, [H₃O⁺] must rise to 10⁻⁷ / 0.557 = 1.80×10⁻⁷ M to keep a = 10⁻⁷.",
    fullSolution: [
      "$I = 0.25\\text{ M} \\Rightarrow \\log\\gamma = -0.509\\sqrt{0.25} = -0.2545 \\Rightarrow \\gamma = 0.557$.",
      "$\\gamma[\\text{H}_3\\text{O}^+] = 10^{-7} \\Rightarrow [\\text{H}_3\\text{O}^+] = 1.80\\times 10^{-7}\\text{ M} \\Rightarrow \\text{pH}_{\\text{conc}} = 6.75$, while $\\text{pH}_{\\text{act}} = 7.00$.",
    ],
  },
  {
    id: "e-conc-anode",
    moduleId: "electrolytes-electrochem",
    sectionId: "9.1",
    source: "Textbook HW",
    kind: "conceptual",
    difficulty: 2,
    title: "HW 9.30: Why Anions Migrate Toward the Negative Anode",
    prompt:
      "In a working Daniell cell ($\\text{Zn} | \\text{Zn}^{2+} || \\text{Cu}^{2+} | \\text{Cu}$), the zinc anode metal is negatively charged, yet anions from the salt bridge migrate TOWARD the anode compartment. Why?",
    options: [
      "The porous plug blocks cations from entering the cathode compartment",
      "Negative electrons leave the metal and enter the salt bridge",
      "Oxidation ($\\text{Zn} \\to \\text{Zn}^{2+} + 2e^-$) builds up positive $\\text{Zn}^{2+}$ ions in the solution adjacent to the electrode, attracting anions to maintain electroneutrality",
      "Anions are oxidized directly at the copper cathode",
    ],
    correctIndex: 2,
    fullSolution: [
      "Electrons stay in the metal/wire; the surrounding solution accumulates positive $\\text{Zn}^{2+}$ charge, which draws salt-bridge anions into the anode compartment.",
    ],
  },
  {
    id: "e-trap-2",
    moduleId: "electrolytes-electrochem",
    sectionId: "9.2",
    source: "Textbook HW",
    kind: "trap",
    difficulty: 2,
    title: "HW 9.4: Doubling the Cell Reaction",
    prompt:
      "If you multiply the Daniell cell equation by $2$ ($2\\text{Zn} + 2\\text{Cu}^{2+} \\to 2\\text{Zn}^{2+} + 2\\text{Cu}$), which quantities DO double?",
    options: [
      "$E^\\circ$, $E$, and $\\nu$ all double",
      "$\\nu$ and $\\ln Q$ double (while $E^\\circ$ and $E$ stay unchanged, and $Q$ is squared)",
      "Only $E^\\circ$ doubles; $\\nu$ stays $2$",
      "$\\nu$ doubles and $Q$ doubles, so $E$ is halved",
    ],
    correctIndex: 1,
    trapWarning: "E and E° are intensive! Doubling ν cancels doubling ln Q inside (RT/νF) ln Q.",
    fullSolution: [
      "$\\nu$ goes from $2 \\to 4$ (doubles); $Q = ([\\text{Zn}^{2+}]/[\\text{Cu}^{2+}])^2$ is squared, so $\\ln Q$ doubles; $E^\\circ$ and $E$ are unchanged.",
    ],
  },
  {
    id: "e-conc-redox-str",
    moduleId: "electrolytes-electrochem",
    sectionId: "9.2",
    source: "Practice Exercise",
    kind: "conceptual",
    difficulty: 1,
    title: "Oxidizing & Reducing Power in Table 9.1",
    prompt:
      "In Table 9.1, $\\text{F}_2 + 2e^- \\to 2\\text{F}^-$ has $E^\\circ = +2.87\\text{ V}$ and $\\text{Li}^+ + e^- \\to \\text{Li}$ has $E^\\circ = -3.05\\text{ V}$. Which species is the strongest reducing agent?",
    options: [
      "$\\text{Li}^+(aq)$ ion",
      "$\\text{F}_2(g)$ (most positive $E^\\circ$)",
      "$\\text{F}^-(aq)$ ion",
      "$\\text{Li}(s)$ metal (most negative $E^\\circ$ means its reverse oxidation is most favorable)",
    ],
    correctIndex: 3,
    fullSolution: [
      "More positive $E^\\circ \\Rightarrow$ stronger oxidizing agent ($\\text{F}_2$). More negative $E^\\circ \\Rightarrow$ reduced form ($\\text{Li}$) is the strongest reducing agent.",
    ],
  },
  {
    id: "e-conc-cv",
    moduleId: "electrolytes-electrochem",
    sectionId: "9.3",
    source: "Quiz 8",
    kind: "conceptual",
    difficulty: 3,
    title: "Quiz 8 Q2: ΔS° and ΔH° from Cyclic Voltammetry",
    prompt:
      "How do you extract $\\Delta_r S^\\circ$ and $\\Delta_r H^\\circ$ for an electron-transfer protein (such as cytochrome P450) using cyclic voltammetry at several temperatures?",
    options: [
      "Find $E^\\circ$ (midpoint of oxidation & reduction peaks) at each $T$; plot $E^\\circ$ vs $T$ so slope gives $\\Delta_r S^\\circ = \\nu F (\\partial E^\\circ / \\partial T)_P$, then $\\Delta_r G^\\circ = -\\nu F E^\\circ$ and $\\Delta_r H^\\circ = \\Delta_r G^\\circ + T\\Delta_r S^\\circ$",
      "Use $\\Delta_r S^\\circ = -\\nu F E^\\circ / T$ at a single temperature",
      "Add the oxidation and reduction peak voltages to get $\\Delta_r S^\\circ$ directly",
      "Measure peak current vs scan rate; slope equals $\\Delta_r H^\\circ$",
    ],
    correctIndex: 0,
    fullSolution: [
      "Quiz 8 Q2: midpoint between the CV anodic and cathodic peaks gives $E^\\circ(T)$. Plotting $E^\\circ$ vs $T$ gives $\\Delta_r S^\\circ = \\nu F (\\partial E^\\circ / \\partial T)_P$, from which $\\Delta_r G^\\circ$ and $\\Delta_r H^\\circ$ follow without calorimetry (HW 9.36).",
    ],
  },
  {
    id: "e-conc-li",
    moduleId: "electrolytes-electrochem",
    sectionId: "9.4",
    source: "Textbook Example",
    kind: "conceptual",
    difficulty: 2,
    title: "Measuring E° for Water-Reactive Metals & Reference Electrodes",
    prompt:
      "Why can't $E^\\circ(\\text{Li}^+/\\text{Li}) = -3.05\\text{ V}$ be measured directly with a lithium rod in aqueous $\\text{LiCl}$, and what keeps a calomel reference electrode's potential constant?",
    options: [
      "Lithium has $E^\\circ = 0$ vs SHE; calomel uses a glass bulb selective for $\\text{H}^+$",
      "Lithium reacts violently with water (so $E^\\circ$ comes from thermochemical $\\Delta_r G^\\circ / -\\nu F$); saturated $\\text{KCl}$ locks $[\\text{Cl}^-]$ constant in a calomel electrode",
      "Lithium's $\\nu = 2$ makes Nernst undefined in water",
      "Lithium dissolves only in benzene; calomel uses $\\text{Pt} | \\text{H}_2$",
    ],
    correctIndex: 1,
    fullSolution: [
      "Water-reactive metals (alkali, $\\text{Ca, Sr, Ba}$) cannot use simple metal electrodes in water—their $E^\\circ$ is computed from $\\Delta_r H^\\circ$ and $\\Delta_r S^\\circ$. Calomel ($\\text{Pt}|\\text{Hg}|\\text{Hg}_2\\text{Cl}_2|\\text{Cl}^-$) maintains fixed $[\\text{Cl}^-]$ via saturated $\\text{KCl}$.",
    ],
  },
  {
    id: "e-conc-2",
    moduleId: "electrolytes-electrochem",
    sectionId: "9.5",
    source: "Textbook HW",
    kind: "conceptual",
    difficulty: 2,
    title: "HW 9.24: Identifying Mercury(I) via Concentration Cell",
    prompt:
      "A mercury concentration cell $\\text{Hg}|\\text{soln A}(0.263\\text{ g/L})||\\text{soln B}(2.63\\text{ g/L})|\\text{Hg}$ gives $E = 0.0289\\text{ V}$ at $18\\,^\\circ\\text{C}$ ($291.15\\text{ K}$). Why does this prove the ion is $\\text{Hg}_2^{2+}$ rather than $\\text{Hg}^+$?",
    options: [
      "At $291.15\\text{ K}$, $-(RT/F)\\ln(0.100) = 0.0578\\text{ V}$; getting half that ($0.0289\\text{ V}$) requires $\\nu = 2$ ($\\text{Hg}_2^{2+}$)",
      "Because concentration cells only work for divalent ions",
      "Because $0.263/2.63 = 0.100$ makes $\\nu = 1$ give $0.0145\\text{ V}$",
      "Because $\\text{Hg}^+$ has $E^\\circ = 0.0289\\text{ V}$ while $\\text{Hg}_2^{2+}$ has $E^\\circ = 0$",
    ],
    correctIndex: 0,
    fullSolution: [
      "$E = -(RT/\\nu F)\\ln(0.100)$. With $T = 291.15\\text{ K}$, $RT/F = 0.02509\\text{ V}$, so $\\nu=1$ gives $0.0578\\text{ V}$ while $\\nu=2$ gives $0.0289\\text{ V}$ (exact match!).",
    ],
  },
  {
    id: "e-conc-fuel",
    moduleId: "electrolytes-electrochem",
    sectionId: "9.5",
    source: "Practice Exercise",
    kind: "conceptual",
    difficulty: 2,
    title: "Concentration Cell Direction & Fuel Cell Efficiency",
    prompt:
      "In a concentration cell, which compartment is the cathode, and why can an $\\text{H}_2$–$\\text{O}_2$ or propane fuel cell exceed the Carnot efficiency limit?",
    options: [
      "The cathode is determined by whichever side has a larger metal rod",
      "Both sides start at equal concentration; fuel cells use a Carnot cycle in reverse",
      "The more dilute compartment is the cathode; fuel cells operate at $T_1 = 0\\text{ K}$",
      "The more concentrated compartment is ALWAYS the cathode ($E > 0$ until equalized); fuel cells bypass combustion heat and convert $\\Delta G$ directly into electrical work ($-\\nu FE$)",
    ],
    correctIndex: 3,
    fullSolution: [
      "Dilution runs spontaneously ($[\\text{conc}] \\to [\\text{dilute}]$), so the concentrated side receives electrons and reduces ions (cathode). Fuel cells are isothermal electrochemical devices, not heat engines.",
    ],
  },
  // High-yield Calculation / Problem-Solving Questions (with Desmos Scientific Calculator omnipresent!)
  {
    id: "e-num-1",
    moduleId: "electrolytes-electrochem",
    sectionId: "7.5",
    source: "Class Handout",
    kind: "numerical",
    difficulty: 2,
    title: "Handout 4b Q1: Ionic Strength of FeCl₃ + FeCl₂ Mixture",
    prompt:
      "A solution is $0.10\\text{ M}$ $\\text{FeCl}_3$ and $0.20\\text{ M}$ $\\text{FeCl}_2$ (fully dissociated). Compute the total ionic strength $I$ (in M).",
    numericTarget: { value: 1.2, tolerancePercent: 2, unit: "M" },
    hints: [
      "List EVERY ion: $[\\text{Fe}^{3+}] = 0.10$, $[\\text{Fe}^{2+}] = 0.20$, $[\\text{Cl}^-] = 0.30 + 0.40 = 0.70\\text{ M}$.",
      "Plug into $I = \\frac{1}{2}\\sum m_i z_i^2$ (remember $z^2 = 9$ for $\\text{Fe}^{3+}$ and $4$ for $\\text{Fe}^{2+}$!).",
    ],
    fullSolution: [
      "$I = \\frac{1}{2}[(0.10)(3)^2 + (0.20)(2)^2 + (0.70)(1)^2] = \\frac{1}{2}(0.90 + 0.80 + 0.70) = 1.2\\text{ M}$.",
    ],
  },
  {
    id: "e-multi-1",
    moduleId: "electrolytes-electrochem",
    sectionId: "7.5",
    source: "Textbook HW",
    kind: "multi-step",
    difficulty: 3,
    title: "HW 7.12: Calcium Oxalate Apparent vs Thermodynamic Solubility",
    prompt:
      "Calcium oxalate ($\\text{CaC}_2\\text{O}_4$, $2:2$ salt) has $K_{sp} = 3.0\\times 10^{-9}$ at $25\\,^\\circ\\text{C}$. Find its apparent solubility $S$ and thermodynamic solubility $S^\\circ$ in pure water.",
    steps: [
      {
        prompt: "Step 1: Compute apparent solubility $S = \\sqrt{K_{sp}}$ (in M, e.g. 5.48e-5).",
        hint: "Ignore activities first: $S^2 = 3.0\\times 10^{-9}$.",
        numericTarget: { value: 5.48e-5, tolerancePercent: 3, unit: "M" },
        explanation: "$S = \\sqrt{3.0\\times 10^{-9}} = 5.48\\times 10^{-5}\\text{ M}$.",
      },
      {
        prompt: "Step 2: Using $I = 2.19\\times 10^{-4}\\text{ M}$ from the dissolved $\\pm 2$ ions, compute $\\gamma_\\pm$ via Debye–Hückel.",
        hint: "$\\log_{10}\\gamma_\\pm = -0.509\\,|z_+ z_-|\\sqrt{I}$ with $|z_+ z_-| = 4$. Then $\\gamma_\\pm = 10^{\\text{ans}}$.",
        numericTarget: { value: 0.933, tolerancePercent: 2, unit: "unitless" },
        explanation: "$\\log\\gamma_\\pm = -0.509(4)\\sqrt{2.19\\times 10^{-4}} = -0.0301 \\Rightarrow \\gamma_\\pm = 0.933$.",
      },
      {
        prompt: "Step 3: Compute thermodynamic solubility $S^\\circ = \\gamma_\\pm S$ (in M, e.g. 5.1e-5).",
        hint: "$K^\\circ_{sp} = \\gamma_\\pm^2 K_{sp}$ so $S^\\circ = \\sqrt{K^\\circ_{sp}} = \\gamma_\\pm S$.",
        numericTarget: { value: 5.11e-5, tolerancePercent: 3, unit: "M" },
        explanation: "$S^\\circ = 0.933 \\times 5.48\\times 10^{-5} = 5.1\\times 10^{-5}\\text{ M}$ ($S^\\circ \\le S$).",
      },
    ],
    fullSolution: [
      "$S = 5.48\\times 10^{-5}\\text{ M}$; $I = \\frac{1}{2}[5.48\\times 10^{-5}(4)\\times 2] = 2.19\\times 10^{-4}\\text{ M}$.",
      "$\\log\\gamma_\\pm = -0.509(4)\\sqrt{2.19\\times 10^{-4}} = -0.0301 \\Rightarrow \\gamma_\\pm = 0.933 \\Rightarrow S^\\circ = 5.1\\times 10^{-5}\\text{ M}$.",
    ],
  },
  {
    id: "e-num-3",
    moduleId: "electrolytes-electrochem",
    sectionId: "9.3",
    source: "Textbook HW",
    kind: "numerical",
    difficulty: 2,
    title: "HW 9.6: Combining Half-Reactions for Cu⁺/Cu",
    prompt:
      "Given $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.342\\text{ V}$ ($\\nu=2$) and $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}^+) = +0.153\\text{ V}$ ($\\nu=1$), find $E^\\circ$ (in V) for $\\text{Cu}^+ + e^- \\to \\text{Cu}$.",
    numericTarget: { value: 0.531, tolerancePercent: 2, unit: "V" },
    trapWarning: "NEVER subtract 0.342 − 0.153 directly! Convert to ΔG° = −νFE° first.",
    hints: ["$E_3^\\circ = [2(0.342) - 1(0.153)] / 1$."],
    fullSolution: [
      "$\\Delta G_3^\\circ = \\Delta G_1^\\circ - \\Delta G_2^\\circ \\Rightarrow \\nu_3 E_3^\\circ = \\nu_1 E_1^\\circ - \\nu_2 E_2^\\circ$.",
      "$E_3^\\circ = [2(0.342) - 1(0.153)] / 1 = +0.531\\text{ V}$.",
    ],
  },
  {
    id: "e-multi-2",
    moduleId: "electrolytes-electrochem",
    sectionId: "9.3",
    source: "Textbook HW",
    kind: "multi-step",
    difficulty: 2,
    title: "HW 9.28: Pt|Sn⁴⁺,Sn²⁺ with Tl Rod (Nernst)",
    prompt:
      "A cell couples $\\text{Sn}^{4+}/\\text{Sn}^{2+}$ ($E^\\circ = +0.151\\text{ V}$) with $\\text{Tl}^+/\\text{Tl}$ ($E^\\circ = -0.336\\text{ V}$) at $25\\,^\\circ\\text{C}$.",
    steps: [
      {
        prompt: "Step 1: Find standard cell emf $E^\\circ$ (in V) for the spontaneous reaction $\\text{Sn}^{4+} + 2\\text{Tl} \\to \\text{Sn}^{2+} + 2\\text{Tl}^+$.",
        hint: "$E^\\circ = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = 0.151 - (-0.336)$.",
        numericTarget: { value: 0.487, tolerancePercent: 2, unit: "V" },
        explanation: "$E^\\circ = 0.151 - (-0.336) = +0.487\\text{ V}$, with $\\nu = 2$.",
      },
      {
        prompt: "Step 2: Now suppose $[\\text{Tl}^+] = 10.0\\text{ M}$ while $[\\text{Sn}^{4+}] = [\\text{Sn}^{2+}] = 1.0\\text{ M}$. Compute $E$ (in V) at $25\\,^\\circ\\text{C}$.",
        hint: "Write $Q = [\\text{Sn}^{2+}][\\text{Tl}^+]^2 / [\\text{Sn}^{4+}] = 100$ (don't forget the square!), then $E = 0.487 - (0.0257/2)\\ln 100$.",
        numericTarget: { value: 0.428, tolerancePercent: 2, unit: "V" },
        explanation: "$E = 0.487 - 0.01285 \\ln 100 = 0.487 - 0.0592 = 0.428\\text{ V}$.",
      },
    ],
    fullSolution: [
      "$E^\\circ = 0.487\\text{ V}$, $\\nu = 2$, $K = e^{2(96485)(0.487)/(8.314\\times 298.15)} = 3.0\\times 10^{16}$.",
      "At $[\\text{Tl}^+] = 10\\text{ M}$, $Q = 10^2 = 100 \\Rightarrow E = 0.487 - (0.0257/2)\\ln 100 = 0.428\\text{ V}$.",
    ],
  },
  {
    id: "e-num-4",
    moduleId: "electrolytes-electrochem",
    sectionId: "9.3",
    source: "Quiz 8",
    kind: "numerical",
    difficulty: 3,
    title: "Quiz 8 Q4: Activity Coefficient γ± from HCl Cell",
    prompt:
      "For $\\text{Pt}|\\text{H}_2(1\\text{ atm})|\\text{HCl}(m)|\\text{AgCl}(s)|\\text{Ag}$, $E^\\circ = 0.222\\text{ V}$ at $25\\,^\\circ\\text{C}$. When $m = 0.124\\text{ mol/kg}$, $E = 0.342\\text{ V}$. Find $\\gamma_\\pm$.",
    numericTarget: { value: 0.780, tolerancePercent: 3, unit: "unitless" },
    hints: [
      "$\\nu = 1$, $Q = a(\\text{H}^+)a(\\text{Cl}^-) = (\\gamma_\\pm m)^2$.",
      "$E = E^\\circ - (2RT/F)\\ln(\\gamma_\\pm m) = 0.222 - 0.05138\\ln(\\gamma_\\pm m)$.",
    ],
    fullSolution: [
      "$\\ln(\\gamma_\\pm m) = (0.222 - 0.342)/0.05138 = -2.335 \\Rightarrow \\gamma_\\pm m = 0.0968$.",
      "$\\gamma_\\pm = 0.0968 / 0.124 = 0.780$.",
    ],
  },
];
