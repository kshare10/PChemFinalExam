import { SectionContent } from "@/types/curriculum";

export const SECTIONS_CH1_2: SectionContent[] = [
  {
    id: "1.1",
    chapter: 1,
    moduleId: "gases-ktg",
    title: "Nature of Physical Chemistry",
    coreIdea:
      "Physical chemistry applies quantitative models and postulates to explain and predict chemical behavior using two complementary lenses: macroscopic (phenomenological) and microscopic (molecular).",
    keyBullets: [
      "Macroscopic (phenomenological) approach: thermodynamics and empirical reaction rates track bulk variables (P, V, T, ΔH, k) without assuming molecular structure.",
      "Microscopic (molecular) approach: kinetic theory and quantum mechanics explain behavior from individual atoms, collisions, and energy levels.",
      "Every model has scope and limitations—always check what assumptions (e.g., ideal gas, dilute solution) must hold before applying an equation.",
    ],
    equations: [],
    checkpoints: [
      {
        id: "cp-1.1-1",
        question: "How do the macroscopic and microscopic approaches in physical chemistry differ?",
        answer:
          "Macroscopic (thermodynamics, empirical rates) uses bulk measurable properties (P, V, T) without atomic assumptions; microscopic (kinetic theory, quantum mechanics) models individual molecules and collisions.",
        whyItMatters:
          "Throughout CHEM 300 you switch between bulk equations (ΔG, PV=nRT) and molecular pictures (k_B T, ionic atmospheres, activated complexes).",
      },
    ],
  },
  {
    id: "1.2",
    chapter: 1,
    moduleId: "gases-ktg",
    title: "Some Basic Definitions",
    coreIdea:
      "A system is the part of the universe under study, separated by a boundary from the surroundings; its properties are either extensive (scale with amount) or intensive (independent of amount).",
    keyBullets: [
      "Open system: exchanges both mass and energy with surroundings (e.g., open beaker, coffee-cup calorimeter).",
      "Closed system: exchanges energy (heat/work) but NOT mass (e.g., sealed piston-cylinder).",
      "Isolated system: exchanges neither mass nor energy (e.g., rigid, perfectly insulated bomb + bath).",
      "Extensive properties depend on amount of substance: mass, volume V, area, internal energy U, enthalpy H, entropy S, Gibbs energy G, charge.",
      "Intensive properties do NOT depend on amount: temperature T, pressure P, density ρ = m/V, molar volume V̄ = V/n, molar mass, electrical potential E°, E.",
      "Ratio of two extensive properties is always intensive (e.g., density = mass/volume, molar enthalpy = H/n).",
    ],
    equations: [],
    tables: [
      {
        title: "System Types & Property Classification",
        headers: ["Category", "Mass Exchange?", "Energy Exchange?", "Examples"],
        rows: [
          ["Open system", "Yes", "Yes", "Boiling water in open flask; living cell"],
          ["Closed system", "No", "Yes", "Gas in sealed cylinder with movable piston"],
          ["Isolated system", "No", "No", "Insulated rigid thermos; system + surroundings (universe)"],
        ],
      },
    ],
    checkpoints: [
      {
        id: "cp-1.2-1",
        question:
          "If you pour two identical beakers of water at 25 °C together, which doubles: volume, density, temperature, or internal energy?",
        answer: "Volume and internal energy double (extensive); density and temperature stay the same (intensive).",
        whyItMatters:
          "Exam questions test intensive vs extensive constantly—especially why E° and molar Gibbs energy Ḡ don't double when you double a reaction.",
      },
    ],
    traps: [
      {
        trap: "Thinking pressure or cell potential E° scales with sample size.",
        fix: "P = force/area and E° are intensive. Molar properties (V̄, C̄_P, Ḡ) are also intensive.",
      },
    ],
  },
  {
    id: "1.3",
    chapter: 1,
    moduleId: "gases-ktg",
    title: "An Operational Definition of Temperature",
    coreIdea:
      "Thermal equilibrium defines temperature operationally via the Zeroth Law of Thermodynamics: systems in thermal equilibrium with a third system are in thermal equilibrium with each other.",
    keyBullets: [
      "Two closed containers A and B in thermal contact exchange heat until thermal equilibrium is reached.",
      "All states (P_A', V_A'), (P_A'', V_A''), ... of A in thermal equilibrium with B share the same temperature and lie on a single curve called an isotherm (plot of P vs V at constant T).",
      "Zeroth Law of Thermodynamics: if A is in thermal equilibrium with B, and B is in thermal equilibrium with C, then A is in thermal equilibrium with C.",
    ],
    equations: [],
    checkpoints: [
      {
        id: "cp-1.3-1",
        question: "What does an isotherm on a P–V graph represent, and what law underpins temperature measurement?",
        answer:
          "An isotherm is the locus of all (P, V) states of a fixed amount of gas at the same temperature; the Zeroth Law guarantees a thermometer can compare temperatures of two separate systems.",
        whyItMatters: "Isotherms reappear directly in Section 1.8 (CO₂ condensation) and Chapter 3 (isothermal expansion work).",
      },
    ],
  },
  {
    id: "1.4",
    chapter: 1,
    moduleId: "gases-ktg",
    title: "Units, Barometers, Manometers & the Mole",
    coreIdea:
      "Master SI base units, exact pressure/energy conversions (bar vs atm vs Pa, cal vs J), manometer readings, weighted isotopic atomic masses, and the mole.",
    keyBullets: [
      "7 SI base units: m (length), kg (mass), s (time), A (current), K (kelvin—no degree sign °), mol (amount), cd (luminous intensity).",
      "Force: 1 N = 1 kg m s⁻². Pressure: P = F/A, 1 Pa = 1 N m⁻².",
      "Exact pressure conversions: 1 bar = 10⁵ Pa = 100 kPa (standard-state pressure); 1 atm = 1.01325 × 10⁵ Pa = 760 torr ≈ 760 mmHg.",
      "Barometer measures P_atm via vacuum above Hg column (~76 cm at 1 atm). Closed-tube manometer measures P_gas < P_atm (P_gas = P_h); open-tube manometer measures P_gas ≥ P_atm (P_gas = P_atm + P_h when Hg is higher on open side).",
      "Energy: 1 J = 1 N m = 1 kg m² s⁻²; 1 cal = 4.184 J (exact).",
      "Atomic mass unit (amu): 1/12 mass of one ¹²C atom; natural atomic mass is the weighted average of isotopes. 1 mol contains N_A = 6.022 × 10²³ entities.",
    ],
    equations: [
      {
        id: "eq-1.4-units",
        title: "Core Pressure & Energy Conversions",
        latex:
          "1\\text{ bar} = 10^5\\text{ Pa} \\qquad 1\\text{ atm} = 1.01325\\times 10^5\\text{ Pa} = 760\\text{ torr} \\qquad 1\\text{ cal} = 4.184\\text{ J}",
        whenToUse: "Converting lab pressures/energies to SI before plugging into R = 8.314 J K⁻¹ mol⁻¹.",
        variables: [
          { symbol: "Pa", meaning: "Pascal = N m⁻² = kg m⁻¹ s⁻²", unit: "SI pressure" },
          { symbol: "bar", meaning: "Standard state pressure in thermodynamics", unit: "10⁵ Pa" },
          { symbol: "J", meaning: "Joule = N m = kg m² s⁻²", unit: "SI energy" },
        ],
        pitfall: "1 bar ≠ 1 atm! 1 atm = 1.01325 bar, and 1 L atm = 101.3 J whereas 1 L bar = 100 J.",
      },
    ],
    tables: [
      {
        title: "SI Prefixes (Table 1.2)",
        headers: ["Prefix", "Symbol", "Factor", "Prefix", "Symbol", "Factor"],
        rows: [
          ["Tera-", "T", "10¹²", "Deci-", "d", "10⁻¹"],
          ["Giga-", "G", "10⁹", "Centi-", "c", "10⁻²"],
          ["Mega-", "M", "10⁶", "Milli-", "m", "10⁻³"],
          ["Kilo-", "k", "10³", "Micro-", "μ", "10⁻⁶"],
          ["Nano-", "n", "10⁻⁹", "Pico-", "p", "10⁻¹²"],
        ],
      },
    ],
    checkpoints: [
      {
        id: "cp-1.4-1",
        question: "Which pressure unit defines modern thermodynamic standard states (Δ_f H°, Δ_f G°, S°), and how many Pa is it?",
        answer: "1 bar = 1 × 10⁵ Pa = 100 kPa (whereas normal boiling/freezing points are defined at 1 atm = 1.01325 × 10⁵ Pa).",
        whyItMatters: "Appears in Chapters 1, 3, 5, and 9 standard state definitions.",
      },
    ],
  },
  {
    id: "1.5",
    chapter: 1,
    moduleId: "gases-ktg",
    title: "The Ideal Gas Law",
    coreIdea:
      "An ideal gas assumes point-mass molecules with zero intrinsic volume and zero intermolecular attractions/repulsions, obeying PV = nRT at high T (≥ 25 °C) and low P (≤ 10 atm).",
    keyBullets: [
      "Combines Boyle's law (PV = const at fixed n, T), Charles's law (V/T = const and P/T = const), and Avogadro's law (V/n = const).",
      "Kelvin scale: T/K = t/°C + 273.15, defined fundamentally by $T = \\lim_{P\\to 0} (P\\bar{V} / R)$. Never use °C in gas laws or thermodynamics!",
      "At STP (1 atm, 273.15 K), 1 mol ideal gas occupies V̄ = 22.414 L.",
      "Choose R to match units: 0.08206 L atm K⁻¹ mol⁻¹ = 8.314 J K⁻¹ mol⁻¹ = 0.08315 L bar K⁻¹ mol⁻¹; 1 L atm = 101.3 J.",
    ],
    equations: [
      {
        id: "eq-1.1",
        title: "Ideal Gas Equation of State & Kelvin Scale",
        eqNumber: "Eq. 1.1–1.3",
        latex: "PV = nRT \\qquad T/\\text{K} = t/^{\\circ}\\text{C} + 273.15 \\qquad T = \\lim_{P\\to 0}\\frac{P\\bar{V}}{R}",
        whenToUse: "Relating P, V, n, T for gases at low pressure and moderate/high temperature.",
        variables: [
          { symbol: "P", meaning: "Gas pressure", unit: "atm, bar, or Pa" },
          { symbol: "V", meaning: "Total volume (V̄ = V/n molar volume)", unit: "L or m³" },
          { symbol: "n", meaning: "Moles of gas", unit: "mol" },
          { symbol: "R", meaning: "Gas constant", unit: "0.08206 L atm K⁻¹ mol⁻¹ or 8.314 J K⁻¹ mol⁻¹" },
          { symbol: "T", meaning: "Absolute temperature", unit: "K" },
        ],
        pitfall: "Plugging Celsius into PV=nRT or forgetting 1 L = 10⁻³ m³ when using R = 8.314 J K⁻¹ mol⁻¹ with Pa.",
      },
    ],
    workedExamples: [
      {
        id: "ex-1.1",
        label: "Example 1.1",
        title: "Oxygen molecules in one lung alveolus",
        given: "Spherical alveolus radius r = 0.0050 cm, 14 mol% O₂, P = 1.0 atm, T = 37 °C (310 K).",
        steps: [
          "Volume: V = (4/3)π(0.0050 cm)³ = 5.2 × 10⁻⁷ cm³ = 5.2 × 10⁻¹⁰ L.",
          "Total moles of air: n = PV/(RT) = (1.0)(5.2 × 10⁻¹⁰) / [(0.08206)(310)] = 2.0 × 10⁻¹¹ mol.",
          "O₂ molecules = (2.0 × 10⁻¹¹ mol) × 0.14 × (6.022 × 10²³ mol⁻¹) = 1.7 × 10¹² molecules.",
        ],
        answer: "1.7 × 10¹² O₂ molecules",
      },
    ],
    checkpoints: [
      {
        id: "cp-1.5-1",
        question: "What two physical assumptions define an ideal gas, and under what P/T conditions do real gases approach ideal behavior?",
        answer:
          "Zero molecular volume and zero intermolecular attractions/repulsions; approached at low pressure (≤ 10 atm, molecules far apart) and high temperature (≥ 25 °C).",
        whyItMatters: "Directly contrasts with van der Waals corrections a and b in Section 1.7.",
      },
    ],
  },
  {
    id: "1.6",
    chapter: 1,
    moduleId: "gases-ktg",
    title: "Dalton's Law of Partial Pressures",
    coreIdea:
      "In a mixture of ideal gases, total pressure equals the sum of partial pressures, and each partial pressure equals its mole fraction times total pressure: P_i = x_i P_T.",
    keyBullets: [
      "Dalton's law: P_T = P₁ + P₂ + ... = Σ P_i, where P_i = n_i RT / V.",
      "Mole fraction: x_i = n_i / n_total (dimensionless), and Σ x_i = 1.",
      "Manometers measure only P_T; mass spectrometry measures relative peak intensities proportional to x_i.",
      "Biological/diving applications: optimal P_O₂ ≈ 0.2 atm; at 4 atm depth, O₂ is lowered to 5%. N₂ > 1 atm causes nitrogen narcosis, so He (low blood solubility, non-narcotic) replaces N₂.",
    ],
    equations: [
      {
        id: "eq-1.4-1.6",
        title: "Dalton's Law & Mole Fraction",
        eqNumber: "Eq. 1.4–1.6",
        latex: "P_T = \\sum_i P_i \\qquad \\sum_i x_i = 1 \\qquad P_i = x_i P_T",
        whenToUse: "Gas mixtures when given moles/mole fractions and total pressure.",
        variables: [
          { symbol: "P_T", meaning: "Total pressure of mixture", unit: "atm, bar, or Pa" },
          { symbol: "P_i", meaning: "Partial pressure of component i", unit: "same as P_T" },
          { symbol: "x_i", meaning: "Mole fraction n_i / n_total", unit: "dimensionless" },
        ],
      },
    ],
    checkpoints: [
      {
        id: "cp-1.6-1",
        question: "At a total diving pressure of 4.0 atm, what mole fraction of O₂ keeps P_O₂ at the physiological optimum of 0.20 atm?",
        answer: "x_O₂ = P_O₂ / P_T = 0.20 / 4.0 = 0.050 (5%).",
        whyItMatters: "Tests P_i = x_i P_T directly.",
      },
    ],
  },
  {
    id: "1.7",
    chapter: 1,
    moduleId: "gases-ktg",
    title: "Real Gases: Z, van der Waals, Redlich–Kwong & Virial",
    coreIdea:
      "Real gases deviate from ideality because molecules have finite volume (raising P via V − nb) and attract each other (lowering P via an²/V²); Z = P V̄/(RT) quantifies the sign of net deviation.",
    keyBullets: [
      "Compressibility factor Z = P V̄ / (RT). Ideal gas: Z = 1 at all P. As P → 0, Z → 1 for all real gases.",
      "Z < 1 (moderate P): long-range attractive forces dominate → gas is MORE compressible than ideal.",
      "Z > 1 (high P): short-range repulsive forces / finite molecular volume dominate → gas is HARDER to compress than ideal.",
      "van der Waals equation: (P + an²/V²)(V − nb) = nRT. 'a' measures intermolecular attraction strength (correlates roughly with boiling point); 'b' measures effective excluded volume (~molecular size).",
      "Redlich–Kwong equation: P = RT/(V̄ − B) − A / [√T V̄(V̄ + B)]. More accurate than vdW across wider T and P.",
      "Virial equations: Z = 1 + B/V̄ + C/V̄² + ... or Z = 1 + B'P + C'P² + ... (B, B' describe pairwise interactions; empirical curve fit with no direct molecular picture).",
    ],
    equations: [
      {
        id: "eq-1.7-1.12",
        title: "Real Gas Equations of State",
        eqNumber: "Eq. 1.7–1.12",
        latex:
          "Z = \\frac{P\\bar{V}}{RT} \\qquad \\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT \\qquad P = \\frac{RT}{\\bar{V}-B} - \\frac{A}{\\sqrt{T}\\,\\bar{V}(\\bar{V}+B)}",
        whenToUse: "High pressures (>10 atm) or near condensation; choose ideal vs vdW vs RK vs virial Z = 1 + B/V̄ + ...",
        variables: [
          { symbol: "Z", meaning: "Compressibility factor (1 for ideal)", unit: "dimensionless" },
          { symbol: "a", meaning: "vdW attraction constant", unit: "atm L² mol⁻²" },
          { symbol: "b", meaning: "vdW excluded volume constant", unit: "L mol⁻¹" },
          { symbol: "A, B", meaning: "Redlich–Kwong constants", unit: "L² atm mol⁻² K⁰·⁵, L mol⁻¹" },
          { symbol: "B (virial)", meaning: "Second virial coefficient (pair interactions)", unit: "L mol⁻¹" },
        ],
        pitfall: "In vdW, you ADD an²/V² to measured P and SUBTRACT nb from V—never reverse those signs!",
      },
    ],
    tables: [
      {
        title: "Selected van der Waals Constants (Table 1.3)",
        headers: ["Gas", "a (atm L² mol⁻²)", "b (L mol⁻¹)", "Tb (K)"],
        rows: [
          ["He", "0.0341", "0.0237", "4.2"],
          ["H₂", "0.240", "0.0264", "20.3"],
          ["N₂", "1.35", "0.0386", "77.4"],
          ["CH₄", "2.26", "0.0430", "109.2"],
          ["CO₂", "3.60", "0.0427", "195.2"],
          ["C₂H₆", "5.47", "0.0651", "184.5"],
          ["NH₃", "4.25", "0.0379", "239.8"],
          ["H₂O", "5.54", "0.0305", "373.15"],
        ],
      },
    ],
    workedExamples: [
      {
        id: "ex-1.2",
        label: "Example 1.2",
        title: "Pressure of ethane at 350 K and V̄ = 0.1379 L mol⁻¹",
        given: "C₂H₆: a = 5.47, b = 0.0651; RK A = 96.89, B = 0.04515; experimental P = 98.69 atm.",
        steps: [
          "Ideal gas: P = RT/V̄ = (0.08206)(350)/0.1379 = 208.3 atm.",
          "van der Waals: P = RT/(V̄−b) − a/V̄² = 28.72/(0.1379−0.0651) − 5.47/(0.1379)² = 106.9 atm.",
          "Redlich–Kwong: P = 28.72/(0.1379−0.04515) − 96.89/[√350(0.1379)(0.18305)] = 104.5 atm (closest to 98.69 atm).",
        ],
        answer: "Ideal: 208.3 atm; vdW: 106.9 atm; RK: 104.5 atm (best)",
      },
      {
        id: "ex-1.3",
        label: "Example 1.3",
        title: "Virial molar volume of CH₄ at 300 K, 100 atm",
        given: "B = −0.042 L mol⁻¹.",
        steps: [
          "Truncate Z ≈ 1 + B/V̄ ≈ 1 + BP/(RT) = 1 + (−0.042)(100)/[(0.08206)(300)] = 0.83.",
          "V̄ = ZRT/P = (0.83)(0.08206)(300)/100 = 0.20 L mol⁻¹ (ideal would be 0.25 L mol⁻¹).",
        ],
        answer: "Z = 0.83, V̄ = 0.20 L mol⁻¹ (attractions make CH₄ more compressible)",
      },
    ],
    checkpoints: [
      {
        id: "cp-1.7-1",
        question: "If Z < 1 for a real gas at 100 atm, are attractive or repulsive forces dominating?",
        answer: "Attractive forces dominate (Z < 1 means V̄ < V̄_ideal, easier to compress).",
        whyItMatters: "Core interpretation of Figure 1.6 and Example 1.3.",
      },
    ],
    simulatorId: "gas-vdw",
  },
  {
    id: "1.8",
    chapter: 1,
    moduleId: "gases-ktg",
    title: "Condensation of Gases & the Critical State",
    coreIdea:
      "Below T_c, compression liquefies a gas along a flat vapor-pressure plateau; above T_c, no pressure can liquefy it, and at the critical point the three van der Waals cubic roots merge so a and b link directly to T_c, P_c, V̄_c.",
    keyBullets: [
      "Andrews CO₂ isotherms (1869): below T_c, gas compresses → hits vapor-liquid coexistence plateau (vapor pressure) → completely liquefies (steep vertical rise since liquids are incompressible).",
      "Critical point (T_c, P_c, V̄_c): plateau shrinks to a single inflection point where liquid and vapor densities become identical.",
      "Above T_c: kinetic energy overcomes intermolecular attractions so NO condensation occurs at any pressure → supercritical fluid (SCF, e.g., SCF CO₂ for decaffeination/chromatography).",
      "Critical opalescence: foggy light scattering just below T_c from large density fluctuations.",
      "Cubic vdW equation at T_c gives (V̄ − V̄_c)³ = 0, yielding V̄_c = 3b, a = 3P_c V̄_c² = 27R²T_c²/(64P_c), b = RT_c/(8P_c), and R = 8a/(27T_c b).",
      "In practice, P_c and T_c are used to compute a and b because V̄_c is least accurate experimentally.",
    ],
    equations: [
      {
        id: "eq-1.18-1.24",
        title: "Critical Constants & van der Waals Parameters",
        eqNumber: "Eq. 1.18–1.24",
        latex:
          "\\bar{V}_c = 3b \\qquad b = \\frac{RT_c}{8P_c} \\qquad a = 3P_c\\bar{V}_c^2 = \\frac{27R^2T_c^2}{64P_c} \\qquad R = \\frac{8a}{27T_c b}",
        whenToUse: "Calculating vdW a and b from T_c and P_c (or vice versa).",
        variables: [
          { symbol: "T_c", meaning: "Critical temperature (max T for liquefaction)", unit: "K" },
          { symbol: "P_c", meaning: "Critical pressure", unit: "atm" },
          { symbol: "V̄_c", meaning: "Molar critical volume", unit: "L mol⁻¹" },
        ],
        pitfall: "Using V̄_c with a = 3P_c V̄_c² gives different (less accurate) values than using P_c and T_c via 27R²T_c²/(64P_c).",
      },
    ],
    tables: [
      {
        title: "Selected Critical Constants (Table 1.4)",
        headers: ["Substance", "Pc (atm)", "V̄c (L mol⁻¹)", "Tc (K)"],
        rows: [
          ["He", "2.25", "0.0578", "5.2"],
          ["N₂", "33.6", "0.0901", "126.1"],
          ["CO₂", "73.0", "0.0957", "304.2"],
          ["H₂O", "217.7", "0.0560", "647.6"],
          ["SF₆", "37.6", "0.2052", "318.7"],
        ],
      },
    ],
    checkpoints: [
      {
        id: "cp-1.8-1",
        question: "Why can CO₂ (T_c = 304.2 K) NOT be liquefied by pressure alone at 310 K?",
        answer: "310 K > T_c; above T_c molecular kinetic energy exceeds attractive potential wells, forming a single supercritical fluid phase.",
        whyItMatters: "Explains the horizontal condensation boundary and SCF applications.",
      },
    ],
  },
  {
    id: "2.1",
    chapter: 2,
    moduleId: "gases-ktg",
    title: "The Kinetic Theory Model",
    coreIdea:
      "The kinetic theory of gases derives macroscopic pressure and temperature from five microscopic postulates about point-like, non-interacting molecules in elastic random motion.",
    keyBullets: [
      "Postulate 1: Gas consists of a huge number of molecules separated by distances large compared to their size.",
      "Postulate 2: Molecules have mass, but their intrinsic volume is negligibly small.",
      "Postulate 3: Molecules are in constant random motion.",
      "Postulate 4: Collisions (molecule–molecule and molecule–wall) are perfectly elastic (kinetic energy is conserved).",
      "Postulate 5: No attractive or repulsive intermolecular forces act between molecules.",
    ],
    equations: [],
    checkpoints: [
      {
        id: "cp-2.1-1",
        question: "Which two kinetic theory postulates fail first at high pressure and low temperature?",
        answer: "Postulate 2 (negligible molecular volume → vdW b) and Postulate 5 (no intermolecular forces → vdW a).",
        whyItMatters: "Bridges Chapter 1 real gases directly to Chapter 2 kinetic theory.",
      },
    ],
  },
  {
    id: "2.2",
    chapter: 2,
    moduleId: "gases-ktg",
    title: "Pressure of a Gas (Kinetic Derivation)",
    coreIdea:
      "Gas pressure arises from momentum transfer (2mv_x) during elastic wall collisions at frequency v_x/(2l), yielding PV = (1/3)Nm v̄² = (2/3)N Ē_trans.",
    keyBullets: [
      "Velocity components satisfy v² = v_x² + v_y² + v_z²; isotropy gives v̄_x² = v̄_y² = v̄_z² = (1/3)v̄².",
      "Each elastic rebound flips momentum from +mv_x to −mv_x: Δp = 2mv_x.",
      "Round-trip time between opposite walls of a cube of side l is 2l/v_x → collision rate = v_x/(2l) → force on wall = mv_x²/l.",
      "Summing over N molecules: P = Nm v̄² / (3V) = (2N / 3V) Ē_trans, where Ē_trans = ½ m v̄².",
    ],
    equations: [
      {
        id: "eq-2.2-2.4",
        title: "Kinetic Pressure & Mean-Square Velocity",
        eqNumber: "Eq. 2.1–2.4",
        latex: "P = \\frac{Nm\\overline{v^2}}{3V} = \\frac{2N}{3V}\\bar{E}_{\\text{trans}}",
        whenToUse: "Connecting macroscopic pressure P and volume V to microscopic molecular mass, count N, and translational kinetic energy.",
        variables: [
          { symbol: "N", meaning: "Total number of molecules", unit: "dimensionless" },
          { symbol: "m", meaning: "Mass of ONE molecule", unit: "kg" },
          { symbol: "v̄²", meaning: "Mean-square speed", unit: "m² s⁻²" },
          { symbol: "Ē_trans", meaning: "Average translational kinetic energy per molecule", unit: "J" },
        ],
      },
    ],
    checkpoints: [
      {
        id: "cp-2.2-1",
        question: "Why does pressure depend on v̄² (the square of speed) rather than v̄?",
        answer: "Faster molecules both collide more frequently (∝ v_x) AND transfer more momentum per collision (∝ 2mv_x), giving v_x × v_x = v_x².",
        whyItMatters: "Explains the physical origin of P ∝ Ē_trans.",
      },
    ],
  },
  {
    id: "2.3",
    chapter: 2,
    moduleId: "gases-ktg",
    title: "Kinetic Energy, Temperature & Root-Mean-Square Speed",
    coreIdea:
      "Comparing kinetic pressure to PV = nRT proves that absolute temperature directly measures average translational kinetic energy (Ē_trans = 3/2 k_B T), independent of molar mass.",
    keyBullets: [
      "Per molecule: Ē_trans = (3/2) k_B T, with k_B = R / N_A = 1.381 × 10⁻²³ J K⁻¹.",
      "Per mole: E_trans,molar = (3/2) RT (which is why a monatomic ideal gas has C̄_V = 3/2 R in Chapter 3!).",
      "At the SAME temperature T, any two ideal gases (e.g., He and UF₆) have the EXACT SAME average translational kinetic energy!",
      "Root-mean-square speed: v_rms = √(v̄²) = √(3RT / M) = √(3k_B T / m). Lighter molecules move faster at the same T.",
    ],
    equations: [
      {
        id: "eq-2.6-2.7",
        title: "Translational Kinetic Energy & v_rms",
        eqNumber: "Eq. 2.5–2.7",
        latex:
          "\\bar{E}_{\\text{trans}} = \\frac{3}{2}\\frac{R}{N_A}T = \\frac{3}{2}k_B T \\qquad v_{\\text{rms}} = \\sqrt{\\frac{3RT}{\\mathcal{M}}} = \\sqrt{\\frac{3k_B T}{m}}",
        whenToUse: "Finding kinetic energy from T, or rms speed from T and molar mass M.",
        variables: [
          { symbol: "k_B", meaning: "Boltzmann constant", unit: "1.381 × 10⁻²³ J K⁻¹" },
          { symbol: "R", meaning: "Gas constant", unit: "8.314 J K⁻¹ mol⁻¹" },
          { symbol: "M", meaning: "Molar mass in KILOGRAMS per mole", unit: "kg mol⁻¹" },
          { symbol: "v_rms", meaning: "Root-mean-square speed", unit: "m s⁻¹" },
        ],
        pitfall: "MOLAR MASS TRAP: Convert g mol⁻¹ to kg mol⁻¹ (divide by 1000) when using R = 8.314 J K⁻¹ mol⁻¹ in v_rms = √(3RT/M)!",
      },
    ],
    checkpoints: [
      {
        id: "cp-2.3-1",
        question: "At 298 K, compare the average translational kinetic energy and v_rms of H₂ vs O₂.",
        answer:
          "Both have the SAME Ē_trans = 3/2 k_B T. H₂ is 16× lighter in molar mass (2 vs 32 g/mol), so its v_rms is √16 = 4× faster.",
        whyItMatters: "Classic PChem exam comparison between kinetic energy and molecular speed.",
      },
    ],
  },
  {
    id: "2.6",
    chapter: 2,
    moduleId: "gases-ktg",
    title: "The Barometric Formula",
    coreIdea:
      "Under gravity, thermal kinetic energy competes with sedimentation so isothermal atmospheric pressure decays exponentially with altitude h: P = P₀ exp(−gMh / RT).",
    keyBullets: [
      "Force balance on a thin air slab: dP = −ρ g dh. With ideal-gas density ρ = PM/(RT), we get dP/P = −(gM/RT) dh.",
      "Integrating at constant T from sea level (h = 0, P₀) to altitude h gives P = P₀ e^(−gMh/RT) = P₀ e^(−gmh/k_B T).",
      "Scale height H_scale = k_B T / (gm) = RT / (gM): altitude over which pressure drops by 1/e (≈ 37%).",
      "Because M sits in the exponent, heavier gases thin out faster with altitude than lighter gases (like He or H₂).",
    ],
    equations: [
      {
        id: "eq-2.23-2.24",
        title: "Barometric Formula",
        eqNumber: "Eq. 2.20–2.24",
        latex: "P = P_0\\,e^{-g\\mathcal{M}h/RT} = P_0\\,e^{-gmh/k_B T}",
        whenToUse: "Estimating gas pressure or partial pressure at altitude h assuming isothermal conditions.",
        variables: [
          { symbol: "P₀, P", meaning: "Pressure at sea level and at height h", unit: "atm, bar, or Pa" },
          { symbol: "g", meaning: "Gravitational acceleration", unit: "9.81 m s⁻²" },
          { symbol: "M", meaning: "Molar mass in kg mol⁻¹ (e.g., O₂ = 0.03200)", unit: "kg mol⁻¹" },
          { symbol: "h", meaning: "Altitude in METERS (convert km × 1000)", unit: "m" },
          { symbol: "R", meaning: "Gas constant", unit: "8.314 J K⁻¹ mol⁻¹" },
        ],
        pitfall: "Convert M to kg mol⁻¹ AND altitude h to meters so the exponent gMh/(RT) is strictly dimensionless!",
      },
    ],
    workedExamples: [
      {
        id: "ex-2.3",
        label: "Example 2.3",
        title: "O₂ partial pressure in the stratosphere (30 km)",
        given: "P₀(O₂) = 0.20 atm at sea level, h = 30 km = 3.0 × 10⁴ m, T = 298 K, M(O₂) = 0.03200 kg mol⁻¹.",
        steps: [
          "Exponent = −(9.81)(0.03200)(30 × 10³) / [(8.314)(298)] = −3.80.",
          "P = 0.20 atm × e^(−3.80) = 4.5 × 10⁻³ atm.",
        ],
        answer: "4.5 × 10⁻³ atm",
      },
    ],
    checkpoints: [
      {
        id: "cp-2.6-1",
        question: "Why don't heavy atmospheric gases collapse into a thin layer on the ground, and why does O₂ drop faster with height than He?",
        answer:
          "Translational thermal motion competes with gravity; heavier molecules have larger M in e^(−gMh/RT), so their pressure decays more steeply with h.",
        whyItMatters: "Connects Boltzmann-like exponential decay to Section 2.3 thermal energy.",
      },
    ],
    simulatorId: "barometric",
  },
];
