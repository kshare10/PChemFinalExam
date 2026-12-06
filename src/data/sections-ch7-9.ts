import { SectionContent } from "@/types/curriculum";

export const SECTIONS_CH7_9: SectionContent[] = [
  {
    id: "7.2",
    chapter: 7,
    moduleId: "electrolytes-electrochem",
    title: "A Molecular View of the Solution Process",
    coreIdea:
      "Polar water molecules hydrate ions via ion–dipole forces and shield electrostatic attraction by a factor of 1/ε (78.54× weaker in water!), separating free ions unless charge density drives ion pairing.",
    keyBullets: [
      "Smaller, more highly charged ions have higher charge density → stronger hydration, larger hydration number, slower water-exchange lifetimes (Br⁻ 10⁻¹¹ s < Na⁺ 10⁻⁹ s < Cu²⁺ 10⁻⁷ s < Al³⁺ 7 s < Cr³⁺ 1.5 × 10⁵ s).",
      "Hydrated radius runs BACKWARDS from bare crystal radius: Li⁺ (3.66 Å) > Na⁺ (2.80 Å) > K⁺ (1.87 Å) → bigger hydrated ion moves slower in an electric field (exception: H⁺ hops fast via Grotthuss mechanism!).",
      "Structure-making ions (small/high charge: Li⁺, Na⁺, Mg²⁺, Al³⁺, OH⁻, F⁻) order water beyond first shell → viscosity UP. Structure-breaking ions (large ±1: K⁺, Cs⁺, NH₄⁺, Cl⁻, NO₃⁻) → viscosity DOWN.",
      "Coulomb's law in solvent: F = q₁q₂ / (4πε₀ ε r²). Water ε = 78.54 (drops as T rises, ~64 at 343 K); benzene ε = 4.6 (nonpolar, cannot solvate → NaCl won't dissolve).",
      "Free ions vs ion pairs: dilute 1:1 salts (NaCl) are free; higher-charge salts (CaCl₂, Na₂SO₄) form neutral ion pairs when attraction beats k_B T.",
    ],
    equations: [
      {
        id: "eq-7.12-7.13",
        title: "Coulomb's Law in a Dielectric Solvent",
        eqNumber: "Eq. 7.12–7.13",
        latex: "F = \\frac{q_1 q_2}{4\\pi\\varepsilon_0\\,\\varepsilon\\,r^2}",
        whenToUse: "Computing electrostatic force between two ions separated by distance r in a medium of dielectric constant ε.",
        variables: [
          { symbol: "q₁, q₂", meaning: "Ion charges (±z × 1.602 × 10⁻¹⁹ C)", unit: "C" },
          { symbol: "ε₀", meaning: "Vacuum permittivity", unit: "8.854 × 10⁻¹² C² N⁻¹ m⁻²" },
          { symbol: "ε", meaning: "Dielectric constant (vacuum=1, H₂O=78.54)", unit: "dimensionless" },
          { symbol: "r", meaning: "Center-to-center distance (1 nm = 10⁻⁹ m)", unit: "m" },
        ],
        pitfall: "Forgetting to convert Å (10⁻¹⁰ m) or nm (10⁻⁹ m) to meters, or forgetting ε = 78.54 in the denominator!",
      },
    ],
    tables: [
      {
        title: "Solvent Dielectric Constants at 298 K (Table 7.3)",
        headers: ["Solvent", "ε", "Solvent", "ε"],
        rows: [
          ["Water (H₂O)", "78.54", "Acetone (CH₃COCH₃)", "20.7"],
          ["Methanol (CH₃OH)", "32.6", "Benzene (C₆H₆)", "4.6"],
          ["Ethanol (C₂H₅OH)", "24.3", "Vacuum", "1"],
        ],
      },
    ],
    workedExamples: [
      {
        id: "ex-7.5",
        label: "Example 7.5",
        title: "Force between Na⁺ and Cl⁻ 1.0 nm apart",
        given: "q₁ = +1.602×10⁻¹⁹ C, q₂ = −1.602×10⁻¹⁹ C, r = 1.0×10⁻⁹ m.",
        steps: [
          "Vacuum (ε = 1): F = −(1.602×10⁻¹⁹)² / [4π(8.854×10⁻¹²)(1.0×10⁻⁹)²] = −2.31 × 10⁻¹⁰ N.",
          "Water (ε = 78.54): divide by 78.54 → F = −2.94 × 10⁻¹² N (~80× weaker).",
        ],
        answer: "−2.31 × 10⁻¹⁰ N (vacuum) vs −2.94 × 10⁻¹² N (water)",
      },
    ],
    checkpoints: [
      {
        id: "cp-7.2-1",
        question: "Why is hydrated Mg²⁺ larger than hydrated Ba²⁺ even though bare Mg²⁺ (0.65 Å) is much smaller than bare Ba²⁺ (1.35 Å)?",
        answer: "Same +2 charge packed into a smaller radius gives a much stronger surface electric field, pulling a larger, tighter water shell around Mg²⁺ (Class Handout 4b Q7).",
        whyItMatters: "Directly tested in Handout 4b Q7.",
      },
    ],
  },
  {
    id: "7.3",
    chapter: 7,
    moduleId: "electrolytes-electrochem",
    title: "Thermodynamics of Ions in Solution",
    coreIdea:
      "Dissolving a salt splits into lattice breakup (+U₀) and hydration (Δ_hydr H̄° < 0); single-ion thermodynamic tables set H⁺(aq) = 0 as the universal reference.",
    keyBullets: [
      "Hess cycle: Δ_soln H̄° = U₀ + Δ_hydr H̄° → Δ_hydr H̄° = Δ_soln H̄° − U₀.",
      "All Δ_hydr H̄° and Δ_hydr S̄° are negative (hydration releases heat and orders water; smaller/higher-charge ions are more negative).",
      "Δ_soln S̄° balances two opposing effects: breaking the crystal raises S (+), hydrating ions lowers S (−).",
      "Reference convention: Δ_f H̄°[H⁺(aq)] = 0, Δ_f Ḡ°[H⁺(aq)] = 0, S̄°[H⁺(aq)] = 0. Relative to H⁺, small/multivalent ions can have NEGATIVE S̄° (e.g., Mg²⁺ = −138.1 J K⁻¹ mol⁻¹)!",
      "Standard state for ions: hypothetical ideal 1 mol/kg (1 m) solution at 1 bar.",
    ],
    equations: [
      {
        id: "eq-7.hess",
        title: "Born–Haber Solution Cycle & H⁺(aq) Convention",
        latex:
          "\\Delta_{\\text{hydr}}\\bar{H}^\\circ = \\Delta_{\\text{soln}}\\bar{H}^\\circ - U_0 \\qquad \\Delta_f\\bar{H}^\\circ[\\text{H}^+] = \\Delta_f\\bar{G}^\\circ[\\text{H}^+] = \\bar{S}^\\circ[\\text{H}^+] = 0",
        whenToUse: "Relating lattice energy U₀, enthalpy of solution, and hydration enthalpy.",
        variables: [
          { symbol: "U₀", meaning: "Lattice energy (solid → gas ions, > 0)", unit: "kJ mol⁻¹" },
          { symbol: "Δ_hydr H̄°", meaning: "Hydration enthalpy (gas ions → aq, < 0)", unit: "kJ mol⁻¹" },
          { symbol: "Δ_soln H̄°", meaning: "Enthalpy of solution (measurable)", unit: "kJ mol⁻¹" },
        ],
      },
    ],
    tables: [
      {
        title: "Selected Hydration & Formation Data (Tables 7.4 & 7.5)",
        headers: ["Ion", "−Δ_hydr H̄° (kJ/mol)", "Δ_f H̄° (kJ/mol)", "Δ_f Ḡ° (kJ/mol)", "S̄° (J/K·mol)"],
        rows: [
          ["H⁺", "1089", "0", "0", "0"],
          ["Li⁺", "520", "−278.5", "−293.8", "14.23"],
          ["Na⁺", "405", "−239.7", "−261.9", "50.9"],
          ["K⁺", "314", "−252.4", "−283.3", "102.5"],
          ["Mg²⁺", "1926", "−466.9", "−454.8", "−138.1"],
          ["Ca²⁺", "1579", "−542.8", "−553.6", "−53.1"],
          ["Fe³⁺", "4355", "−48.5", "−4.7", "−315.9"],
          ["Cl⁻", "378", "−167.2", "−131.2", "56.5"],
          ["NO₃⁻", "—", "−206.6", "−110.5", "146.4"],
        ],
      },
    ],
    checkpoints: [
      {
        id: "cp-7.3-1",
        question: "Why can S̄° of Mg²⁺(aq) be negative (−138.1 J K⁻¹ mol⁻¹) without violating the Third Law?",
        answer: "Aqueous ion entropies are defined relative to S̄°[H⁺(aq)] = 0; Mg²⁺ orders water molecules even more strongly than H⁺ does.",
        whyItMatters: "Explains negative entries in Table 7.5.",
      },
    ],
  },
  {
    id: "7.5",
    chapter: 7,
    moduleId: "electrolytes-electrochem",
    title: "Debye–Hückel Theory, Ionic Strength & Salting Effects",
    coreIdea:
      "Because an ion's oppositely charged ionic atmosphere lowers its effective concentration (activity a = γm), Debye–Hückel predicts log γ± = −0.509 |z₊z₋|√I from ionic strength I = ½ Σ m_i z_i².",
    keyBullets: [
      "Three limiting-law assumptions: (1) complete dissociation, (2) dilute solution (≤ 0.01 m), (3) spherically symmetric ionic atmosphere.",
      "Ionic strength I = ½ Σ m_i z_i² sums EVERY ion in solution (e.g., 0.1 m Na₂SO₄ gives m_Na⁺ = 0.2, m_SO₄²⁻ = 0.1 → I = 0.3 m). z₊z₋ uses ONLY the salt of interest.",
      "Debye radius 1/κ (size of ionic atmosphere, HW 7.18): κ = [e² N_A / (ε₀ ε k_B T)]^(1/2) √I, where I MUST be converted to mol m⁻³ (× 1000)!",
      "Wien effect proves the ionic atmosphere: at ~2×10⁵ V/cm, ions escape faster (5×10⁻⁹ s) than atmosphere relaxation (10⁻⁷ s), raising conductance.",
      "Salting in & salting out: K°_sp = γ±² K_sp (1:1 salt → apparent S = S°/γ± ≥ S°). Low I raises solubility (salting in: log(S/S°) = 0.509|z₊z₋|√I); high I lowers solubility (salting out proteins with Na₂SO₄/(NH₄)₂SO₄: −K'I).",
    ],
    equations: [
      {
        id: "eq-7.24-7.29",
        title: "Ionic Strength, Debye–Hückel & Solubility",
        eqNumber: "Eq. 7.24–7.29",
        latex:
          "I = \\frac{1}{2}\\sum_i m_i z_i^2 \\qquad \\log\\gamma_\\pm = -0.509\\,|z_+ z_-|\\sqrt{I} \\qquad \\log\\gamma_i = -0.509\\,z_i^2\\sqrt{I} \\qquad K^\\circ_{sp} = \\gamma_\\pm^2 K_{sp}",
        whenToUse: "Non-ideal electrolyte solutions in water at 298 K (base-10 log!).",
        variables: [
          { symbol: "I", meaning: "Ionic strength (all ions count)", unit: "mol kg⁻¹ (or M)" },
          { symbol: "γ±, γ_i", meaning: "Mean and single-ion activity coefficients (≤ 1)", unit: "dimensionless" },
          { symbol: "1/κ", meaning: "Debye radius (use I in mol m⁻³ = 1000 × M)", unit: "m (or Å)" },
        ],
        pitfall: "Using natural log ln instead of base-10 log! Debye–Hückel uses log₁₀ (so γ± = 10^result), and 0.509 multiplies z² (or |z₊z₋|), NOT just |z|.",
      },
    ],
    workedExamples: [
      {
        id: "ex-7.9",
        label: "Example 7.9 & HW 7.18",
        title: "0.010 m CuSO₄ γ± & 0.010 m Na₂SO₄ Debye radius",
        given: "Water at 25 °C (ε = 78.54).",
        steps: [
          "0.010 m CuSO₄: I = ½[(0.010)(2)² + (0.010)(−2)²] = 0.040. log γ± = −0.509(4)√0.040 = −0.407 → γ± = 0.392.",
          "0.010 m Na₂SO₄ (HW 7.18): I = ½[0.020(1) + 0.010(4)] = 0.030 M = 30 mol m⁻³. κ = (7.35×10⁷)√30 = 4.02×10⁸ m⁻¹ → 1/κ = 2.49×10⁻⁹ m ≈ 25 Å.",
        ],
        answer: "γ± = 0.392; 1/κ = 25 Å",
      },
    ],
    checkpoints: [
      {
        id: "cp-7.5-1",
        question: "Does adding 0.25 M KCl change the concentration [H₃O⁺] or the activity a(H₃O⁺) of pure water (Handout 4c)?",
        answer: "K_w = a(H₃O⁺)a(OH⁻) = 10⁻¹⁴ stays fixed so a(H₃O⁺) = 10⁻⁷ (pH_activity = 7.00), while γ = 0.557 forces [H₃O⁺] = 1.80×10⁻⁷ M (pH_conc = 6.75)!",
        whyItMatters: "Directly tested in Class Handout 4c.",
      },
    ],
    simulatorId: "debye-huckel",
  },
  {
    id: "9.1",
    chapter: 9,
    moduleId: "electrolytes-electrochem",
    title: "Electrochemical Cells & Cell Notation",
    coreIdea:
      "Splitting a redox reaction into separate anode (oxidation, left) and cathode (reduction, right) compartments joined by a salt bridge lets electrons flow through a wire to produce measurable emf E.",
    keyBullets: [
      "Daniell cell: Zn(s) | ZnSO₄(1.00 M) || CuSO₄(1.00 M) | Cu(s), E° = 1.104 V at 298 K.",
      "Electrons flow ANODE → CATHODE through the wire. In solution, anions move toward anode (because Zn²⁺ buildup makes solution near anode positive — HW 9.30!) and cations move toward cathode.",
      "Cell diagram: single vertical line | = phase boundary; double line || = salt bridge; anode on the LEFT, cathode on the RIGHT.",
      "Potentiometer measures zero-current reversible emf against Weston standard cell (E_w = 1.018 V): E_x = 1.018 V × (AC / AC').",
    ],
    equations: [
      {
        id: "eq-9.pot",
        title: "Potentiometer Null Measurement",
        latex: "E_x = E_w\\,\\frac{AC}{AC'} = 1.018\\text{ V}\\times\\frac{AC}{AC'}",
        whenToUse: "Determining unknown cell emf without drawing current.",
        variables: [
          { symbol: "E_w", meaning: "Weston standard cell emf at 298 K", unit: "1.018 V" },
          { symbol: "AC, AC'", meaning: "Slide-wire balance lengths", unit: "cm" },
        ],
      },
    ],
    checkpoints: [
      {
        id: "cp-9.1-1",
        question: "In the Daniell cell, the Zn anode metal is negative, yet anions migrate TOWARD the anode compartment. Why (HW 9.30)?",
        answer: "Zn → Zn²⁺ + 2e⁻ leaves electrons on the metal but builds up positive Zn²⁺ ions in the adjacent solution, attracting anions through the salt bridge.",
        whyItMatters: "Direct Textbook HW 9.30 conceptual question.",
      },
    ],
  },
  {
    id: "9.2",
    chapter: 9,
    moduleId: "electrolytes-electrochem",
    title: "Single-Electrode Potentials & Table 9.1",
    coreIdea:
      "All half-cell potentials are tabulated as reductions relative to the Standard Hydrogen Electrode (SHE = 0 V); cell voltage is intensive: E° = E°_cathode − E°_anode.",
    keyBullets: [
      "SHE: H⁺(1 M) + e⁻ ⇌ ½H₂(1 bar), E° = 0 V at 298 K.",
      "More positive E° = stronger oxidizing agent (F₂ +2.87 V); more negative E° = stronger reducing agent (Li −3.05 V).",
      "E° is INTENSIVE: NEVER multiply E° by stoichiometric coefficients!",
      "Use Table 9.1 reduction potentials directly in E° = E°_cathode − E°_anode (do NOT flip the sign twice).",
    ],
    equations: [
      {
        id: "eq-9.1",
        title: "Standard Cell EMF",
        eqNumber: "Eq. 9.1",
        latex: "E^\\circ = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}",
        whenToUse: "Always plug standard REDUCTION potentials from Table 9.1 straight in.",
        variables: [
          { symbol: "E°_cathode", meaning: "Reduction potential of species reduced (higher E° for galvanic)", unit: "V" },
          { symbol: "E°_anode", meaning: "Reduction potential of species oxidized", unit: "V" },
        ],
        pitfall: "Multiplying E° by 2 when a half-reaction is doubled (HW 9.4), or flipping the anode sign AND subtracting!",
      },
    ],
    tables: [
      {
        title: "Selected Standard Reduction Potentials at 298 K (Table 9.1)",
        headers: ["Half-Reaction", "E° (V)", "Half-Reaction", "E° (V)"],
        rows: [
          ["F₂ + 2e⁻ → 2F⁻", "+2.87", "Sn⁴⁺ + 2e⁻ → Sn²⁺", "+0.151"],
          ["MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O", "+1.507", "2H⁺ + 2e⁻ → H₂ (SHE)", "0.000"],
          ["O₂ + 4H⁺ + 4e⁻ → 2H₂O", "+1.229", "Sn²⁺ + 2e⁻ → Sn", "−0.138"],
          ["2Hg²⁺ + 2e⁻ → Hg₂²⁺", "+0.92", "Tl⁺ + e⁻ → Tl", "−0.336"],
          ["Ag⁺ + e⁻ → Ag", "+0.800", "Cd²⁺ + 2e⁻ → Cd", "−0.403"],
          ["Fe³⁺ + e⁻ → Fe²⁺", "+0.771", "Fe²⁺ + 2e⁻ → Fe", "−0.447"],
          ["Cu²⁺ + 2e⁻ → Cu", "+0.342", "Zn²⁺ + 2e⁻ → Zn", "−0.762"],
          ["AgCl + e⁻ → Ag + Cl⁻", "+0.222", "Li⁺ + e⁻ → Li", "−3.05"],
        ],
      },
    ],
    checkpoints: [
      {
        id: "cp-9.2-1",
        question: "If you double the Daniell cell equation (2Zn + 2Cu²⁺ → 2Zn²⁺ + 2Cu), what happens to E°, ν, Q, and ln Q (HW 9.4)?",
        answer: "E° and E stay unchanged (intensive); ν doubles (2 → 4); Q is squared so ln Q doubles; the ν and ln Q doublings cancel in (RT/νF)ln Q!",
        whyItMatters: "Classic HW 9.4 intensive vs extensive trap.",
      },
    ],
  },
  {
    id: "9.3",
    chapter: 9,
    moduleId: "electrolytes-electrochem",
    title: "Thermodynamics of Cells, Combining Half-Reactions & Nernst",
    coreIdea:
      "Cell emf connects straight to thermodynamics via Δ_r G = −νFE: one voltage gives ΔG°, K, Nernst concentration dependence, and (via ∂E°/∂T) Δ_r S° and Δ_r H° without calorimetry.",
    keyBullets: [
      "Δ_r G = −νFE and Δ_r G° = −νFE° = −RT ln K → E° = (RT/νF) ln K. Spontaneous galvanic cell: E > 0 ↔ ΔG < 0 ↔ K > 1.",
      "Combining two half-reactions into a third: NEVER add E° directly—add ΔG° values! E₃° = (ν₁E₁° ± ν₂E₂°) / ν₃ (Example 9.2, HW 9.6).",
      "Nernst equation: E = E° − (RT/νF) ln Q = E° − (0.0257 V / ν) ln Q at 298 K. Use real T if T ≠ 298 K (HW 9.24 at 18 °C!).",
      "Real ions use activities a_i = γ_i m_i inside Q (HW 9.2, Quiz 8 Q4!). Solids and pure liquids have activity = 1.",
      "Temperature coefficient (Gibbs–Helmholtz / cyclic voltammetry Quiz 8 Q2): Δ_r S° = νF (∂E°/∂T)_P and Δ_r H° = −νFE° + TΔ_r S°.",
    ],
    equations: [
      {
        id: "eq-9.2-9.10",
        title: "Electrochemical Thermo & Nernst Equations",
        eqNumber: "Eq. 9.2–9.10",
        latex:
          "\\Delta_r G^\\circ = -\\nu F E^\\circ = -RT\\ln K \\qquad E = E^\\circ - \\frac{RT}{\\nu F}\\ln Q \\qquad E_3^\\circ = \\frac{\\nu_1 E_1^\\circ \\pm \\nu_2 E_2^\\circ}{\\nu_3} \\qquad \\Delta_r S^\\circ = \\nu F\\left(\\frac{\\partial E^\\circ}{\\partial T}\\right)_P",
        whenToUse: "Converting between E°, ΔG°, K; computing non-standard E; combining half-reactions; finding ΔS° and ΔH° from E°(T).",
        variables: [
          { symbol: "ν", meaning: "Electrons transferred in balanced equation", unit: "dimensionless" },
          { symbol: "F", meaning: "Faraday constant", unit: "96 485 C mol⁻¹" },
          { symbol: "RT/F", meaning: "0.0257 V at 298 K (2.303 RT/F = 0.0592 V)", unit: "V" },
        ],
        pitfall: "Adding E° values directly when combining half-reactions with different ν (e.g., Fe²⁺/Fe + Fe³⁺/Fe²⁺), OR using 0.0257 V when T ≠ 298 K!",
      },
    ],
    workedExamples: [
      {
        id: "ex-9.2",
        label: "Example 9.2",
        title: "Combining half-reactions for Fe³⁺ + 3e⁻ → Fe",
        given: "Fe²⁺ + 2e⁻ → Fe (E₁° = −0.447 V, ν₁ = 2); Fe³⁺ + e⁻ → Fe²⁺ (E₂° = +0.771 V, ν₂ = 1).",
        steps: [
          "Add ΔG° values: −ν₃ F E₃° = −ν₁ F E₁° − ν₂ F E₂°.",
          "E₃° = [2(−0.447) + 1(0.771)] / 3 = −0.123 / 3 = −0.041 V (NOT +0.324 V!).",
        ],
        answer: "E°(Fe³⁺/Fe) = −0.041 V",
      },
      {
        id: "ex-q8-4",
        label: "Quiz 8 Q4",
        title: "Finding γ± of HCl from Pt|H₂(1 atm)|HCl(0.124 m)|AgCl|Ag",
        given: "E° = 0.222 V, E = 0.342 V at 25 °C, m = 0.124 mol/kg.",
        steps: [
          "Reaction: ½H₂ + AgCl → H⁺ + Cl⁻ + Ag (ν = 1), Q = a(H⁺)a(Cl⁻) = (γ± m)².",
          "E = E° − 0.05138 ln(γ± m) → ln(γ± m) = (0.222 − 0.342)/0.05138 = −2.335.",
          "γ± m = e^(−2.335) = 0.0968 → γ± = 0.0968 / 0.124 = 0.780.",
        ],
        answer: "γ± = 0.780",
      },
    ],
    checkpoints: [
      {
        id: "cp-9.3-1",
        question: "In cyclic voltammetry (Quiz 8 Q2), how do you extract Δ_r S° and Δ_r H°?",
        answer: "Read midpoint E° between oxidation & reduction peaks at multiple T; plot E° vs T → slope gives ΔS° = νF(∂E°/∂T)_P, then ΔG° = −νFE° and ΔH° = ΔG° + TΔS°.",
        whyItMatters: "Directly tested in Quiz 8 Q2.",
      },
    ],
    simulatorId: "galvanic",
  },
  {
    id: "9.4",
    chapter: 9,
    moduleId: "electrolytes-electrochem",
    title: "Types of Electrodes",
    coreIdea:
      "Electrodes span five architectures—metal, gas (Pt|H₂|H⁺), metal–insoluble salt (Ag|AgCl|Cl⁻), calomel reference, and ion-selective glass pH electrodes.",
    keyBullets: [
      "Metal electrode (Zn | Zn²⁺): not usable for metals that react with water (alkali metals, Ca, Sr, Ba — use thermo data instead, e.g. Li −3.05 V).",
      "Gas electrode (Pt | H₂ | H⁺, SHE): Pt acts as inert conductor and electrocatalyst.",
      "Metal–insoluble salt (Ag | AgCl | Cl⁻): AgCl(s) + e⁻ ⇌ Ag(s) + Cl⁻, E° = +0.222 V.",
      "Calomel reference (Pt | Hg | Hg₂Cl₂ | Cl⁻): saturated KCl locks [Cl⁻] constant.",
      "Glass pH electrode: thin H⁺-selective glass membrane with internal Ag|AgCl in buffer.",
    ],
    equations: [],
    checkpoints: [
      {
        id: "cp-9.4-1",
        question: "Why can't we measure E°(Li⁺/Li) by dipping lithium metal into aqueous LiCl?",
        answer: "Li reacts violently with water; instead compute Δ_r G° from Δ_r H° and Δ_r S° of Li⁺ + ½H₂ → Li + H⁺ and use E° = −Δ_r G°/(νF) = −3.05 V.",
        whyItMatters: "Explains the Lithium textbook example in Section 9.3.",
      },
    ],
  },
  {
    id: "9.5",
    chapter: 9,
    moduleId: "electrolytes-electrochem",
    title: "Types of Electrochemical Cells (Concentration & Fuel Cells)",
    coreIdea:
      "Concentration cells have identical electrodes (E° = 0) driven purely by entropy of dilution from concentrated (cathode) to dilute (anode); fuel cells bypass the Carnot limit because they convert ΔG directly without combustion heat.",
    keyBullets: [
      "Concentration cell: E = −(RT/νF) ln([dilute] / [concentrated]) > 0. Cathode is ALWAYS the more concentrated side; cell runs down until both sides equalize.",
      "Fuel cells (H₂–O₂ E° = 1.229 V; propane C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, ν = 20, E° = 1.093 V): NOT heat engines, so Carnot efficiency does NOT apply (up to ~70% efficiency with Pt/Ir/Rh electrocatalysts).",
    ],
    equations: [
      {
        id: "eq-9.conc",
        title: "Concentration Cell EMF",
        latex: "E = -\\frac{RT}{\\nu F}\\ln\\frac{[\\,]_{\\text{dilute}}}{[\\,]_{\\text{concentrated}}} = +\\frac{RT}{\\nu F}\\ln\\frac{[\\,]_{\\text{cathode}}}{[\\,]_{\\text{anode}}}",
        whenToUse: "Same electrode material on both sides at different ion concentrations.",
        variables: [
          { symbol: "E°", meaning: "Always 0 V for a concentration cell", unit: "V" },
          { symbol: "[ ]_dilute", meaning: "Anode concentration (increases as cell runs)", unit: "M" },
          { symbol: "[ ]_concentrated", meaning: "Cathode concentration (decreases as cell runs)", unit: "M" },
        ],
      },
    ],
    workedExamples: [
      {
        id: "ex-9.24-9.40",
        label: "HW 9.24 & 9.40",
        title: "Identifying Hg₂²⁺ vs Hg⁺ & Co concentration cell rundown",
        given: "HW 9.24: ratio 0.100, T = 18 °C (291.15 K), E = 0.0289 V.",
        steps: [
          "At 291.15 K, RT/F = 0.02509 V (NOT 0.0257 V!).",
          "If ν = 1 (Hg⁺): E = −0.02509 ln(0.100) = 0.0578 V. If ν = 2 (Hg₂²⁺): E = 0.0578/2 = 0.0289 V → matches Hg₂²⁺!",
        ],
        answer: "Mercury(I) ion is dimeric Hg₂²⁺ (ν = 2)",
      },
    ],
    checkpoints: [
      {
        id: "cp-9.5-1",
        question: "Why can a fuel cell exceed the Carnot efficiency limit of a heat engine operating at the same temperature?",
        answer: "A fuel cell converts chemical ΔG directly into electrical work (−νFE) isothermally rather than burning fuel to produce heat and driving a thermal cycle.",
        whyItMatters: "Unifies Chapters 4, 5, and 9.",
      },
    ],
    simulatorId: "galvanic",
  },
];
