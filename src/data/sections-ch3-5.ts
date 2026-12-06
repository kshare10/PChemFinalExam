import { SectionContent } from "@/types/curriculum";

export const SECTIONS_CH3_5: SectionContent[] = [
  {
    id: "3.1",
    chapter: 3,
    moduleId: "thermodynamics",
    title: "Work and Heat",
    coreIdea:
      "Work (w) and heat (q) are path functions—energy crossing a system boundary, not properties a system possesses. Expansion work depends strongly on the path: vacuum (0) < constant P_ext < reversible (−nRT ln V₂/V₁).",
    keyBullets: [
      "Work and heat exist ONLY while energy is in transit across the boundary; never write Δq or Δw.",
      "Sign convention: anything entering the system is positive (expansion ΔV > 0 gives w < 0; compression gives w > 0).",
      "Three expansion paths from V₁ to V₂ (isothermal ideal gas): (1) into vacuum P_ext = 0 → w = 0; (2) constant P_ext → w = −P_ext ΔV; (3) reversible (P_ext always infinitesimally below P_gas) → w = −nRT ln(V₂/V₁) = maximum work.",
      "On a P–V graph, |w| is the area under the curve (reversible hyperbola encloses more area than the constant-P_ext rectangle).",
      "Heating without phase change: q = m s ΔT (water s = 4.184 J g⁻¹ K⁻¹). State functions (U, H, P, V, T, S, G, A) depend only on start and end.",
    ],
    equations: [
      {
        id: "eq-3.1-3.5",
        title: "Expansion Work & Sensible Heat",
        eqNumber: "Eq. 3.1–3.5",
        latex:
          "w = -P_{\\text{ext}}\\,\\Delta V \\qquad w_{\\text{rev,iso}} = -nRT\\ln\\frac{V_2}{V_1} = -nRT\\ln\\frac{P_1}{P_2} \\qquad q = m\\,s\\,\\Delta T",
        whenToUse: "Computing PV work (constant P_ext vs reversible isothermal ideal gas) and heating without phase change.",
        variables: [
          { symbol: "w", meaning: "Work done ON the system (<0 for expansion)", unit: "J (or L atm × 101.3)" },
          { symbol: "P_ext", meaning: "Constant external opposing pressure", unit: "atm, Pa, or bar" },
          { symbol: "V₁, V₂", meaning: "Initial and final volumes", unit: "L or m³" },
          { symbol: "s", meaning: "Specific heat (water: 4.184)", unit: "J g⁻¹ K⁻¹" },
        ],
        pitfall: "Forgetting 1 L atm = 101.3 J when calculating −P_ext ΔV in L·atm!",
      },
    ],
    workedExamples: [
      {
        id: "ex-3.1",
        label: "Example 3.1",
        title: "Three ways to expand 0.850 mol ideal gas at 300 K (15.0 → 1.00 atm)",
        given: "n = 0.850 mol, T = 300 K, P₁ = 15.0 atm, P₂ = 1.00 atm.",
        steps: [
          "Into vacuum (P_ext = 0): w = 0 J, q = 0 J.",
          "Against constant P_ext = 1.00 atm: V₁ = 1.40 L, V₂ = 20.9 L → w = −(1.00)(19.5) L atm × 101.3 = −1980 J, q = +1980 J.",
          "Reversible isothermal: w = −(0.850)(8.314)(300) ln(15.0/1.00) = −5740 J (maximum work), q = +5740 J.",
        ],
        answer: "|w|: 0 < 1980 J < 5740 J",
      },
    ],
    checkpoints: [
      {
        id: "cp-3.1-1",
        question: "You warm 100 g of water from 20 °C to 30 °C either with a burner or by stirring paddles. Which quantities are identical?",
        answer: "ΔT and ΔU are identical (state functions); q and w differ (burner: q = +4184 J, w = 0; stirrer: q = 0, w = +4184 J).",
        whyItMatters: "Illustrates state vs path functions cleanly.",
      },
    ],
    simulatorId: "pv-work",
  },
  {
    id: "3.2",
    chapter: 3,
    moduleId: "thermodynamics",
    title: "The First Law of Thermodynamics",
    coreIdea:
      "Energy is conserved (ΔE_sys = −ΔE_surr): a system's internal energy U changes only via heat and work, ΔU = q + w. At constant volume (bomb calorimeter), w = 0 so ΔU = q_V.",
    keyBullets: [
      "Internal energy U sums all molecular kinetic (translational, rotational, vibrational), electronic, nuclear, and interaction energies. Only ΔU is measurable.",
      "Sign rule (Table 3.2): q > 0 (endothermic), q < 0 (exothermic), w > 0 (compression), w < 0 (expansion).",
      "Constant volume (bomb calorimeter, sealed steel vessel in ~30 atm O₂): ΔV = 0 → w = 0 → ΔU = q_V = −C_cal ΔT (negative for combustion).",
    ],
    equations: [
      {
        id: "eq-3.6-3.8",
        title: "First Law & Constant-Volume Calorimetry",
        eqNumber: "Eq. 3.6–3.8",
        latex: "\\Delta U = q + w \\qquad dU = dq + dw \\qquad \\Delta U = q_V",
        whenToUse: "Any First Law energy balance or bomb calorimeter measurement.",
        variables: [
          { symbol: "ΔU", meaning: "Change in internal energy", unit: "J or kJ" },
          { symbol: "q_V", meaning: "Heat absorbed at constant volume", unit: "J" },
          { symbol: "C_cal", meaning: "Calorimeter heat capacity", unit: "J K⁻¹ or kJ K⁻¹" },
        ],
        pitfall: "When a combustion heats the bomb calorimeter (+ΔT), q_rxn = −C_cal ΔT (exothermic, negative!).",
      },
    ],
    checkpoints: [
      {
        id: "cp-3.2-1",
        question: "Why does a bomb calorimeter directly measure ΔU rather than ΔH?",
        answer: "A bomb calorimeter is a rigid sealed container (constant V), so ΔV = 0, no P–V work is done (w = 0), and q_V = ΔU.",
        whyItMatters: "Contrasts directly with a coffee-cup calorimeter (constant P → ΔH).",
      },
    ],
  },
  {
    id: "3.3",
    chapter: 3,
    moduleId: "thermodynamics",
    title: "Enthalpy",
    coreIdea:
      "Most lab and biological processes run open to constant atmospheric pressure, where enthalpy H = U + PV equals heat exchanged: ΔH = q_P = ΔU + Δn_gas RT.",
    keyBullets: [
      "Coffee-cup calorimeter (open to air, constant P): measures q_P = ΔH.",
      "ΔH and ΔU differ by Δ(PV), which is negligible for solids/liquids or Δn_gas = 0, and significant only when gas moles change.",
      "For ideal gases at constant T: ΔH = ΔU + Δn_gas RT, where Δn_gas = moles of gas products − moles of gas reactants.",
    ],
    equations: [
      {
        id: "eq-3.10-3.12",
        title: "Enthalpy & ΔH vs ΔU",
        eqNumber: "Eq. 3.10–3.12",
        latex: "H = U + PV \\qquad \\Delta H = q_P = \\Delta U + P\\,\\Delta V \\qquad \\Delta H = \\Delta U + \\Delta n_{\\text{gas}}\\,RT",
        whenToUse: "Constant-pressure processes or converting between ΔH and ΔU for reactions involving gases.",
        variables: [
          { symbol: "H, ΔH", meaning: "Enthalpy and its change", unit: "J or kJ" },
          { symbol: "Δn_gas", meaning: "Gas moles (products − reactants)", unit: "mol" },
          { symbol: "R", meaning: "Gas constant (8.314 J K⁻¹ mol⁻¹; divide by 1000 for kJ)", unit: "J K⁻¹ mol⁻¹" },
        ],
        pitfall: "Counting liquids/solids in Δn_gas, or forgetting to convert RT from J to kJ!",
      },
    ],
    workedExamples: [
      {
        id: "ex-3.4",
        label: "Example 3.4 & Na + H₂O",
        title: "Comparing ΔH and ΔU",
        given: "2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g), ΔH = −367.5 kJ at 298 K; also ice melting vs water boiling.",
        steps: [
          "Na + H₂O: Δn_gas = +1 mol → ΔU = ΔH − Δn_gas RT = −367.5 − (1)(8.314)(298)/1000 = −370.0 kJ.",
          "Melting ice (condensed phases only): ΔH − ΔU = −0.16 J mol⁻¹ (tiny). Boiling water (makes 1 mol gas): +3100 J mol⁻¹ (large).",
        ],
        answer: "ΔU = −370.0 kJ for Na + water",
      },
    ],
    checkpoints: [
      {
        id: "cp-3.3-1",
        question: "For N₂(g) + 3H₂(g) → 2NH₃(g) (Δ_r H° = −92.6 kJ/mol at 298 K), is Δ_r U° more negative or less negative than Δ_r H°?",
        answer: "Δn_gas = 2 − 4 = −2, so ΔU = ΔH − (−2)RT = −92.6 + 4.96 = −87.6 kJ/mol (less negative, because surroundings compress the system).",
        whyItMatters: "Tests sign of Δn_gas RT carefully.",
      },
    ],
  },
  {
    id: "3.4",
    chapter: 3,
    moduleId: "thermodynamics",
    title: "A Closer Look at Heat Capacities",
    coreIdea:
      "Heat capacity C_V = (∂U/∂T)_V tracks internal energy change while C_P = (∂H/∂T)_P tracks enthalpy change; for an ideal gas, C̄_P − C̄_V = R because constant-P heating also pays for expansion work.",
    keyBullets: [
      "C = q/ΔT (extensive, J K⁻¹); molar C̄ = q/(nΔT) (intensive, J K⁻¹ mol⁻¹).",
      "Ideal gas: C̄_P − C̄_V = R, and γ = C̄_P / C̄_V.",
      "Monatomic ideal gas (He, Ar): C̄_V = (3/2)R = 12.47, C̄_P = (5/2)R = 20.79 J K⁻¹ mol⁻¹, γ = 5/3 ≈ 1.67.",
      "Diatomic ideal gas at room T (N₂, O₂): C̄_V = (5/2)R = 20.79, C̄_P = (7/2)R = 29.10 J K⁻¹ mol⁻¹, γ = 7/5 = 1.40.",
      "For solids and liquids, C_P ≈ C_V. When C̄_P = a + bT (large ΔT), integrate: ΔH = n[a(T₂ − T₁) + (b/2)(T₂² − T₁²)].",
    ],
    equations: [
      {
        id: "eq-3.13-3.21",
        title: "Heat Capacities & Ideal Gas Relation",
        eqNumber: "Eq. 3.13–3.21",
        latex:
          "C_V = \\left(\\frac{\\partial U}{\\partial T}\\right)_V \\qquad C_P = \\left(\\frac{\\partial H}{\\partial T}\\right)_P \\qquad \\bar{C}_P - \\bar{C}_V = R \\qquad \\gamma = \\frac{\\bar{C}_P}{\\bar{C}_V}",
        whenToUse: "Computing ΔU = nC̄_V ΔT and ΔH = nC̄_P ΔT (valid for any path of an ideal gas!).",
        variables: [
          { symbol: "C̄_V, C̄_P", meaning: "Molar heat capacities at const V / const P", unit: "J K⁻¹ mol⁻¹" },
          { symbol: "γ", meaning: "Heat capacity ratio", unit: "dimensionless" },
        ],
        pitfall: "Even when volume changes (like an adiabatic or constant-P process), for an ideal gas ΔU STILL equals nC̄_V ΔT because U depends ONLY on T!",
      },
    ],
    checkpoints: [
      {
        id: "cp-3.4-1",
        question: "Why is C̄_P always larger than C̄_V for an ideal gas?",
        answer: "At constant P, extra heat must supply the PΔV = nRΔT expansion work in addition to raising internal energy (C̄_V ΔT).",
        whyItMatters: "Direct derivation of C̄_P − C̄_V = R.",
      },
    ],
  },
  {
    id: "3.5",
    chapter: 3,
    moduleId: "thermodynamics",
    title: "Gas Expansion (Isothermal & Adiabatic)",
    coreIdea:
      "For an ideal gas, U and H depend only on T: isothermal expansion gives ΔU = ΔH = 0 (q = −w), whereas adiabatic expansion (q = 0) drains internal energy so the gas cools (T₁V₁^(γ−1) = T₂V₂^(γ−1) when reversible).",
    keyBullets: [
      "Isothermal ideal gas: ΔT = 0 → ΔU = 0, ΔH = 0, so q = −w.",
      "Adiabatic (q = 0): gas pays for expansion work out of U, so it cools on expansion and warms on compression. w = ΔU = nC̄_V ΔT and ΔH = nC̄_P ΔT.",
      "Reversible adiabatic ideal gas: PV^γ = const and TV^(γ−1) = const. Because T drops, the adiabat is STEEPER than the isotherm → |w_adiabatic| < |w_isothermal|.",
      "Irreversible adiabatic against constant P_ext = P₂: nC̄_V(T₂ − T₁) = −P₂(V₂ − V₁). Gas cools, but LESS than in the reversible case (Example: opening a soda bottle makes fog).",
    ],
    equations: [
      {
        id: "eq-3.22-3.26",
        title: "Reversible & Irreversible Adiabatic Expansion",
        eqNumber: "Eq. 3.22–3.26",
        latex:
          "T_1 V_1^{\\gamma-1} = T_2 V_2^{\\gamma-1} \\qquad P_1 V_1^{\\gamma} = P_2 V_2^{\\gamma} \\qquad q = 0,\\; w = \\Delta U = n\\bar{C}_V(T_2 - T_1) \\qquad n\\bar{C}_V(T_2 - T_1) = -P_2(V_2 - V_1)",
        whenToUse: "Use PV^γ ONLY for reversible adiabatic ideal gas; use Eq. 3.26 when P_ext = P₂ is constant.",
        variables: [
          { symbol: "γ", meaning: "C̄_P/C̄_V (5/3 monatomic, 7/5 diatomic)", unit: "dimensionless" },
          { symbol: "T₁, T₂", meaning: "Initial and final temperature", unit: "K" },
          { symbol: "P₂", meaning: "Final = constant external pressure (irreversible)", unit: "atm or Pa" },
        ],
        pitfall: "Using PV^γ = const for an IRREVERSIBLE adiabatic expansion! It is valid ONLY when reversible.",
      },
    ],
    tables: [
      {
        title: "Ideal Gas Expansion Summary (4 Cases)",
        headers: ["Process", "q", "w", "ΔU", "ΔH", "T"],
        rows: [
          ["Isothermal reversible", "+nRT ln(V₂/V₁)", "−nRT ln(V₂/V₁)", "0", "0", "constant"],
          ["Isothermal, const P_ext", "+P_ext ΔV", "−P_ext ΔV", "0", "0", "constant"],
          ["Adiabatic reversible", "0", "nC̄_V ΔT", "nC̄_V ΔT", "nC̄_P ΔT", "drops (PV^γ=const)"],
          ["Adiabatic, const P_ext", "0", "nC̄_V ΔT = −P_ext ΔV", "nC̄_V ΔT", "nC̄_P ΔT", "drops (less)"],
        ],
      },
    ],
    workedExamples: [
      {
        id: "ex-3.7",
        label: "Example 3.7",
        title: "Reversible adiabatic expansion (0.850 mol monatomic, 300 K, 15.0 → 1.00 atm)",
        given: "n = 0.850 mol, γ = 5/3, T₁ = 300 K, P₁ = 15.0 atm, P₂ = 1.00 atm.",
        steps: [
          "V₁ = nRT₁/P₁ = 1.40 L.",
          "V₂ = V₁(P₁/P₂)^(1/γ) = 1.40 × 15^(3/5) = 7.11 L.",
          "T₂ = P₂V₂/(nR) = 102 K (big drop!).",
          "w = ΔU = (0.850)(12.47)(102 − 300) = −2.10 × 10³ J (vs −5.74 × 10³ J isothermally).",
        ],
        answer: "T₂ = 102 K, w = −2.10 × 10³ J",
      },
    ],
    checkpoints: [
      {
        id: "cp-3.5-1",
        question: "Why is |w| smaller in a reversible adiabatic expansion than a reversible isothermal expansion between the same P₁ and P₂?",
        answer: "No heat enters (q = 0), so T drops during expansion, making P drop faster with V (steeper adiabat, smaller area under P–V curve).",
        whyItMatters: "Explains Figure 3.7 and why the adiabat is steeper than the isotherm.",
      },
    ],
    simulatorId: "pv-work",
  },
  {
    id: "3.7",
    chapter: 3,
    moduleId: "thermodynamics",
    title: "Thermochemistry (Δ_f H°, Hess's Law & Kirchhoff's Law)",
    coreIdea:
      "Because H is a state function, reaction enthalpies can be added via Hess's law, computed from standard enthalpies of formation (Δ_f H° = 0 for stable elements), and shifted to new temperatures via Kirchhoff's law.",
    keyBullets: [
      "Standard state (°): pure solid/liquid at 1 bar, or ideal gas at 1 bar (tables at 298 K).",
      "Δ_f H° = 0 for elements in their most stable allotrope at 1 bar (O₂(g), C(graphite), H₂(g)), NOT O₃ (+142.7) or C(diamond) (+1.90 kJ/mol).",
      "Watch phases! H₂O(l) = −285.8 vs H₂O(g) = −241.8 kJ/mol (difference = 44.0 kJ/mol = Δ_vap H at 298 K).",
      "Hess's law: reverse a reaction → flip sign of ΔH; multiply coefficients → multiply ΔH.",
      "Kirchhoff's law: Δ_r H₂ = Δ_r H₁ + ΔC_P (T₂ − T₁), where ΔC_P = Σ ν C̄_P(prod) − Σ ν C̄_P(react). Convert ΔC_P from J to kJ!",
    ],
    equations: [
      {
        id: "eq-3.30-3.33",
        title: "Formation Enthalpies & Kirchhoff's Law",
        eqNumber: "Eq. 3.30–3.33",
        latex:
          "\\Delta_r H^\\circ = \\sum \\nu\\,\\Delta_f H^\\circ(\\text{prod}) - \\sum \\nu\\,\\Delta_f H^\\circ(\\text{react}) \\qquad \\Delta_r H_2 = \\Delta_r H_1 + \\Delta C_P\\,(T_2 - T_1)",
        whenToUse: "Finding Δ_r H° at 298 K from tables, or shifting Δ_r H to a different temperature.",
        variables: [
          { symbol: "ν", meaning: "Stoichiometric coefficient", unit: "dimensionless" },
          { symbol: "ΔC_P", meaning: "Σ ν C̄_P(prod) − Σ ν C̄_P(react)", unit: "J K⁻¹ mol⁻¹ (÷1000 for kJ)" },
        ],
        pitfall: "Forgetting to divide ΔC_P(T₂ − T₁) by 1000 to convert J to kJ before adding to Δ_r H₁ in kJ/mol!",
      },
    ],
    workedExamples: [
      {
        id: "ex-3.11",
        label: "Example 3.11",
        title: "Kirchhoff's law: 3O₂ → 2O₃ at 380 K",
        given: "Δ_r H°(298 K) = 285.4 kJ/mol, C̄_P(O₃) = 38.2, C̄_P(O₂) = 29.4 J K⁻¹ mol⁻¹.",
        steps: [
          "ΔC_P = 2(38.2) − 3(29.4) = −11.8 J K⁻¹ mol⁻¹.",
          "Δ_r H(380 K) = 285.4 + (−11.8)(380 − 298)/1000 = 285.4 − 0.97 = 284.4 kJ/mol.",
        ],
        answer: "284.4 kJ mol⁻¹",
      },
    ],
    checkpoints: [
      {
        id: "cp-3.7-1",
        question: "Why is Δ_f H° = 0 for C(graphite) and O₂(g), but NOT for C(diamond) or O₃(g)?",
        answer: "By definition, Δ_f H° = 0 only for the most stable allotrope of an element at 1 bar and 298 K.",
        whyItMatters: "Prevents zeroing out ozone or diamond in formation calculations.",
      },
    ],
  },
  {
    id: "3.8",
    chapter: 3,
    moduleId: "thermodynamics",
    title: "Bond Energies and Bond Enthalpies",
    coreIdea:
      "Bond enthalpy (ΔH to break a bond) estimates reaction enthalpy via Reactants − Products (bonds broken minus bonds formed)—the opposite subtraction order from Δ_f H°!",
    keyBullets: [
      "Bond energy (ΔU from lowest vibrational state, accounting for zero-point energy at 0 K) differs slightly from bond enthalpy (ΔH).",
      "Bond dissociation enthalpy is exact for diatomics (H₂ 436.4, N₂ 941.4, HCl 430.9 kJ/mol); polyatomics use average bond enthalpies (O–H in H₂O: first 502, second 427 kJ/mol).",
      "Triple > double > single: C≡C (812) > C=C (619) > C–C (347 kJ/mol).",
      "Estimation only: exact only when all species are diatomics; can mispredict sign if Δ_r H° ≈ 0.",
    ],
    equations: [
      {
        id: "eq-3.34",
        title: "Reaction Enthalpy from Bond Enthalpies",
        eqNumber: "Eq. 3.34",
        latex: "\\Delta_r H^\\circ \\approx \\sum \\text{BE}(\\text{reactants}) - \\sum \\text{BE}(\\text{products}) = \\text{bonds broken} - \\text{bonds formed}",
        whenToUse: "Estimating gas-phase Δ_r H° when given a table of bond enthalpies.",
        variables: [{ symbol: "BE", meaning: "Bond enthalpy per bond", unit: "kJ mol⁻¹" }],
        pitfall: "Doing Products − Reactants with bond enthalpies! Breaking bonds is endothermic (+), forming bonds is exothermic (−), so it is Reactants − Products.",
      },
    ],
    workedExamples: [
      {
        id: "ex-3.12",
        label: "Example 3.12",
        title: "Methane combustion via bond enthalpies",
        given: "CH₄ + 2O₂ → CO₂ + 2H₂O(g). Broken: 4 C–H (414) + 2 O=O (498.8); Formed: 2 C=O (799) + 4 O–H (460).",
        steps: [
          "Broken = 4(414) + 2(498.8) = 2653.6 kJ/mol.",
          "Formed = 2(799) + 4(460) = 3438 kJ/mol.",
          "Δ_r H° ≈ 2653.6 − 3438 = −784.4 kJ/mol (vs −802.3 kJ/mol from Δ_f H°).",
        ],
        answer: "−784.4 kJ mol⁻¹ (estimate)",
      },
    ],
    checkpoints: [
      {
        id: "cp-3.8-1",
        question: "Why is the bond enthalpy formula Reactants − Products, whereas Δ_f H° and S° and Δ_f G° are Products − Reactants?",
        answer: "Bond enthalpy measures energy PUT IN to break bonds (+), whereas formation enthalpy measures energy relative to elements.",
        whyItMatters: "One of the top sign-flip traps on thermochemistry exams.",
      },
    ],
  },
  {
    id: "4.1",
    chapter: 4,
    moduleId: "thermodynamics",
    title: "Spontaneous Processes",
    coreIdea:
      "The First Law conserves energy in both forward and reverse directions; a spontaneous process proceeds on its own in one direction because the reverse is astronomically improbable.",
    keyBullets: [
      "Examples: a bouncing ball converts kinetic energy to random thermal motion of floor molecules; gas expands into a vacuum (ΔU = 0) and never re-compresses into one corner; ice melts at 20 °C even though U rises.",
      "Energy (ΔU or ΔH) alone cannot predict spontaneity—we need entropy S.",
    ],
    equations: [],
    checkpoints: [
      {
        id: "cp-4.1-1",
        question: "Give an example of a spontaneous endothermic process and explain why the First Law doesn't forbid its reverse.",
        answer: "Ice melting at 20 °C (ΔH > 0) or ideal gas expanding into vacuum (ΔU = 0). Refreezing at 20 °C would still conserve total energy, so the First Law cannot rule it out.",
        whyItMatters: "Motivates the Second Law and entropy.",
      },
    ],
  },
  {
    id: "4.2",
    chapter: 4,
    moduleId: "thermodynamics",
    title: "Entropy (Statistical & Thermodynamic)",
    coreIdea:
      "Entropy S is a state function defined statistically from probability (ΔS = k_B ln(p₂/p₁)) and thermodynamically from reversible heat (dS = dq_rev / T).",
    keyBullets: [
      "Probability that N molecules are all in one half of a box: p = (1/2)^N. For N = 6 × 10²³, p ≈ 0 → spontaneous change moves toward the most probable state.",
      "Logarithm makes S extensive while probabilities multiply.",
      "Isothermal ideal gas expansion: ΔS = nR ln(V₂/V₁) — same whether reversible or irreversible because S is a state function!",
      "Thermodynamic definition: ΔS = q_rev / T. For an irreversible path between the same states, q_irrev < q_rev, so ΔS > q_irrev / T.",
    ],
    equations: [
      {
        id: "eq-4.1-4.5",
        title: "Statistical & Thermodynamic Entropy",
        eqNumber: "Eq. 4.1–4.5",
        latex:
          "p = \\left(\\frac{1}{2}\\right)^N \\qquad \\Delta S = nR\\ln\\frac{V_2}{V_1} \\qquad \\Delta S = \\frac{q_{\\text{rev}}}{T} \\qquad dS = \\frac{dq_{\\text{rev}}}{T}",
        whenToUse: "Isothermal gas volume changes or reversible heat transfers at constant T.",
        variables: [
          { symbol: "S, ΔS", meaning: "Entropy and its change", unit: "J K⁻¹" },
          { symbol: "q_rev", meaning: "Heat along a REVERSIBLE path", unit: "J" },
          { symbol: "T", meaning: "Constant absolute temperature", unit: "K" },
        ],
        pitfall: "Plugging q_irrev = 0 (free expansion into vacuum) into ΔS_sys = q/T and concluding ΔS_sys = 0! For free expansion, ΔS_sys = nR ln(V₂/V₁) > 0.",
      },
    ],
    workedExamples: [
      {
        id: "ex-4.1",
        label: "Example 4.1",
        title: "Isothermal expansion: 2.0 mol, 1.5 L → 2.4 L",
        given: "n = 2.0 mol, V₁ = 1.5 L, V₂ = 2.4 L, constant T.",
        steps: ["ΔS = (2.0)(8.314) ln(2.4/1.5) = +7.8 J K⁻¹."],
        answer: "+7.8 J K⁻¹",
      },
    ],
    checkpoints: [
      {
        id: "cp-4.2-1",
        question: "For 1 mol ideal gas doubling volume at 298 K into a vacuum vs reversibly, compare ΔS_sys.",
        answer: "Identical: ΔS_sys = (1.00)(8.314) ln 2 = +5.76 J K⁻¹ in both cases, because S is a state function.",
        whyItMatters: "Separates ΔS_sys (state function) from ΔS_surr (depends on actual heat exchanged).",
      },
    ],
  },
  {
    id: "4.3",
    chapter: 4,
    moduleId: "thermodynamics",
    title: "The Carnot Heat Engine, Refrigerators & Heat Pumps",
    coreIdea:
      "A reversible Carnot cycle (2 isotherms + 2 adiabats) sets the universal maximum engine efficiency η = 1 − T₁/T₂ and proves ∮ dq_rev/T = 0, establishing entropy as a state function.",
    keyBullets: [
      "4 reversible steps for 1 mol ideal gas: (1) isothermal expansion at T₂ (q₂ > 0); (2) adiabatic expansion T₂ → T₁ (q=0); (3) isothermal compression at T₁ (q₁ < 0); (4) adiabatic compression T₁ → T₂ (q=0). Geometrically V₂/V₁ = V₃/V₄.",
      "Cycle net: ΔU = 0, q₁ + q₂ = −w_cycle, w_cycle = −R(T₂ − T₁) ln(V₂/V₁).",
      "Engine efficiency: η = −w/q₂ = 1 − T₁/T₂ (always < 1; needs T₁ = 0 K for η = 1).",
      "Run backwards: Refrigerator COP_fridge = q₁/w = T₁/(T₂ − T₁); Heat Pump COP_hp = |q₂|/w = T₂/(T₂ − T₁) = COP_fridge + 1. COP can exceed 1!",
      "Crucial proof: q₂/T₂ + q₁/T₁ = 0 around the closed cycle → S is a state function.",
    ],
    equations: [
      {
        id: "eq-4.6-4.15",
        title: "Carnot Efficiency & COP",
        eqNumber: "Eq. 4.6–4.15",
        latex:
          "\\eta = \\frac{-w}{q_2} = 1 - \\frac{T_1}{T_2} \\qquad \\text{COP}_{\\text{fridge}} = \\frac{T_1}{T_2 - T_1} \\qquad \\text{COP}_{\\text{hp}} = \\frac{T_2}{T_2 - T_1}",
        whenToUse: "Maximum work from a heat engine, or minimum work for a refrigerator/heat pump between T_cold (T₁) and T_hot (T₂).",
        variables: [
          { symbol: "T₂", meaning: "HOT reservoir temperature", unit: "K" },
          { symbol: "T₁", meaning: "COLD reservoir temperature", unit: "K" },
          { symbol: "η", meaning: "Thermodynamic efficiency (0 to 1)", unit: "dimensionless" },
          { symbol: "COP", meaning: "Coefficient of performance (can be > 1)", unit: "dimensionless" },
        ],
        pitfall: "Swapping T₁ and T₂ in COP_fridge vs COP_hp, or forgetting to convert °C to Kelvin!",
      },
    ],
    workedExamples: [
      {
        id: "ex-4.2-4.3",
        label: "Examples 4.2 & 4.3",
        title: "Carnot Steam Turbine & Winter Heat Pump",
        given: "Ex 4.2: T₂ = 833 K, T₁ = 311 K. Ex 4.3: Deliver 5000 J into house at 295 K when outdoors is 278 K vs 263 K.",
        steps: [
          "Ex 4.2: η = (833 − 311)/833 = 0.63 (63%).",
          "Ex 4.3: w = |q₂|(1 − T₁/T₂). At 278 K: 5000(1 − 278/295) = 288 J. At 263 K: 5000(1 − 263/295) = 542 J.",
        ],
        answer: "η = 0.63; heat-pump work = 288 J (278 K) or 542 J (263 K)",
      },
    ],
    checkpoints: [
      {
        id: "cp-4.3-1",
        question: "Why can a heat pump have COP = 14.7 (> 1) without violating conservation of energy?",
        answer: "It is not creating energy—it uses 1 J of work to MOVE 13.7 J of existing outdoor thermal energy indoors, delivering 14.7 J.",
        whyItMatters: "Explains COP_hp = COP_fridge + 1.",
      },
    ],
    simulatorId: "carnot",
  },
  {
    id: "4.4",
    chapter: 4,
    moduleId: "thermodynamics",
    title: "The Second Law of Thermodynamics",
    coreIdea:
      "The Second Law states ΔS_univ = ΔS_sys + ΔS_surr ≥ 0: > 0 means spontaneous (irreversible), = 0 means equilibrium (reversible), and < 0 is impossible.",
    keyBullets: [
      "Either ΔS_sys or ΔS_surr alone CAN be negative, as long as their sum is ≥ 0.",
      "Surroundings are so huge they always respond reversibly at T_surr, so use ACTUAL heat: ΔS_surr = q_surr / T = −q_sys / T.",
      "Isothermal expansion comparison: Reversible (ΔS_sys + ΔS_surr = 0); Vacuum (ΔS_surr = 0 → ΔS_univ = nR ln V₂/V₁ > 0); Constant P_ext (ΔS_surr = −P_ext ΔV/T → ΔS_univ > 0).",
    ],
    equations: [
      {
        id: "eq-4.16",
        title: "Second Law Criterion",
        eqNumber: "Eq. 4.16",
        latex: "\\Delta S_{\\text{univ}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} \\geq 0 \\qquad \\Delta S_{\\text{surr}} = \\frac{q_{\\text{surr}}}{T} = -\\frac{q_{\\text{sys}}}{T}",
        whenToUse: "Testing spontaneity using universe entropy.",
        variables: [
          { symbol: "ΔS_univ", meaning: "Total entropy change (>0 spontaneous, =0 equilibrium)", unit: "J K⁻¹" },
          { symbol: "q_sys", meaning: "Actual heat absorbed by system", unit: "J" },
        ],
      },
    ],
    workedExamples: [
      {
        id: "ex-4.4",
        label: "Example 4.4",
        title: "0.50 mol at 293 K expanding 1.0 → 5.0 L against 2.0 atm",
        given: "n = 0.50 mol, T = 293 K, V₁ = 1.0 L, V₂ = 5.0 L, P_ext = 2.0 atm.",
        steps: [
          "ΔS_sys = (0.50)(8.314) ln 5 = +6.7 J K⁻¹.",
          "q_sys = −w = P_ext ΔV = (2.0)(4.0) L atm × 101.3 = +810 J → ΔS_surr = −810/293 = −2.8 J K⁻¹.",
          "ΔS_univ = +6.7 − 2.8 = +3.9 J K⁻¹ > 0 (spontaneous).",
        ],
        answer: "ΔS_univ = +3.9 J K⁻¹",
      },
    ],
    checkpoints: [
      {
        id: "cp-4.4-1",
        question: "Why do we use q_actual in ΔS_surr = −q_sys/T even when the system undergoes an irreversible process?",
        answer: "The surroundings act as an infinite thermal reservoir that absorbs heat reversibly at constant T.",
        whyItMatters: "Essential for Example 4.4 and supercooled water (Example 4.7).",
      },
    ],
  },
  {
    id: "4.5",
    chapter: 4,
    moduleId: "thermodynamics",
    title: "Entropy Changes: Mixing, Phase Transitions & Heating",
    coreIdea:
      "Compute ΔS for ideal gas mixing (always > 0), reversible phase transitions (ΔH/T, Trouton's rule ≈ 88 J K⁻¹ mol⁻¹), heating (nC̄_P ln T₂/T₁), and irreversible phase transitions via a reversible 3-step path.",
    keyBullets: [
      "Mixing ideal gases: Δ_mix S = −R(n_A ln x_A + n_B ln x_B) > 0 (since x < 1 → ln x < 0); ΔS_surr = 0.",
      "Normal phase change (equilibrium at T_f or T_b): Δ_fus S = Δ_fus H / T_f; Δ_vap S = Δ_vap H / T_b; ΔS_univ = 0.",
      "Trouton's rule: most liquids have Δ_vap S ≈ 88 J K⁻¹ mol⁻¹. H-bonded liquids (H₂O 109.3, ethanol 111.9) are higher because the liquid is unusually ordered.",
      "Heating at constant P: ΔS = ∫(C_P/T) dT = nC̄_P ln(T₂/T₁) for constant C̄_P.",
      "Irreversible phase change (e.g., supercooled water freezing at −10 °C): build a 3-step reversible path for ΔS_sys (warm liquid → freeze at 273 K → cool ice), then compute ΔS_surr = q_surr / T_actual (263 K).",
    ],
    equations: [
      {
        id: "eq-4.17-4.22",
        title: "Mixing, Phase Changes & Heating Entropy",
        eqNumber: "Eq. 4.17–4.22",
        latex:
          "\\Delta_{\\text{mix}}S = -R(n_A\\ln x_A + n_B\\ln x_B) \\qquad \\Delta_{\\text{vap}}S = \\frac{\\Delta_{\\text{vap}}H}{T_b} \\qquad \\Delta S = n\\bar{C}_P\\ln\\frac{T_2}{T_1}",
        whenToUse: "Ideal gas mixing, boiling/melting at normal T_b/T_f, or constant-P temperature change.",
        variables: [
          { symbol: "x_A, x_B", meaning: "Mole fractions", unit: "dimensionless" },
          { symbol: "Δ_vap H", meaning: "Enthalpy of vaporization (convert kJ → J!)", unit: "J mol⁻¹" },
        ],
        pitfall: "Forgetting to convert ΔH from kJ/mol to J/mol before dividing by T in K!",
      },
    ],
    workedExamples: [
      {
        id: "ex-4.7",
        label: "Example 4.7",
        title: "2.00 mol supercooled water freezing at −10 °C (263 K)",
        given: "C̄_P(liq) = 75.3, C̄_P(ice) = 37.7 J K⁻¹ mol⁻¹, Δ_fus S(273 K) = 22.0 J K⁻¹ mol⁻¹.",
        steps: [
          "Step 1 (warm liquid 263→273 K): ΔS₁ = 2(75.3)ln(273/263) = +5.62 J K⁻¹; q₁ = +1506 J.",
          "Step 2 (freeze at 273 K): ΔS₂ = −2(22.0) = −44.0 J K⁻¹; q₂ = −1.202 × 10⁴ J.",
          "Step 3 (cool ice 273→263 K): ΔS₃ = 2(37.7)ln(263/273) = −2.81 J K⁻¹; q₃ = −754 J.",
          "Total ΔS_sys = −41.2 J K⁻¹. Net q_surr = −q_sys = +1.12 × 10⁴ J → ΔS_surr = 1.12 × 10⁴ / 263 = +42.6 J K⁻¹.",
          "ΔS_univ = −41.2 + 42.6 = +1.4 J K⁻¹ > 0 (spontaneous!).",
        ],
        answer: "ΔS_univ = +1.4 J K⁻¹",
      },
    ],
    checkpoints: [
      {
        id: "cp-4.5-1",
        question: "Why does water violate Trouton's rule (Δ_vap S = 109.3 vs 88 J K⁻¹ mol⁻¹)?",
        answer: "Strong hydrogen bonding orders liquid water more than a typical nonpolar liquid, so vaporizing it creates a larger jump in entropy.",
        whyItMatters: "Explains Trouton's rule deviations.",
      },
    ],
  },
  {
    id: "4.6",
    chapter: 4,
    moduleId: "thermodynamics",
    title: "The Third Law & Absolute Entropies",
    coreIdea:
      "A pure, perfect crystal at 0 K has S = 0, giving an absolute baseline for third-law molar entropies S̄°—so elements do NOT have S̄° = 0 at 298 K!",
    keyBullets: [
      "Third Law: $\\lim_{T\\to 0} S = 0$ for a pure, perfectly ordered crystal.",
      "Absolute entropy S_T integrates C_P/T from 0 to T (using Debye T³ law C_P = aT³ below ~15 K) plus ΔH_trans/T_trans jumps at melting and boiling.",
      "Elements do NOT have S̄° = 0 at 298 K (e.g., C(graphite) = 5.7, O₂ = 205.0, H₂ = 130.6 J K⁻¹ mol⁻¹).",
      "Reaction entropy: Δ_r S° = Σ ν S̄°(products) − Σ ν S̄°(reactants). Quick sign check: count Δn_gas!",
    ],
    equations: [
      {
        id: "eq-4.23-4.27",
        title: "Third Law & Standard Reaction Entropy",
        eqNumber: "Eq. 4.23–4.27",
        latex:
          "\\lim_{T\\to 0} S = 0 \\qquad S_T = \\int_0^T \\frac{C_P}{T}\\,dT + \\sum\\frac{\\Delta H_{\\text{trans}}}{T_{\\text{trans}}} \\qquad \\Delta_r S^\\circ = \\sum \\nu\\,\\bar{S}^\\circ(\\text{prod}) - \\sum \\nu\\,\\bar{S}^\\circ(\\text{react})",
        whenToUse: "Computing Δ_r S° from Table values at 298 K.",
        variables: [
          { symbol: "S̄°", meaning: "Absolute molar entropy at 1 bar", unit: "J K⁻¹ mol⁻¹" },
          { symbol: "Δ_r S°", meaning: "Standard reaction entropy", unit: "J K⁻¹ mol⁻¹" },
        ],
        pitfall: "Assuming S̄° = 0 for elements like O₂ or N₂ (only Δ_f H° and Δ_f G° are zero for elements!).",
      },
    ],
    workedExamples: [
      {
        id: "ex-4.9",
        label: "Example 4.9",
        title: "Ammonia synthesis at 25 °C: N₂ + 3H₂ → 2NH₃",
        given: "Δ_r H° = −92.6 kJ/mol, Δ_r S° = −198 J K⁻¹ mol⁻¹.",
        steps: [
          "ΔS_surr = −ΔH/T = +92 600 / 298 = +311 J K⁻¹ mol⁻¹.",
          "ΔS_univ = −198 + 311 = +113 J K⁻¹ mol⁻¹ > 0 (spontaneous, though slow!).",
        ],
        answer: "ΔS_univ = +113 J K⁻¹ mol⁻¹ (spontaneous)",
      },
    ],
    checkpoints: [
      {
        id: "cp-4.6-1",
        question: "Which is zero for O₂(g) at 298 K and 1 bar: Δ_f H°, Δ_f G°, or S̄°?",
        answer: "Δ_f H° = 0 and Δ_f G° = 0, but S̄° = 205.0 J K⁻¹ mol⁻¹ (NOT zero!).",
        whyItMatters: "Prevents the single most common Third Law exam mistake.",
      },
    ],
  },
  {
    id: "4.7",
    chapter: 4,
    moduleId: "thermodynamics",
    title: "The Meaning of Entropy (Boltzmann Microstates)",
    coreIdea:
      "Boltzmann's equation S = k_B ln W shows that entropy measures how many microscopic ways (W) energy and molecules can be arranged for a given macroscopic state.",
    keyBullets: [
      "W = N! / (n₁! n₂! n₃! ...), where N = total molecules and n_i = occupancy of energy level i.",
      "Macrostate = bulk P, V, T; Microstate = exact assignment of every molecule. All microstates of equal energy are equally probable.",
      "Perfect crystal at 0 K: every molecule in ground state → W = 1 → S = k_B ln 1 = 0 (Third Law).",
      "Why S increases: expansion (energy levels pack closer in a bigger box), mixing (two expansions), heating (more levels populated), melting/boiling (rotational & translational freedom).",
    ],
    equations: [
      {
        id: "eq-4.28-4.30",
        title: "Boltzmann's Entropy Formula",
        eqNumber: "Eq. 4.28–4.30",
        latex: "W = \\frac{N!}{n_1!\\,n_2!\\,n_3!\\cdots} \\qquad S = k_B\\ln W",
        whenToUse: "Counting microstates or connecting Third Law (W=1 → S=0) to statistical mechanics.",
        variables: [
          { symbol: "W", meaning: "Number of accessible microstates", unit: "dimensionless" },
          { symbol: "n_i", meaning: "Molecules in level i", unit: "dimensionless" },
        ],
      },
    ],
    checkpoints: [
      {
        id: "cp-4.7-1",
        question: "4 distinguishable molecules sit with 2 in level 1 and 2 in level 2. How many microstates W exist?",
        answer: "W = 4! / (2! 2!) = 24 / 4 = 6.",
        whyItMatters: "Matches Practice Exercise 4 in Ch. 4.",
      },
    ],
  },
  {
    id: "5.1",
    chapter: 5,
    moduleId: "thermodynamics",
    title: "Gibbs Energy (G) and Helmholtz Energy (A)",
    coreIdea:
      "Combining ΔS_sys + ΔS_surr ≥ 0 at constant T, P gives G = H − TS (spontaneous if ΔG < 0); at constant T, V it gives A = U − TS (spontaneous if ΔA < 0). Both require ONLY system properties!",
    keyBullets: [
      "Constant T, P: ΔG = ΔH − TΔS (< 0 spontaneous/exergonic; = 0 equilibrium; > 0 nonspontaneous/endergonic).",
      "Constant T, V (sealed rigid container): ΔA = ΔU − TΔS (< 0 spontaneous). If Δn_gas = 0, ΔA ≈ ΔG.",
      "4 Sign Cases (Table 5.1): (−ΔH, +ΔS) always spontaneous; (+ΔH, −ΔS) never spontaneous; (+ΔH, +ΔS) spontaneous at HIGH T; (−ΔH, −ΔS) spontaneous at LOW T.",
      "Switch-over temperature (where ΔG = 0): T = ΔH / ΔS (only meaningful when ΔH and ΔS share the same sign).",
      "Enthalpy-driven (|ΔH| ≫ |TΔS|) vs entropy-driven (|TΔS| ≫ |ΔH|).",
    ],
    equations: [
      {
        id: "eq-5.1-5.6",
        title: "Gibbs & Helmholtz Spontaneity Criteria",
        eqNumber: "Eq. 5.1–5.6",
        latex:
          "G = H - TS,\\; \\Delta G = \\Delta H - T\\Delta S \\leq 0\\;(\\text{const }T,P) \\qquad A = U - TS,\\; \\Delta A = \\Delta U - T\\Delta S \\leq 0\\;(\\text{const }T,V)",
        whenToUse: "Predicting spontaneity from system ΔH (or ΔU) and ΔS alone, or finding crossover temperature T = ΔH/ΔS.",
        variables: [
          { symbol: "ΔG", meaning: "Gibbs energy change (kJ or J)", unit: "kJ mol⁻¹" },
          { symbol: "ΔA", meaning: "Helmholtz energy change (constant T, V)", unit: "kJ mol⁻¹" },
          { symbol: "ΔS", meaning: "System entropy change (÷1000 to match kJ!)", unit: "J K⁻¹ mol⁻¹" },
        ],
        pitfall: "ΔH is almost always given in kJ/mol while ΔS is in J/(K·mol)! Convert ΔS to kJ/(K·mol) before computing ΔH − TΔS or T = ΔH/ΔS.",
      },
    ],
    tables: [
      {
        title: "Four Sign Cases for ΔG = ΔH − TΔS (Table 5.1)",
        headers: ["ΔH", "ΔS", "ΔG", "Spontaneous When?", "Example"],
        rows: [
          ["−", "+", "Always −", "All temperatures", "2H₂O₂(l) → 2H₂O(l) + O₂(g)"],
          ["+", "−", "Always +", "Never (reverse is)", "3O₂(g) → 2O₃(g)"],
          ["+", "+", "+ cold, − hot", "High T (T > ΔH/ΔS)", "CaCO₃(s) → CaO(s) + CO₂(g)"],
          ["−", "−", "− cold, + hot", "Low T (T < ΔH/ΔS)", "N₂(g) + 3H₂(g) → 2NH₃(g)"],
        ],
      },
    ],
    checkpoints: [
      {
        id: "cp-5.1-1",
        question: "CaCO₃ decomposition has ΔH° = +178 kJ/mol and ΔS° = +161 J/(K·mol). Above what T is it spontaneous?",
        answer: "T = 178 000 J / 161 J K⁻¹ = 1106 K (spontaneous above 1106 K because both ΔH and ΔS are positive).",
        whyItMatters: "Direct unit-conversion + Table 5.1 sign check.",
      },
    ],
    simulatorId: "gibbs",
  },
  {
    id: "5.3",
    chapter: 5,
    moduleId: "thermodynamics",
    title: "Standard Molar Gibbs Energy of Formation",
    coreIdea:
      "Δ_f G° = 0 for stable elements at 1 bar and 298 K; Δ_r G° comes from formation tables or Δ_r H° − TΔ_r S°—and remember ΔG ≪ 0 never guarantees fast reaction (diamonds, glucose)!",
    keyBullets: [
      "Δ_r G° = Σ ν Δ_f G°(products) − Σ ν Δ_f G°(reactants) = Δ_r H° − TΔ_r S°.",
      "Thermodynamics gives direction, NOT speed: glucose combustion (Δ_r G° = −2879 kJ/mol) and diamond → graphite (Δ_r G° = −2.87 kJ/mol) are spontaneous yet kinetically trapped by huge E_a.",
    ],
    equations: [
      {
        id: "eq-5.12",
        title: "Standard Reaction Gibbs Energy",
        eqNumber: "Eq. 5.12",
        latex: "\\Delta_r G^\\circ = \\sum \\nu\\,\\Delta_f G^\\circ(\\text{prod}) - \\sum \\nu\\,\\Delta_f G^\\circ(\\text{react}) = \\Delta_r H^\\circ - T\\Delta_r S^\\circ",
        whenToUse: "Computing Δ_r G° at 298 K from Table 5.2.",
        variables: [
          { symbol: "Δ_f G°", meaning: "Standard Gibbs energy of formation (0 for stable elements)", unit: "kJ mol⁻¹" },
        ],
      },
    ],
    tables: [
      {
        title: "Key Δ_f G° Values at 298 K (Table 5.2)",
        headers: ["Substance", "Δ_f G° (kJ/mol)", "Substance", "Δ_f G° (kJ/mol)"],
        rows: [
          ["C(graphite)", "0", "C(diamond)", "+2.87"],
          ["CO₂(g)", "−394.4", "H₂O(l)", "−237.2"],
          ["H₂O(g)", "−228.6", "NH₃(g)", "−16.6"],
          ["CH₄(g)", "−50.79", "C₂H₅OH(l)", "−174.2"],
          ["Glucose(s)", "−910.6", "O₃(g)", "+163.4"],
        ],
      },
    ],
    checkpoints: [
      {
        id: "cp-5.3-1",
        question: "Since ΔG° = −2.87 kJ/mol for diamond → graphite, why do diamonds last for eons?",
        answer: "Thermodynamics only tells direction (ΔG < 0), not rate; breaking C–C bonds has a huge activation energy barrier (kinetics).",
        whyItMatters: "Links Chapter 5 directly to Chapter 15.",
      },
    ],
  },
  {
    id: "5.4",
    chapter: 5,
    moduleId: "thermodynamics",
    title: "Dependence of Gibbs Energy on T and P",
    coreIdea:
      "From dG = V dP − S dT: G always decreases with T (slope −S, steepest for gases) and increases with P (slope V: ΔG = nRT ln(P₂/P₁) for ideal gases, VΔP for liquids/solids).",
    keyBullets: [
      "Constant P: (∂G/∂T)_P = −S < 0, and Gibbs–Helmholtz: [∂(ΔG/T)/∂T]_P = −ΔH/T² (shows how equilibrium shifts with T).",
      "Constant T: (∂G/∂P)_T = V > 0.",
      "Ideal gas at constant T: ΔG = nRT ln(P₂/P₁), and chemical potential / molar Gibbs energy Ḡ = Ḡ° + RT ln(P / 1 bar).",
      "Liquids & solids (nearly incompressible): ΔG = V ΔP (tiny compared to gases).",
    ],
    equations: [
      {
        id: "eq-5.13-5.18",
        title: "Gibbs–Helmholtz & Pressure Dependence of G",
        eqNumber: "Eq. 5.13–5.18",
        latex:
          "\\left(\\frac{\\partial G}{\\partial T}\\right)_P = -S \\qquad \\left[\\frac{\\partial (\\Delta G/T)}{\\partial T}\\right]_P = -\\frac{\\Delta H}{T^2} \\qquad \\Delta G = nRT\\ln\\frac{P_2}{P_1}\\;(\\text{ideal gas}) \\qquad \\Delta G = V\\Delta P\\;(\\text{liq/solid})",
        whenToUse: "Isothermal pressure change of gases vs condensed phases, or temperature slope of G.",
        variables: [
          { symbol: "Ḡ°", meaning: "Molar Gibbs energy at 1 bar (depends only on T)", unit: "J mol⁻¹" },
          { symbol: "ΔP", meaning: "Pressure change (in Pa if V is in m³)", unit: "Pa or bar" },
        ],
        pitfall: "In ΔG = VΔP, convert bar to Pa (×10⁵) when V is in m³ mol⁻¹ so VΔP comes out in J!",
      },
    ],
    workedExamples: [
      {
        id: "ex-5.4",
        label: "Example 5.4 & Squeezing Water",
        title: "Compressing gas vs squeezing liquid water",
        given: "Gas: 0.590 mol at 300 K, 1.50 → 6.90 bar. Liquid: 1 mol water (V = 1.80 × 10⁻⁵ m³), 1 → 101 bar.",
        steps: [
          "Gas: ΔG = (0.590)(8.314)(300) ln(6.90/1.50) = +2.25 × 10³ J.",
          "Water: ΔP = 100 bar = 1.00 × 10⁷ Pa → ΔG = (1.80 × 10⁻⁵)(1.00 × 10⁷) = 180 J (tiny compared to gas!).",
        ],
        answer: "+2250 J (gas) vs +180 J (liquid)",
      },
    ],
    checkpoints: [
      {
        id: "cp-5.4-1",
        question: "Why does Ḡ of a gas drop faster with rising T than Ḡ of a liquid or solid?",
        answer: "(∂Ḡ/∂T)_P = −S̄, and gases have far larger molar entropy S̄ than liquids or solids.",
        whyItMatters: "Explains phase crossover curves and Figure 5.1/5.3.",
      },
    ],
  },
];
