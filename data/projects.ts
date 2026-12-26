import type { Shape } from "@/components/line-figure";

export type Chart = {
  title: string;
  note?: string;
  /** Value of a full-width bar. Defaults to the largest bar. */
  full?: number;
  bars: { label: string; value: number; display: string; strong?: boolean }[];
};

export type Project = {
  slug: string;
  title: string;
  result: string;
  tools: string;
  context: string;
  figure?: Shape;
  summary: string;
  sections: { title: string; text: string }[];
  facts: [term: string, value: string][];
  chart?: Chart;
};

export const featuredProjects: Project[] = [
  {
    slug: "scramjet-combustor-strut",
    title: "Scramjet combustor strut",
    result: "32% higher combustion efficiency than the published baseline",
    tools: "ANSYS Fluent",
    context: "Research paper",
    figure: "strut",
    summary: "A numerical study of triangular struts that help fuel and air mix in a Mach 2 combustor.",
    sections: [
      {
        title: "Problem",
        text: "Air crosses a scramjet combustor at supersonic speed, which leaves very little time for fuel to mix and burn. A strut in the stream disturbs the flow and helps the two mix.",
      },
      {
        title: "Method",
        text: "I compared triangular strut configurations in ANSYS Fluent using RANS with the k-ω SST turbulence model. A mesh independence study supported a grid of about 117,000 elements.",
      },
      {
        title: "Result",
        text: "The optimised 13° strut raised combustion efficiency by 32% over the baseline from an already published study. It reached 72% at 340 mm along the chamber.",
      },
    ],
    facts: [
      ["Inflow", "Mach 2"],
      ["Turbulence model", "RANS, k-ω SST"],
      ["Mesh", "About 117,000 elements"],
      ["Strut angle", "13°"],
      ["Efficiency", "72% at 340 mm"],
    ],
    chart: {
      title: "Combustion efficiency",
      note: "Relative to the published baseline, set to 100",
      bars: [
        { label: "Published baseline", value: 100, display: "100" },
        { label: "13° strut", value: 132, display: "132", strong: true },
      ],
    },
  },
  {
    slug: "regenerative-cooled-nozzle",
    title: "Regenerative-cooled nozzle",
    result: "Wall held at or below 1000 °C against 2500 °C gas",
    tools: "ANSYS Fluent, ANSYS Thermal",
    context: "Thermal analysis",
    figure: "nozzle",
    summary: "Heat transfer in a rocket nozzle cooled by liquid oxygen flowing around its wall.",
    sections: [
      {
        title: "Problem",
        text: "Combustion gas in a rocket nozzle is far hotter than its wall can tolerate. Regenerative cooling sends a cold propellant around the wall to carry the heat away.",
      },
      {
        title: "Method",
        text: "I simulated conjugate heat transfer between the gas, the wall and circulating liquid oxygen, with a gas-side condition of 2500 °C.",
      },
      {
        title: "Result",
        text: "The coolant kept the wall at or below 1000 °C. I then evaluated how coolant flow lowers wall temperature and thermal stress.",
      },
    ],
    facts: [
      ["Coolant", "Liquid oxygen (LOX)"],
      ["Gas side", "2500 °C"],
      ["Wall", "1000 °C or below"],
      ["Analysis", "Conjugate heat transfer"],
    ],
    chart: {
      title: "Nozzle temperature",
      note: "Gas-side condition and highest wall temperature",
      bars: [
        { label: "Combustion gas", value: 2500, display: "2500 °C" },
        { label: "Cooled wall", value: 1000, display: "1000 °C", strong: true },
      ],
    },
  },
  {
    slug: "f1-front-wing",
    title: "2026 Ferrari F1 front wing",
    result: "Multi-element wing sized to FIA 2026 regulations",
    tools: "SolidWorks",
    context: "CAD design",
    figure: "front-wing",
    summary: "A SolidWorks model of a multi-element Formula 1 front wing.",
    sections: [
      {
        title: "Brief",
        text: "Model a 2026 Ferrari front wing whose proportions follow real constraints, not appearance alone.",
      },
      {
        title: "Method",
        text: "I took dimensions from the FIA 2026 regulations and Ferrari's published specifications, then modelled each wing element in SolidWorks.",
      },
      { title: "Result", text: "A complete multi-element front wing model." },
    ],
    facts: [
      ["Regulations", "FIA 2026"],
      ["Reference", "Ferrari's published specifications"],
      ["Type", "Multi-element wing"],
    ],
  },
  {
    slug: "arjuna-drone-certification",
    title: "ARJUNA 2.0 drone certification",
    result: "Seven kinds of document, from flight manual to test reports",
    tools: "Technical writing",
    context: "PRYM Aerospace",
    figure: "manuals",
    summary: "The type certification documents for an unmanned aircraft, written and maintained at PRYM Aerospace.",
    sections: [
      {
        title: "Role",
        text: "I joined PRYM Aerospace as a technical writer on 18 September 2026. I write and maintain the type certification documents for the ARJUNA 2.0.",
      },
      {
        title: "Engineering documents",
        text: "The design document, the software security requirements manual and internal test reports for certification.",
      },
      {
        title: "Operating documents",
        text: "The flight manual, maintenance manual, quality assurance manual and standard operating procedures.",
      },
    ],
    facts: [
      ["Aircraft", "ARJUNA 2.0 (UAS)"],
      ["Purpose", "Type certification"],
      ["Since", "18 September 2026"],
      ["Status", "Ongoing"],
    ],
  },
];

