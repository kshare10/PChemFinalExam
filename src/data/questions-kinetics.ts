import { QuestionItem } from "@/types/curriculum";

export const QUESTIONS_KINETICS: QuestionItem[] = [
  {
    id: "k-conc-stoich",
    moduleId: "kinetics",
    sectionId: "15.1",
    source: "Exam Trap",
    kind: "trap",
    difficulty: 1,
    title: "Normalized Rate vs Species Rate",
    prompt:
      "In $2\\text{N}_2\\text{O}_5 \\to 4\\text{NO}_2 + \\text{O}_2$, how does the magnitude of $d[\\text{NO}_2]/dt$ compare to $-d[\\text{N}_2\\text{O}_5]/dt$, and why do we divide by stoichiometric coefficients?",
    options: [
      "Every species changes concentration at the exact same rate regardless of coefficients",
      "$\\text{NO}_2$ forms at half the speed of $\\text{N}_2\\text{O}_5$ consumption",
      "Stoichiometric coefficients directly give the reaction orders $x$ and $y$",
      "$\\text{NO}_2$ forms $2\\times$ as fast as $\\text{N}_2\\text{O}_5$ disappears; dividing by coefficients gives a single unique reaction rate",
    ],
    correctIndex: 3,
    trapWarning: "Do not confuse stoichiometric rate normalization (1/a) with reaction orders!",
    fullSolution: [
      "$\\text{rate} = -\\frac{1}{2}d[\\text{N}_2\\text{O}_5]/dt = +\\frac{1}{4}d[\\text{NO}_2]/dt = +d[\\text{O}_2]/dt$. Thus $\\text{NO}_2$ forms $2\\times$ faster than $\\text{N}_2\\text{O}_5$ drops and $4\\times$ faster than $\\text{O}_2$ forms.",
    ],
  },
  {
    id: "k-trap-2",
    moduleId: "kinetics",
    sectionId: "15.2",
    source: "Textbook HW",
    kind: "trap",
    difficulty: 1,
    title: "HW 15.64: What Changes Rate Constant k?",
    prompt:
      "Which of the following changes will alter the rate constant $k$ of a gas-phase reaction?",
    options: [
      "Doubling the container volume",
      "Injecting more reactant gas at constant temperature",
      "Changing temperature, adding a catalyst, or switching to a liquid solvent",
      "All three perturbations (temperature, volume, concentration) change $k$",
    ],
    correctIndex: 2,
    trapWarning: "Changing concentration or volume changes the RATE, NEVER the rate constant k!",
    fullSolution: [
      "From HW 15.64: concentration/pressure/volume changes alter rate, NOT $k$. Only $T$ (Arrhenius), a catalyst (new path/lower $E_a$), or solvent (new mechanism) change $k$.",
    ],
  },
  {
    id: "k-conc-zero",
    moduleId: "kinetics",
    sectionId: "15.2",
    source: "Textbook HW",
    kind: "conceptual",
    difficulty: 2,
    title: "HW 15.16: Zero-Order Decomposition on Tungsten",
    prompt:
      "Why is the decomposition of $\\text{PH}_3$ or $\\text{NH}_3$ on a hot tungsten catalyst zero order at high pressure ($\\ge 1\\text{ atm}$) yet first order at very low pressure?",
    options: [
      "Zero order means $\\text{PH}_3$ is not consumed during the reaction",
      "At high pressure $\\text{PH}_3$ stops colliding with the metal",
      "At low pressure the activation energy $E_a$ drops to zero",
      "At high $P$ every catalytic site is saturated ($\\theta = 1$), so adding more gas cannot speed up surface turnover; at low $P$ sites are empty so rate $\\propto P$",
    ],
    correctIndex: 3,
    fullSolution: [
      "Think of a toll-booth queue: once all catalytic surface sites are full, the rate plateaus at a constant $k$ (zero order). Increasing catalyst surface area speeds it up.",
    ],
  },
  {
    id: "k-conc-halflife",
    moduleId: "kinetics",
    sectionId: "15.2",
    source: "Class Handout",
    kind: "conceptual",
    difficulty: 2,
    title: "Handout 5b: Diagnosing Order from Half-Lives & Plots",
    prompt:
      "A reaction starting at $1.00\\text{ M}$ reaches $0.50\\text{ M}$ at $20\\text{ s}$, $0.25\\text{ M}$ at $60\\text{ s}$, and $0.125\\text{ M}$ at $140\\text{ s}$. What is its reaction order and which plot gives a straight line?",
    options: [
      "Second order; $1/[A]$ vs $t$ is linear with slope $-k$",
      "Second order ($t_{1/2}$ doubles: $20, 40, 80\\text{ s}$); $1/[A]$ vs $t$ is linear with slope $+k$",
      "Zero order; $[A]$ vs $t$ is linear with slope $-k$",
      "First order; $\\ln[A]$ vs $t$ is linear with slope $-k$",
    ],
    correctIndex: 1,
    fullSolution: [
      "Successive half-lives double ($20\\to 40\\to 80\\text{ s}$) because $t_{1/2} = 1/(k[A]_0)$ increases as $[A]_0$ halves. Plot $1/[A]$ vs $t$ for slope $+k$.",
    ],
  },
  {
    id: "k-conc-pseudo",
    moduleId: "kinetics",
    sectionId: "15.2",
    source: "Practice Exercise",
    kind: "conceptual",
    difficulty: 2,
    title: "Pseudo-First-Order Kinetics",
    prompt:
      "For hydrolysis $\\text{CH}_3\\text{COCl} + \\text{H}_2\\text{O}$ in aqueous solution ($[\\text{H}_2\\text{O}] = 55.5\\text{ M}$), the true rate law is $\\text{rate} = k'[\\text{CH}_3\\text{COCl}][\\text{H}_2\\text{O}]$. Why does it behave as first order, and how do you recover $k'$?",
    options: [
      "Water is a catalyst so its order is always zero",
      "$[\\text{H}_2\\text{O}]$ barely changes so it folds into $k_{\\text{obs}} = k'[\\text{H}_2\\text{O}]$; measure $k_{\\text{obs}}$ at several $[\\text{H}_2\\text{O}]$ and plot $k_{\\text{obs}}$ vs $[\\text{H}_2\\text{O}]$ (slope $= k'$)",
      "Water only joins after the rate-determining step",
      "Because $[\\text{H}_2\\text{O}] = 55.5\\text{ M}$, $k_{\\text{obs}} = k' / [\\text{H}_2\\text{O}]$",
    ],
    correctIndex: 1,
    fullSolution: [
      "Isolation / pseudo-first-order method: excess reactant concentration stays essentially constant, folding into $k_{\\text{obs}} = k'[B]_0$. Varying $[B]_0$ yields $k'$ from the slope.",
    ],
  },
  {
    id: "k-conc-1",
    moduleId: "kinetics",
    sectionId: "15.4",
    source: "Class Handout",
    kind: "conceptual",
    difficulty: 2,
    title: "Handout 5c: Slow-Release Drug Pharmacokinetics",
    prompt:
      "In $A \\xrightarrow{k_1\\,(0\\text{th})} B \\xrightarrow{k_2\\,(1\\text{st})} C$ ($[B]_0 = 0$), blood concentration follows $[B](t) = \\frac{k_1}{k_2}(1 - e^{-k_2 t})$. What happens at long times ($t \\to \\infty$) and right after dosing stops ($k_1 \\to 0$)?",
    options: [
      "$[B]$ plateaus at steady state $k_1/k_2$ (in = out), then decays exponentially as $e^{-k_2 t}$ once dosing stops",
      "The plateau height is $k_2/k_1$, independent of dose rate $k_1$",
      "$[B]$ peaks and immediately drops to $0$ before treatment stops",
      "$[B]$ grows linearly forever without bound, then drops linearly",
    ],
    correctIndex: 0,
    fullSolution: [
      "As $t \\to \\infty$, $e^{-k_2 t} \\to 0$ so $[B] \\to k_1/k_2$ (steady state where $d[B]/dt = k_1 - k_2[B] = 0$). Stopping dosing sets $k_1 = 0$, leaving pure first-order decay.",
    ],
  },
  {
    id: "k-conc-microrev",
    moduleId: "kinetics",
    sectionId: "15.4",
    source: "Class Handout",
    kind: "conceptual",
    difficulty: 2,
    title: "Handout 5d & Microscopic Reversibility",
    prompt:
      "What does the principle of microscopic reversibility require for a mechanism at equilibrium (such as $A \\rightleftharpoons B$ or a closed reaction triangle)?",
    options: [
      "A cyclic loop $A \\to B \\to C \\to A$ can sustain equilibrium with one-way arrows",
      "Every elementary step must proceed forward and backward at equal rates along the exact same pathway and transition state ($K = k_1/k_{-1}$)",
      "The reverse reaction takes a lower-energy alternate transition state",
      "At equilibrium, both $k_1$ and $k_{-1}$ drop to zero",
    ],
    correctIndex: 1,
    fullSolution: [
      "Microscopic reversibility forbids one-way cyclic equilibrium loops; forward and reverse paths traverse the identical saddle point ($k_1 k_2 k_3 = k_{-1} k_{-2} k_{-3}$).",
    ],
  },
  {
    id: "k-conc-2",
    moduleId: "kinetics",
    sectionId: "15.4",
    source: "Textbook HW",
    kind: "conceptual",
    difficulty: 3,
    title: "HW 15.22: Checking Proposed Mechanisms",
    prompt:
      "For $2\\text{H}_2 + 2\\text{NO} \\to 2\\text{H}_2\\text{O} + \\text{N}_2$, experiment gives $\\text{rate} = k[\\text{NO}]^2[\\text{H}_2]$. Which mechanism is consistent with this rate law?",
    options: [
      "Fast: $2\\text{NO} \\rightleftharpoons \\text{N}_2\\text{O}_2$ ($K$); Slow: $\\text{N}_2\\text{O}_2 + \\text{H}_2 \\to \\text{N}_2\\text{O} + \\text{H}_2\\text{O}$; Fast: $\\text{N}_2\\text{O} + \\text{H}_2 \\to \\text{N}_2 + \\text{H}_2\\text{O}$",
      "Fast: $\\text{H}_2 \\rightleftharpoons 2\\text{H}$; Slow: $\\text{H} + \\text{NO} \\to \\text{HNO}$",
      "Slow: $\\text{NO} + \\text{H}_2 \\to \\text{N} + \\text{H}_2\\text{O}$; Fast: $\\text{N} + \\text{NO} + \\text{H}_2 \\to \\text{N}_2 + \\text{H}_2\\text{O}$",
      "Single elementary step: $2\\text{H}_2 + 2\\text{NO} \\to 2\\text{H}_2\\text{O} + \\text{N}_2$",
    ],
    correctIndex: 0,
    fullSolution: [
      "Pre-equilibrium gives $[\\text{N}_2\\text{O}_2] = K[\\text{NO}]^2$, so slow-step rate $= k_2[\\text{N}_2\\text{O}_2][\\text{H}_2] = k_2 K[\\text{NO}]^2[\\text{H}_2]$. Steps sum to overall equation, each step has $\\le 2$ molecules, and no intermediate remains in the rate law.",
    ],
  },
  {
    id: "k-conc-chain",
    moduleId: "kinetics",
    sectionId: "15.4",
    source: "Practice Exercise",
    kind: "conceptual",
    difficulty: 2,
    title: "Chain Reactions: Why [Br₂]^(1/2) & HBr Inhibition",
    prompt:
      "In the thermal $\\text{H}_2 + \\text{Br}_2 \\to 2\\text{HBr}$ chain reaction, $\\frac{d[\\text{HBr}]}{dt} = \\frac{\\alpha[\\text{H}_2][\\text{Br}_2]^{1/2}}{1 + \\beta[\\text{HBr}]/[\\text{Br}_2]}$. Why is $[\\text{Br}_2]$ raised to the $1/2$ power, and why does $[\\text{HBr}]$ appear in the denominator?",
    options: [
      "Chain reactions always have $1/2$ order in every reactant",
      "Br atoms form and terminate in pairs ($[\\text{Br}]^2 \\propto [\\text{Br}_2] \\Rightarrow [\\text{Br}] \\propto [\\text{Br}_2]^{1/2}$), and product $\\text{HBr}$ inhibits by intercepting $\\text{H}$ atoms ($\\text{H} + \\text{HBr} \\to \\text{H}_2 + \\text{Br}$)",
      "$\\text{Br}_2$ is a catalyst in a pre-equilibrium step; $\\text{HBr}$ increases the rate",
      "Initiation consumes two $\\text{H}_2$ molecules simultaneously",
    ],
    correctIndex: 1,
    fullSolution: [
      "Steady state on $\\text{Br}$ equates initiation ($\\text{Br}_2 \\to 2\\text{Br}$) and termination ($2\\text{Br} \\to \\text{Br}_2$), giving $[\\text{Br}] \\propto \\sqrt{[\\text{Br}_2]}$. Inhibition ($\text{H} + \\text{HBr} \\to \\text{H}_2 + \\text{Br}$) slows product formation.",
    ],
  },
  {
    id: "k-conc-temp4",
    moduleId: "kinetics",
    sectionId: "15.5",
    source: "Practice Exercise",
    kind: "conceptual",
    difficulty: 2,
    title: "Unusual Temperature Dependence (2NO + O₂ & Enzymes)",
    prompt:
      "Unlike normal Arrhenius reactions, $2\\text{NO} + \\text{O}_2 \\to 2\\text{NO}_2$ gets SLOWER when heated, while enzyme-catalyzed reactions rise then plunge. Why?",
    options: [
      "Both reactions have $E_a = 0$",
      "$2\\text{NO} \\rightleftharpoons (\\text{NO})_2$ is an exothermic pre-equilibrium whose $K$ drops faster with $T$ than the slow step rises; enzymes denature (unfold) above their optimum $T$",
      "Heating lowers the collision energy of $\\text{NO}$ molecules",
      "$2\\text{NO} + \\text{O}_2$ has a negative activation energy barrier on its potential-energy surface; enzymes freeze at high $T$",
    ],
    correctIndex: 1,
    fullSolution: [
      "Figure 15.8: (a) normal Arrhenius rise; (b) enzyme rises then denatures; (c) exothermic pre-equilibrium makes $k_{\\text{obs}} = k'K$ decrease with $T$; (d) chain explosion jumps abruptly.",
    ],
  },
  {
    id: "k-conc-pes",
    moduleId: "kinetics",
    sectionId: "15.6",
    source: "Exam Trap",
    kind: "trap",
    difficulty: 1,
    title: "Activated Complex (Saddle Point) vs Intermediate",
    prompt:
      "How does an activated complex ($X^\\ddagger$) differ fundamentally from a reaction intermediate on a potential-energy surface?",
    options: [
      "An intermediate sits in a local potential-energy minimum (valley) and can be isolated, whereas the activated complex sits at a saddle point (maximum along the reaction coordinate) and is always decomposing",
      "They are two names for the same species",
      "Intermediates exist only in zero-order reactions",
      "An activated complex sits at the bottom of the product valley",
    ],
    correctIndex: 0,
    fullSolution: [
      "Exam Trap (Section 15.6): intermediates reside in energy valleys (finite lifetime); activated complexes sit at the col/saddle point and dissociate within a single vibrational period ($k_B T/h$).",
    ],
  },
  {
    id: "k-conc-tst",
    moduleId: "kinetics",
    sectionId: "15.7",
    source: "Practice Exercise",
    kind: "conceptual",
    difficulty: 2,
    title: "Transition-State Theory: Sign of ΔS°‡",
    prompt:
      "In Eyring's thermodynamic formulation ($k = \\frac{k_B T}{h} e^{\\Delta S^{\\circ\\ddagger}/R} e^{-\\Delta H^{\\circ\\ddagger}/RT} M^{1-m}$), why is $\\Delta S^{\\circ\\ddagger}$ typically negative for a bimolecular association or urea hydrolysis in water?",
    options: [
      "Two separate reactants (plus organized solvation shell) combine into a single more constrained transition state, lowering entropy",
      "Because $\\Delta H^{\\circ\\ddagger} = E_a - RT$ forces $\\Delta S^{\\circ\\ddagger} < 0$",
      "The frequency factor $k_B T / h$ is negative at $298\\text{ K}$",
      "Because the activated complex has higher translational freedom than two free molecules",
    ],
    correctIndex: 0,
    fullSolution: [
      "Forming one activated complex from two molecules (or freezing solvent around newly formed dipoles/charges, as in Handout 5e urea hydrolysis $\\Delta S^\\ddagger \\approx -37\\text{ J K}^{-1}\\text{ mol}^{-1}$) decreases disorder, making $\\Delta S^{\\circ\\ddagger} < 0$.",
    ],
  },
  {
    id: "k-trap-3",
    moduleId: "kinetics",
    sectionId: "15.9",
    source: "Class Handout",
    kind: "trap",
    difficulty: 3,
    title: "Handout 5f: Kinetic Salt Effect on Protein Unfolding",
    prompt:
      "For $\\text{H}^+ + \\text{F}^n \\to \\text{U}^\\ddagger$ (where $\\log\\gamma_i = -0.509 z_i^2\\sqrt{I}$), a plot of $\\log k$ vs $\\sqrt{I}$ has slope $+4.08$. What is the protein's charge $n$, and why does salt speed up the reaction?",
    options: [
      "$n = +8$; slope $= 0.509 n$, and salt catalyzes proton transfer directly",
      "$n = +4$; slope $= 1.02 n$, and added salt shields electrostatic repulsion between $\\text{H}^+$ and positive $\\text{F}^{4+}$",
      "$n = +2$; slope $= 2.04 n$ from $(n+1)^2$",
      "$n = -4$; opposite charges attract faster in concentrated salt",
    ],
    correctIndex: 1,
    trapWarning: "Do NOT forget the factor of 2 in 1.02 n! 1² + n² − (n+1)² = −2n, so −0.509(−2n) = +1.018 n ≈ +1.02 n.",
    fullSolution: [
      "$\\log k = \\log k_0 + 1.02 n \\sqrt{I} \\Rightarrow n = 4.08 / 1.02 = +4$.",
      "Same-sign ions repel; higher $I$ builds a stronger ionic atmosphere that shields repulsion and stabilizes the more highly charged $+5$ transition state.",
    ],
  },
  {
    id: "k-conc-cage",
    moduleId: "kinetics",
    sectionId: "15.9",
    source: "Practice Exercise",
    kind: "conceptual",
    difficulty: 2,
    title: "Solvent Cage Effect & Diffusion Control",
    prompt:
      "How does the solvent 'cage' effect alter an encounter between two low-$E_a$ solute molecules in solution compared to a collision in the gas phase?",
    options: [
      "The cage prevents any rotational motion inside solution",
      "The solvent cage raises $E_a$ by $40\\text{ kJ/mol}$",
      "Solvent separates reactants immediately after one bounce, slowing all reactions",
      "Surrounding solvent traps the pair together for hundreds of collisions per encounter, minimizing steric/orientation barriers so diffusion speed limits the rate",
    ],
    correctIndex: 3,
    fullSolution: [
      "Section 15.9: gas molecules bounce apart after a single collision; solution encounters trap solutes in a solvent cage for hundreds of repeated collisions, allowing them to find the reactive orientation.",
    ],
  },
  {
    id: "k-conc-3",
    moduleId: "kinetics",
    sectionId: "15.E",
    source: "Class Handout",
    kind: "conceptual",
    difficulty: 2,
    title: "Enzyme Kinetics Handout: Michaelis–Menten Limits",
    prompt:
      "For $v_0 = \\frac{k_2[E]_0[S]}{K_M + [S]}$, what are the reaction order in $[S]$ and the physical meaning of $K_M$ when $[S] \\gg K_M$ vs $v_0 = V_{\\max}/2$?",
    options: [
      "At $[S] \\gg K_M$, rate becomes 2nd order in $[S]$; $K_M = V_{\\max}/[E]_0$",
      "At $[S] \\gg K_M$, rate plateaus at $V_{\\max} = k_2[E]_0$ (0th order, enzyme saturated); $K_M$ is the $[S]$ where $v_0 = V_{\\max}/2$",
      "$K_M$ equals $k_1 / (k_{-1} + k_2)$",
      "At $[S] \\ll K_M$, rate is 0th order in $[S]$; $[E]_0$ drops to zero over time",
    ],
    correctIndex: 1,
    fullSolution: [
      "Low $[S] \\ll K_M$: $v_0 \\approx (k_2[E]_0/K_M)[S]$ (1st order). High $[S] \\gg K_M$: $v_0 \\approx k_2[E]_0 = V_{\\max}$ (0th order). Setting $v_0 = V_{\\max}/2$ yields $[S] = K_M = (k_{-1}+k_2)/k_1$.",
    ],
  },
  // High-yield Problem-Solving Questions (with Desmos Scientific Calculator omnipresent!)
  {
    id: "k-multi-1",
    moduleId: "kinetics",
    sectionId: "15.2",
    source: "Class Handout",
    kind: "multi-step",
    difficulty: 3,
    title: "Handout 5a: Rate Law with pH Dependence",
    prompt:
      "For $2A + B \\to 2C$ in buffer: Run 1 ($[A]_0=0.1, [B]_0=0.2, [\\text{H}_3\\text{O}^+]=1, v_0=0.04$); Run 2 ($0.1, 0.2, 0.25, v_0=0.16$); Run 3 ($0.3, 0.4, 1, v_0=0.48$); Run 4 ($0.3, 0.8, 1, v_0=1.92$).",
    steps: [
      {
        prompt: "Step 1: Find the reaction order $z$ in $[\\text{H}_3\\text{O}^+]$ (compare Runs 1 & 2).",
        hint: "Rate jumps $4\\times$ ($0.04\\to 0.16$) when $[\\text{H}_3\\text{O}^+]$ drops to $1/4$ ($1\\to 0.25$).",
        numericTarget: { value: -1, tolerancePercent: 1, unit: "order" },
        explanation: "$0.04/0.16 = (1/0.25)^z \\Rightarrow 1/4 = 4^z \\Rightarrow z = -1$ (more acid slows it!).",
      },
      {
        prompt: "Step 2: Find order $y$ in $B$ (Runs 3 & 4) and order $x$ in $A$ (Runs 1 & 3). Enter $x$ (order in A).",
        hint: "Runs 3→4: $[B]$ doubles, rate $\\times 4 \\Rightarrow y=2$. Runs 1→3: $12\\times$ rate $= (3)^x (2)^2$.",
        numericTarget: { value: 1, tolerancePercent: 1, unit: "order" },
        explanation: "$12 = 3^x \\cdot 4 \\Rightarrow x = 1$. Rate law: $\\text{rate} = k[A][B]^2[\\text{H}_3\\text{O}^+]^{-1}$ (overall order $1+2-1 = 2$).",
      },
      {
        prompt: "Step 3: Compute rate constant $k$ (in $\\text{M}^{-1}\\text{ s}^{-1}$).",
        hint: "Plug Run 1 into $0.04 = k(0.1)(0.2)^2(1)^{-1}$.",
        numericTarget: { value: 10, tolerancePercent: 2, unit: "M⁻¹ s⁻¹" },
        explanation: "$k = 0.04 / 0.004 = 10\\text{ M}^{-1}\\text{ s}^{-1}$.",
      },
    ],
    fullSolution: [
      "$\\text{rate} = k[A][B]^2[\\text{H}_3\\text{O}^+]^{-1}$, overall order $= 2$, $k = 10\\text{ M}^{-1}\\text{ s}^{-1}$.",
    ],
  },
  {
    id: "k-num-1",
    moduleId: "kinetics",
    sectionId: "15.2",
    source: "Class Handout",
    kind: "numerical",
    difficulty: 2,
    title: "Handout 5b: ¹⁴C Radiocarbon Dating",
    prompt:
      "$^{14}\\text{C}$ decays by first-order kinetics with $t_{1/2} = 5770\\text{ yr}$. Fossilized wood has $55\\%$ of the $^{14}\\text{C}$ of living wood. How many years ago did the tree die?",
    numericTarget: { value: 4977, tolerancePercent: 3, unit: "years" },
    hints: [
      "$k = \\ln 2 / t_{1/2} = 0.69315 / 5770 = 1.201\\times 10^{-4}\\text{ yr}^{-1}$.",
      "$\\ln(0.55) = -kt \\Rightarrow t = -\\ln(0.55)/k$.",
    ],
    fullSolution: [
      "$k = 1.201\\times 10^{-4}\\text{ yr}^{-1}$; $t = \\ln(1/0.55) / (1.201\\times 10^{-4}) = 4977\\text{ yr}$ (slightly under 1 half-life since 55% > 50%).",
    ],
  },
  {
    id: "k-num-3",
    moduleId: "kinetics",
    sectionId: "15.5",
    source: "Textbook HW",
    kind: "numerical",
    difficulty: 2,
    title: "HW 15.32: Two-Temperature Arrhenius",
    prompt:
      "A reaction has $E_a = 104\\text{ kJ mol}^{-1}$ and $k_1 = 4.60\\times 10^{-4}\\text{ s}^{-1}$ at $623.15\\text{ K}$. At what temperature $T_2$ (in K) will $k_2 = 8.80\\times 10^{-4}\\text{ s}^{-1}$?",
    numericTarget: { value: 644, tolerancePercent: 2, unit: "K" },
    hints: [
      "Convert $E_a = 104\\,000\\text{ J mol}^{-1}$.",
      "$\\ln(8.80/4.60) = (104\\,000/8.314)(1/623.15 - 1/T_2)$.",
    ],
    fullSolution: [
      "$\\ln(8.80/4.60) = 0.6487 = 12\\,509(1.6048\\times 10^{-3} - 1/T_2) \\Rightarrow 1/T_2 = 1.553\\times 10^{-3} \\Rightarrow T_2 = 644\\text{ K}$.",
    ],
  },
  {
    id: "k-multi-2",
    moduleId: "kinetics",
    sectionId: "15.7",
    source: "Class Handout",
    kind: "multi-step",
    difficulty: 3,
    title: "Handout 5e: Arrhenius & Eyring TST on Urea Hydrolysis",
    prompt:
      "For urea hydrolysis in aqueous solution, $k = 7.13\\times 10^{-6}\\text{ min}^{-1}$ at $61.0\\,^\\circ\\text{C}$ ($334.15\\text{ K}$) and $2.77\\times 10^{-5}\\text{ min}^{-1}$ at $71.2\\,^\\circ\\text{C}$ ($344.35\\text{ K}$). An Arrhenius plot (with $k$ in $\\text{min}^{-1}$) gives intercept $\\ln A = 30.256$.",
    steps: [
      {
        prompt: "Step 1: Calculate $E_a$ in $\\text{kJ mol}^{-1}$.",
        hint: "Two-point Arrhenius: $\\ln(k_2/k_1) = (E_a/R)(1/T_1 - 1/T_2)$. Notice units of $k$ cancel!",
        numericTarget: { value: 127, tolerancePercent: 3, unit: "kJ/mol" },
        explanation: "$\\ln(2.77\\times 10^{-5}/7.13\\times 10^{-6}) = 1.357$; $1/334.15 - 1/344.35 = 8.86\\times 10^{-5}\\text{ K}^{-1} \\Rightarrow E_a = 127\\text{ kJ mol}^{-1}$.",
      },
      {
        prompt: "Step 2: Convert $A = e^{30.256}\\text{ min}^{-1}$ to $\\text{s}^{-1}$, then use $A = \\frac{e k_B T}{h}e^{\\Delta S^\\ddagger/R}$ at $344.35\\text{ K}$ to find $\\Delta S^\\ddagger$ (in $\\text{J K}^{-1}\\text{ mol}^{-1}$, include sign).",
        hint: "$A = 1.38\\times 10^{13}\\text{ min}^{-1} = 2.30\\times 10^{11}\\text{ s}^{-1}$. At $344.35\\text{ K}$, $e k_B T / h = 1.95\\times 10^{13}\\text{ s}^{-1}$.",
        numericTarget: { value: -37, tolerancePercent: 8, unit: "J/(K·mol)" },
        explanation: "$\\Delta S^\\ddagger = 8.314\\ln(2.30\\times 10^{11}/1.95\\times 10^{13}) = -37\\text{ J K}^{-1}\\text{ mol}^{-1}$ (negative: ordered transition state with bound water/solvent).",
      },
    ],
    fullSolution: [
      "$E_a = 127\\text{ kJ mol}^{-1}$; $\\Delta H^\\ddagger = E_a - RT = 124\\text{ kJ mol}^{-1}$.",
      "$A = e^{30.256}/60 = 2.30\\times 10^{11}\\text{ s}^{-1} \\Rightarrow \\Delta S^\\ddagger = -37\\text{ J K}^{-1}\\text{ mol}^{-1}$.",
    ],
  },
];
