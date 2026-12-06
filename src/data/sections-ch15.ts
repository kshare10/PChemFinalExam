import { SectionContent } from "@/types/curriculum";

export const SECTIONS_CH15: SectionContent[] = [
  {
    id: "15.1",
    chapter: 15,
    moduleId: "kinetics",
    title: "Reaction Rate",
    coreIdea:
      "Instantaneous reaction rate is normalized by each species' stoichiometric coefficient so every reactant and product reports the exact same positive rate in M s⁻¹.",
    keyBullets: [
      "Thermodynamics tells whether (ΔG < 0); kinetics tells how fast and by what mechanism.",
      "For aA + bB → cC + dD: divide −d[reactant]/dt and +d[product]/dt by stoichiometric coefficients.",
      "Use instantaneous slope (tangent) because rates slow as reactants are consumed.",
    ],
    equations: [
      {
        id: "eq-15.1",
        title: "Normalized Reaction Rate",
        eqNumber: "Eq. 15.1",
        latex: "\\text{rate} = -\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = \\frac{1}{c}\\frac{d[C]}{dt} = \\frac{1}{d}\\frac{d[D]}{dt}",
        whenToUse: "Converting consumption/formation rate of one species to the overall reaction rate or another species.",
        variables: [
          { symbol: "a, b, c, d", meaning: "Balanced equation coefficients", unit: "dimensionless" },
          { symbol: "rate", meaning: "Reaction rate (always positive)", unit: "M s⁻¹" },
        ],
        pitfall: "Forgetting to divide by the coefficient! In 2N₂O₅ → 4NO₂ + O₂, NO₂ forms 4× faster than O₂.",
      },
    ],
    checkpoints: [
      {
        id: "cp-15.1-1",
        question: "In 2N₂O₅ → 4NO₂ + O₂, if [N₂O₅] drops at 0.010 M s⁻¹, how fast does NO₂ form?",
        answer: "Rate = ½(0.010) = 0.0050 M s⁻¹, so d[NO₂]/dt = 4 × 0.0050 = 0.020 M s⁻¹.",
        whyItMatters: "Core stoichiometry check.",
      },
    ],
  },
  {
    id: "15.2",
    chapter: 15,
    moduleId: "kinetics",
    title: "Reaction Order, Integrated Rate Laws & Half-Lives",
    coreIdea:
      "Orders x, y in rate = k[A]^x[B]^y come ONLY from experiment (never balanced coefficients); zero, first, and second order each have a unique straight-line plot, half-life scaling, and unit for k.",
    keyBullets: [
      "Only temperature and catalysts (or solvent/mechanism) change k—concentration NEVER changes k!",
      "Zero order (saturated catalyst surface, e.g., NH₃ or PH₃ on W): [A] = [A]₀ − kt; plot [A] vs t (slope −k); t½ = [A]₀/(2k); k in M s⁻¹.",
      "First order (radioactive decay, N₂O₅, AIBN): ln([A]/[A]₀) = −kt; plot ln[A] vs t (slope −k); t½ = 0.693/k (INDEPENDENT of [A]₀!); k in s⁻¹.",
      "Second order (one reactant): 1/[A] = 1/[A]₀ + kt; plot 1/[A] vs t (slope +k); t½ = 1/(k[A]₀) (doubles each successive half-life!); k in M⁻¹ s⁻¹.",
      "Second order (A + B, [A]₀ ≠ [B]₀): [1/([B]₀−[A]₀)] ln([B][A]₀ / ([A][B]₀)) = kt (Eq. 15.14). Pseudo-first order (huge excess of B, e.g. 55.5 M H₂O): k_obs = k'[H₂O].",
      "4 ways to find order: (1) Integration/linear plot, (2) Initial rates (log v = n log[A] + log k), (3) Half-life scaling t½ ∝ 1/[A]₀^(n−1), (4) Isolation method.",
    ],
    equations: [
      {
        id: "eq-15.2-15.17",
        title: "Zero, First, Second & Pseudo-First Order Laws",
        eqNumber: "Eq. 15.2–15.17",
        latex:
          "[A] = [A]_0 - kt \\quad|\\quad \\ln\\frac{[A]}{[A]_0} = -kt,\\; t_{1/2} = \\frac{0.693}{k} \\quad|\\quad \\frac{1}{[A]} = \\frac{1}{[A]_0} + kt,\\; t_{1/2} = \\frac{1}{k[A]_0}",
        whenToUse: "Identifying reaction order from plots/half-lives and solving [A](t) or t.",
        variables: [
          { symbol: "k", meaning: "Rate constant (units: M^(1−n) s⁻¹)", unit: "depends on order n" },
          { symbol: "t½", meaning: "Time for [A] to halve", unit: "s, min, or yr" },
        ],
        pitfall: "Integrated rate laws use ln (natural log), whereas the differential log v vs log[A] plot can use log₁₀. Also remember 2nd order slope is +k, while 0th/1st are −k!",
      },
    ],
    tables: [
      {
        title: "Integrated Rate Law Diagnostic Table (Table 15.2)",
        headers: ["Order", "Rate Law", "Integrated Form", "Linear Plot (Slope)", "Half-Life", "Units of k"],
        rows: [
          ["0", "k", "[A] = [A]₀ − kt", "[A] vs t (−k)", "[A]₀ / (2k)", "M s⁻¹"],
          ["1", "k[A]", "ln([A]/[A]₀) = −kt", "ln[A] vs t (−k)", "0.693 / k", "s⁻¹"],
          ["2 (A→P)", "k[A]²", "1/[A] = 1/[A]₀ + kt", "1/[A] vs t (+k)", "1 / (k[A]₀)", "M⁻¹ s⁻¹"],
          ["2 (A+B)", "k[A][B]", "Eq. 15.14 ([A]₀≠[B]₀)", "ln([B][A]₀/[A][B]₀) vs t", "—", "M⁻¹ s⁻¹"],
        ],
      },
    ],
    workedExamples: [
      {
        id: "ex-15.1",
        label: "Example 15.1",
        title: "AIBN decomposition tracked by absorbance",
        given: "Absorbance at 350 nm: A₀ = 1.50, A_∞ = 0.40 (non-reacting residual).",
        steps: [
          "Subtract A_∞ so signal reflects only AIBN: ln[(A_t − A_∞)/(A₀ − A_∞)] = −kt.",
          "Straight line slope = −1.24 × 10⁻⁴ s⁻¹ → first order, k = 1.24 × 10⁻⁴ s⁻¹.",
        ],
        answer: "First order, k = 1.24 × 10⁻⁴ s⁻¹",
      },
    ],
    checkpoints: [
      {
        id: "cp-15.2-1",
        question: "A reaction starts at 1.00 M and reaches 0.50 M at 20 s, 0.25 M at 60 s, and 0.125 M at 140 s. What is the order?",
        answer: "Successive half-lives are 20 s, 40 s, 80 s (doubling each time) → second order!",
        whyItMatters: "Tests half-life diagnostic without needing a calculator.",
      },
    ],
    simulatorId: "kinetics-orders",
  },
  {
    id: "15.4",
    chapter: 15,
    moduleId: "kinetics",
    title: "More Complex Reactions & Mechanisms",
    coreIdea:
      "Multi-step mechanisms link to experimental rate laws via the rate-determining step (RDS), microscopic reversibility (K = k₁/k₋₁), steady-state approximation (d[B]/dt ≈ 0), pre-equilibrium, or chain steps.",
    keyBullets: [
      "4 mechanism checks: (1) steps sum to overall equation, (2) ≤ 3 molecules per elementary step, (3) slow step predicts experimental rate law, (4) no intermediates remain in final rate law.",
      "Reversible reactions: equilibrium occurs when k₁[A] = k₋₁[B] → K = k₁/k₋₁. Microscopic reversibility: every elementary step is reversible along the SAME transition state (e.g. triangle k₁k₂k₃ = k₋₁k₋₂k₋₃).",
      "Consecutive A → B → C: B rises, peaks, then decays to 0. Steady-state approximation (valid when k₂ ≫ k₁): d[B]/dt ≈ 0 → [B] = (k₁/k₂)[A], [C] ≈ [A]₀(1 − e^(−k₁t)).",
      "Pre-equilibrium (A + B ⇌ C fast, C → P slow, k₋₁ ≫ k₂): rate = (k₁k₂/k₋₁)[A][B].",
      "Chain reactions (H₂ + Br₂ → 2HBr): Initiation (Br₂ → 2Br), Propagation (Br + H₂ → HBr + H; H + Br₂ → HBr + Br), Inhibition (H + HBr → H₂ + Br), Termination (2Br → Br₂). Gives fractional [Br₂]^(1/2) and (1 + β[HBr]/[Br₂]) denominator!",
    ],
    equations: [
      {
        id: "eq-15.24-15.35",
        title: "Reversible, Steady-State, Pre-Equilibrium & Chain Laws",
        eqNumber: "Eq. 15.24–15.35",
        latex:
          "K = \\frac{k_1}{k_{-1}} \\qquad \\frac{d[B]}{dt} \\approx 0 \\Rightarrow [B] = \\frac{k_1}{k_2}[A] \\qquad \\frac{d[P]}{dt} = \\frac{k_1 k_2}{k_{-1}}[A][B] \\qquad \\frac{d[\\text{HBr}]}{dt} = \\frac{\\alpha[\\text{H}_2][\\text{Br}_2]^{1/2}}{1 + \\beta[\\text{HBr}]/[\\text{Br}_2]}",
        whenToUse: "Deriving rate laws from multi-step mechanisms and interpreting '1 + ...' denominators.",
        variables: [
          { symbol: "k₁, k₋₁", meaning: "Forward and reverse elementary rate constants", unit: "depends on step" },
          { symbol: "K", meaning: "Equilibrium constant k₁/k₋₁", unit: "depends on Δn" },
        ],
        pitfall: "Leaving an intermediate in the final rate law, or applying steady state when k₂ is NOT ≫ k₁!",
      },
    ],
    checkpoints: [
      {
        id: "cp-15.4-1",
        question: "In rate = k₁[NO]²[H₂] / (1 + k₂[H₂]), what happens to the order in H₂ at very high vs very low [H₂] (HW 15.22)?",
        answer: "High [H₂]: k₂[H₂] ≫ 1 → rate ≈ (k₁/k₂)[NO]² (0 order in H₂, 2nd overall). Low [H₂]: k₂[H₂] ≪ 1 → rate ≈ k₁[NO]²[H₂] (1st in H₂, 3rd overall).",
        whyItMatters: "Directly tested in Textbook HW 15.22(d) and Handout 5c.",
      },
    ],
  },
  {
    id: "15.5",
    chapter: 15,
    moduleId: "kinetics",
    title: "The Effect of Temperature (Arrhenius Equation)",
    coreIdea:
      "Heating doesn't lower E_a—it grows the high-energy tail of collisions able to clear E_a, making k rise exponentially: ln k = ln A − E_a/(RT).",
    keyBullets: [
      "Arrhenius equation: k = A e^(−E_a/RT), where A = collision frequency factor (same units as k) and e^(−E_a/RT) = fraction of collisions with E ≥ E_a.",
      "Arrhenius plot: ln k vs 1/T is linear with slope = −E_a/R and y-intercept = ln A.",
      "Two-temperature form: ln(k₂/k₁) = (E_a/R)(1/T₁ − 1/T₂). 'Doubling every 10 °C' near 298 K corresponds to E_a ≈ 53 kJ/mol.",
      "4 T-curves (Fig. 15.8): (a) Normal exponential rise; (b) Enzymes rise then plunge upon denaturation; (c) 2NO + O₂ → 2NO₂ slows when heated (exothermic pre-equilibrium 2NO ⇌ N₂O₂ shifts left); (d) Chain explosions jump abruptly.",
    ],
    equations: [
      {
        id: "eq-15.36-15.38",
        title: "Arrhenius Equation & Two-Point Form",
        eqNumber: "Eq. 15.36–15.38",
        latex:
          "k = A\\,e^{-E_a/RT} \\qquad \\ln k = \\ln A - \\frac{E_a}{R}\\cdot\\frac{1}{T} \\qquad \\ln\\frac{k_2}{k_1} = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)",
        whenToUse: "Finding E_a and A from a plot, or predicting k₂ at a new temperature T₂.",
        variables: [
          { symbol: "E_a", meaning: "Activation energy (convert kJ → J!)", unit: "J mol⁻¹ or kJ mol⁻¹" },
          { symbol: "A", meaning: "Pre-exponential factor", unit: "same as k" },
          { symbol: "T₁, T₂", meaning: "Temperatures in KELVIN", unit: "K" },
        ],
        pitfall: "Forgetting E_a × 1000 (kJ → J), using °C instead of K, or swapping T₁ and T₂ relative to ln(k₂/k₁)!",
      },
    ],
    checkpoints: [
      {
        id: "cp-15.5-1",
        question: "Why does the reaction 2NO + O₂ → 2NO₂ actually get SLOWER at higher temperatures?",
        answer: "Its fast exothermic pre-equilibrium 2NO ⇌ (NO)₂ shifts left when heated (K drops faster than the slow-step k' rises).",
        whyItMatters: "Explains Figure 15.8(c) negative apparent E_a.",
      },
    ],
    simulatorId: "arrhenius-eyring",
  },
  {
    id: "15.6",
    chapter: 15,
    moduleId: "kinetics",
    title: "Potential-Energy Surfaces",
    coreIdea:
      "Reactions follow the lowest-energy valley path across a potential-energy surface, crossing a saddle point occupied by the transient activated complex—which is NOT an isolatable intermediate.",
    keyBullets: [
      "Saddle point: energy MAXIMUM along the reaction coordinate, energy MINIMUM perpendicular to it.",
      "Activated complex (transition state ‡) sits at the top of the saddle point and is always decomposing; an intermediate sits in a local valley minimum and can in principle be isolated.",
      "H + H₂ → H₂ + H takes a concerted collinear pass costing E_a = 36.8 kJ/mol instead of breaking H₂ first (432 kJ/mol).",
      "Exothermic: products lower than reactants; Endothermic: products higher than reactants.",
    ],
    equations: [],
    checkpoints: [
      {
        id: "cp-15.6-1",
        question: "What is the key topological difference between an intermediate and an activated complex on a potential-energy surface?",
        answer: "An intermediate sits in a local valley (energy minimum) and has a finite lifetime; an activated complex sits at a saddle point (maximum along reaction coordinate) and decomposes in one vibration.",
        whyItMatters: "Prevents confusing transition states with reaction intermediates.",
      },
    ],
  },
  {
    id: "15.7",
    chapter: 15,
    moduleId: "kinetics",
    title: "Transition-State Theory (Eyring Thermodynamic Formulation)",
    coreIdea:
      "Skipping collision theory, Eyring's Transition-State Theory puts reactants in quasi-equilibrium with X‡ crossing the barrier at universal frequency k_B T/h, linking rate constants directly to ΔG°‡, ΔH°‡, and ΔS°‡.",
    keyBullets: [
      "Quasi-equilibrium: A + B ⇌ X‡ → products, K‡ = [X‡]/([A][B]), barrier-crossing frequency ν = k_B T / h (6.21 × 10¹² s⁻¹ at 298 K).",
      "Eyring equation: k = (k_B T / h) K‡ (M^(1−m)) = (k_B T / h) e^(−ΔG°‡/RT) (M^(1−m)) = (k_B T / h) e^(ΔS°‡/R) e^(−ΔH°‡/RT) (M^(1−m)).",
      "Connecting E_a to ΔH°‡: E_a = ΔH°‡ − PΔV°‡ + RT. In solution OR unimolecular gas (Δn‡ = 0): ΔH°‡ = E_a − RT and A = (e k_B T / h) e^(ΔS°‡/R).",
      "Bimolecular gas phase (Δn‡ = −1): ΔH°‡ = E_a − 2RT and A = e² (k_B T / h) e^(ΔS°‡/R).",
      "Sign of ΔS°‡: negative when two reactants combine or organize solvent into a tighter transition state (e.g., Handout 5e urea hydrolysis ΔS‡ ≈ −37 J K⁻¹ mol⁻¹); positive when a ring opens or charges neutralize.",
    ],
    equations: [
      {
        id: "eq-15.46-15.56",
        title: "Eyring Equation & Activation Parameters",
        eqNumber: "Eq. 15.46–15.56",
        latex:
          "k = \\frac{k_B T}{h}\\,e^{\\Delta S^{\\circ\\ddagger}/R}\\,e^{-\\Delta H^{\\circ\\ddagger}/RT}\\,(M^{1-m}) \\qquad \\Delta G^{\\circ\\ddagger} = \\Delta H^{\\circ\\ddagger} - T\\Delta S^{\\circ\\ddagger} \\qquad A = e\\frac{k_B T}{h}\\,e^{\\Delta S^{\\circ\\ddagger}/R}\\;(\\text{soln/unimol})",
        whenToUse: "Computing ΔS°‡, ΔH°‡, ΔG°‡ from Arrhenius A and E_a (or vice versa).",
        variables: [
          { symbol: "k_B T / h", meaning: "Universal frequency factor (6.21 × 10¹² s⁻¹ at 298 K)", unit: "s⁻¹" },
          { symbol: "m", meaning: "Molecularity (1 unimolecular, 2 bimolecular)", unit: "dimensionless" },
          { symbol: "ΔS°‡", meaning: "Standard entropy of activation", unit: "J K⁻¹ mol⁻¹" },
          { symbol: "ΔH°‡, ΔG°‡", meaning: "Standard enthalpy & Gibbs energy of activation", unit: "kJ mol⁻¹" },
        ],
        pitfall: "In Handout 5e, A from the Arrhenius intercept is in min⁻¹—MUST divide by 60 to convert to s⁻¹ before comparing with e k_B T/h!",
      },
    ],
    workedExamples: [
      {
        id: "ex-15.2",
        label: "Example 15.2",
        title: "CH₃NC → CH₃CN at 300 K (A = 4.0×10¹³ s⁻¹, E_a = 272 kJ/mol)",
        given: "Unimolecular gas reaction (Δn‡ = 0), T = 300 K.",
        steps: [
          "e^(ΔS°‡/R) = A h / (e k_B T) = (4.0×10¹³)(6.626×10⁻³⁴) / [(2.718)(1.381×10⁻²³)(300)] = 2.354 → ΔS°‡ = 8.314 ln(2.354) = +7.1 J K⁻¹ mol⁻¹.",
          "ΔH°‡ = E_a − RT = 272 − (8.314)(300)/1000 = 270 kJ mol⁻¹.",
          "ΔG°‡ = 270 − (300)(0.0071) = 268 kJ mol⁻¹.",
        ],
        answer: "ΔS°‡ = +7.1 J/(K·mol), ΔH°‡ = 270 kJ/mol, ΔG°‡ = 268 kJ/mol",
      },
    ],
    checkpoints: [
      {
        id: "cp-15.7-1",
        question: "If Arrhenius A has units of min⁻¹ and intercept ln A = 30.256 at 71.2 °C (Handout 5e), what step MUST you do before solving for ΔS‡?",
        answer: "Compute A = e^30.256 min⁻¹ and DIVIDE by 60 to get s⁻¹ so units match e k_B T / h (s⁻¹).",
        whyItMatters: "Exact trap in Class Handout 5e Q2.",
      },
    ],
    simulatorId: "arrhenius-eyring",
  },
  {
    id: "15.9",
    chapter: 15,
    moduleId: "kinetics",
    title: "Reactions in Solution & Kinetic Salt Effect",
    coreIdea:
      "In solution, solvent traps encountering reactants in a 'cage' (hundreds of collisions per encounter), solvation strongly shifts ΔS‡ for charged species, and ionic strength I shifts rates via log(k/k₀) = 1.02 z_A z_B √I.",
    keyBullets: [
      "Solvent cage effect: solute molecules encounter each other and bounce together hundreds of times before escaping, eliminating orientation/steric barriers for low-E_a reactions (diffusion-controlled limit).",
      "Solvation & ΔS‡: forming a MORE charged activated complex from neutral reactants freezes solvent around ions → large NEGATIVE ΔS‡ (e.g., (C₂H₅)₃N + C₂H₅I → −172 J K⁻¹ mol⁻¹). Neutralizing charges releases solvent → POSITIVE ΔS‡ (+83.7 J K⁻¹ mol⁻¹).",
      "Primary kinetic salt effect (from Debye–Hückel on A + B ⇌ X‡): log(k/k₀) = 2(0.509) z_A z_B √I = 1.02 z_A z_B √I in water at 298 K.",
      "Predictions: like charges (z_A z_B > 0) → salt SPEEDS UP reaction (shields repulsion); opposite charges (z_A z_B < 0) → salt SLOWS DOWN reaction; neutral reactant (z_A z_B = 0) → independent of I.",
    ],
    equations: [
      {
        id: "eq-15.57",
        title: "Primary Kinetic Salt Effect",
        eqNumber: "Eq. 15.57",
        latex: "\\log\\frac{k}{k_0} = z_A z_B\\,B\\sqrt{I} \\approx 1.02\\,z_A z_B\\sqrt{I}\\;\\;(\\text{water, 298 K})",
        whenToUse: "Predicting how adding inert salt (ionic strength I) changes rate constant k for reactions between ions.",
        variables: [
          { symbol: "k, k₀", meaning: "Rate constants at ionic strength I and at I → 0", unit: "same" },
          { symbol: "z_A, z_B", meaning: "Signed integer charges of the two reactants in RDS", unit: "dimensionless" },
          { symbol: "1.02", meaning: "2 × 0.509 (Debye–Hückel factor for water at 298 K)", unit: "dimensionless" },
        ],
        pitfall: "Forgetting the factor of 2 (0.509 × 2 = 1.018 ≈ 1.02) when deriving slope from z_A² + z_B² − (z_A+z_B)² = −2 z_A z_B (Handout 5f)!",
      },
    ],
    checkpoints: [
      {
        id: "cp-15.9-1",
        question: "In Handout 5f (H⁺ + Fⁿ → U‡), why does log k vs √I have slope +1.02 n?",
        answer: "k = k₀ γ(H⁺)γ(Fⁿ)/γ‡ with z_‡ = n + 1; 1² + n² − (n+1)² = −2n, multiplied by −0.509√I gives +1.018 n √I. Positive slope means protein charge n > 0.",
        whyItMatters: "Directly tested in Handout 5f.",
      },
    ],
  },
  {
    id: "15.E",
    chapter: 15,
    moduleId: "kinetics",
    title: "Basic Enzyme Kinetics (Michaelis–Menten Handout)",
    coreIdea:
      "Applying the steady-state approximation to E + S ⇌ ES → E + P expresses rate purely in measurable [E]₀ and [S]: rate = k₂[E]₀[S] / (K_M + [S]), shifting from 1st-order at low [S] to 0th-order V_max at saturation.",
    keyBullets: [
      "Enzyme conservation: [E]₀ = [E] + [ES] stays constant (catalyst), while substrate [S] is consumed.",
      "Steady state on intermediate ES: d[ES]/dt = k₁([E]₀ − [ES])[S] − (k₋₁ + k₂)[ES] = 0.",
      "Define Michaelis constant K_M = (k₋₁ + k₂)/k₁ → rate = k₂[E]₀[S] / (K_M + [S]) = V_max[S] / (K_M + [S]).",
      "Low [S] ≪ K_M: rate ≈ (k₂[E]₀/K_M)[S] (1st order in S). High [S] ≫ K_M: plateau V_max = k₂[E]₀ (0th order, saturated) → k₂ = V_max / [E]₀.",
      "At half maximum rate (rate = V_max/2): [S] = K_M.",
    ],
    equations: [
      {
        id: "eq-mm",
        title: "Michaelis–Menten Rate Law",
        latex: "v_0 = \\frac{k_2[E]_0[S]}{K_M + [S]} = \\frac{V_{\\max}[S]}{K_M + [S]} \\qquad K_M = \\frac{k_{-1} + k_2}{k_1} \\qquad V_{\\max} = k_2[E]_0",
        whenToUse: "Enzyme catalysis handouts: deriving steady-state rate, extracting V_max, k₂ (k_cat), and K_M from v₀ vs [S].",
        variables: [
          { symbol: "[E]₀", meaning: "Total enzyme concentration (constant)", unit: "M" },
          { symbol: "K_M", meaning: "Substrate concentration at V_max / 2", unit: "M" },
          { symbol: "k₂", meaning: "Turnover number (V_max / [E]₀)", unit: "s⁻¹" },
        ],
      },
    ],
    checkpoints: [
      {
        id: "cp-15.E-1",
        question: "From a plot of v₀ vs [S], how do you determine k₂ and K_M?",
        answer: "Read the high-[S] plateau V_max and divide by [E]₀ to get k₂ = V_max/[E]₀; K_M is the [S] where v₀ = V_max / 2.",
        whyItMatters: "Exact question (f) on your Enzyme Kinetics handout!",
      },
    ],
    simulatorId: "michaelis-menten",
  },
];