export const otherProjects: Project[] = [
  {
    slug: "aircraft-wing-fea",
    title: "Aircraft wing structure",
    result: "Structural FEA of a wing",
    tools: "MSC Nastran",
    context: "Internship at BAIL",
    figure: "wing",
    summary: "Finite element analysis of an aircraft wing during my internship at Bangalore Aircraft Industries.",
    sections: [
      { title: "Structure", text: "I ran structural finite element analysis of an aircraft wing in MSC Nastran." },
      {
        title: "Heat transfer",
        text: "I also performed heat transfer analysis on simple components and interpreted the results.",
      },
    ],
    facts: [
      ["Company", "Bangalore Aircraft Industries"],
      ["Period", "10 February to 22 March 2025"],
      ["Analysis", "Structural FEA, heat transfer"],
    ],
  },
  {
    slug: "hydrogen-peroxide-propellant",
    title: "Hydrogen peroxide propellant",
    result: "18 N peak thrust",
    tools: "ANSYS Fluent, CATIA",
    context: "Propulsion study",
    summary: "A numerical study of hydrogen peroxide mixtures as a lower-impact rocket propellant.",
    sections: [
      {
        title: "Method",
        text: "I evaluated different proportions of hydrogen peroxide and water, and compared the thrust each one produced.",
      },
      {
        title: "Result",
        text: "A mixture of 90% hydrogen peroxide and 10% water gave the highest thrust of those tested, at 18 N.",
      },
    ],
    facts: [
      ["Propellant", "Hydrogen peroxide and water"],
      ["Best mixture", "90% H₂O₂, 10% H₂O"],
      ["Peak thrust", "18 N"],
    ],
    chart: {
      title: "Best mixture",
      full: 100,
      bars: [
        { label: "Hydrogen peroxide", value: 90, display: "90%", strong: true },
        { label: "Water", value: 10, display: "10%" },
      ],
    },
  },
  {
    slug: "htpb-lox-hybrid-rocket",
    title: "HTPB and LOX hybrid rocket",
    result: "Over 10 N peak thrust",
    tools: "ANSYS Fluent, CATIA",
    context: "Propulsion study",
    summary: "An analysis of a hybrid rocket burning solid HTPB fuel with liquid oxygen.",
    sections: [
      {
        title: "Method",
        text: "I compared propellant proportions to identify the configuration with the highest thrust.",
      },
      { title: "Result", text: "The best configuration produced a peak thrust of more than 10 N." },
    ],
    facts: [
      ["Fuel", "HTPB"],
      ["Oxidiser", "Liquid oxygen (LOX)"],
      ["Peak thrust", "Over 10 N"],
    ],
  },
  {
    slug: "arjuna-drone-fea",
    title: "Arjuna drone and landing gear",
    result: "Strength and service life",
    tools: "ANSYS FEA, SolidWorks",
    context: "Structural study",
    summary: "A structural assessment of the Arjuna drone and its landing gear.",
    sections: [
      {
        title: "Strength",
        text: "I evaluated stress, strain, deformation and factor of safety using finite element analysis.",
      },
      { title: "Service life", text: "I predicted service life for both the drone and its landing gear." },
    ],
    facts: [
      ["Parts", "Drone and landing gear"],
      ["Outputs", "Stress, strain, deformation, factor of safety"],
      ["Life", "Service-life prediction"],
    ],
  },
];

export const projects = [...featuredProjects, ...otherProjects];

export const thrustChart: Chart = {
  title: "Peak thrust",
  note: "Highest simulated value in each study",
  bars: [
    { label: "Hydrogen peroxide", value: 18, display: "18 N", strong: true },
    { label: "HTPB and LOX", value: 10, display: "Over 10 N" },
  ],
};
