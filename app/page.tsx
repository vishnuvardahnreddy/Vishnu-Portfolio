import Link from "next/link";
import { BarChart } from "@/components/bar-chart";
import { LineFigure } from "@/components/line-figure";
import { Section, Shell } from "@/components/shell";
import { button, focus, pageTitle, row } from "@/components/styles";
import { profile } from "@/data/profile";
import { featuredProjects, otherProjects, thrustChart, type Chart } from "@/data/projects";

const charts = [...featuredProjects.map(({ chart }) => chart), thrustChart].filter(
  (chart): chart is Chart => chart !== undefined,
);

const experience = [
  {
    company: "PRYM Aerospace",
    role: "Technical Writer",
    period: "Sep 2026 to now",
    points: [
      "Write and maintain type certification documents for the ARJUNA 2.0 drone",
      "Authored the design document, flight manual and software security requirements manual",
      "Authored the quality assurance and maintenance manuals, and the operating procedures",
      "Prepared internal test reports for certification",
    ],
  },
  {
    company: "Bangalore Aircraft Industries",
    role: "Intern, finite element analysis",
    period: "Feb to Mar 2025",
    points: [
      "Ran structural FEA of an aircraft wing in MSC Nastran",
      "Performed heat transfer analysis on simple components",
    ],
  },
  {
    company: "Prime Toolings",
    role: "Intern, CFD and propulsion",
    period: "",
    points: ["Built practical ANSYS Fluent skills on solid and liquid propulsion projects"],
  },
  {
    company: "Brahmastra Aerospace",
    role: "Intern, materials and structures",
    period: "",
    points: ["Studied the materials, structures and components used in aircraft"],
  },
];

const skills = [
  { title: "Simulation", items: ["ANSYS Fluent", "ANSYS FEA", "ANSYS Thermal", "MSC Nastran", "NASA CEA", "OpenFOAM"] },
  { title: "Design", items: ["SolidWorks", "CATIA V5", "OpenVSP"] },
  { title: "Programming", items: ["MATLAB", "HTML", "CSS"] },
  { title: "Core areas", items: ["Aerodynamics", "Propulsion", "Thermal analysis", "Aircraft structures", "Aircraft systems"] },
];

const education = [
  { title: "B.Tech, Aeronautical Engineering", place: "Parul University, Vadodara", period: "2023 to 2027" },
  { title: "Class 12, Physics, Chemistry, Maths", place: "Sri Chaitanya Junior College", period: "2021 to 2023" },
  { title: "Class 10", place: "Vivekananda High School", period: "2020 to 2021" },
];

const certificates = [
  { title: "Understanding Incubation and Entrepreneurship", issuer: "NPTEL" },
  { title: "Internet of Things", issuer: "NPTEL" },
  { title: "ANSYS and MATLAB", issuer: "Course completion" },
  { title: "Indian Space Club", issuer: "Certificate" },
];

export default function Home() {
  return (
    <Shell>
      <section className="grid items-center gap-10 py-14 md:grid-cols-2 md:py-24">
        <div>
          <h1 className={pageTitle}>
            <span className="sr-only">{profile.name}: </span>
            Aeronautical engineering student in propulsion and aerodynamics
          </h1>
          <p className="mt-4 max-w-sm leading-relaxed text-stone">
            CFD, structural and thermal analysis. Graduating from Parul University in 2027.
          </p>
          <div className="mt-8 flex gap-3">
            <a href="#work" className={`${button} bg-carbon text-white hover:bg-carbon/85`}>See my work</a>
            <a href={profile.resume} className={`${button} border border-rule hover:bg-tile`}>Resume</a>
          </div>
        </div>
        <LineFigure shape="wing" morphFrom="nozzle" fill={0.88} className="aspect-9/5 w-full bg-white" />
      </section>

      <Section title="About">
        <p className="max-w-2xl text-xl leading-relaxed text-pretty">
          I use simulation to understand how engines, wings and structures behave before they are built.
        </p>
        <p className="mt-5 max-w-2xl leading-relaxed text-pretty text-stone">
          My research paper covers supersonic combustion, and my other studies range from cooled rocket
          nozzles to drone landing gear. At PRYM Aerospace I see the other side of engineering: writing
          the documents that take a drone through type certification.
        </p>
      </Section>

      <Section id="work" title="Selected work">
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {featuredProjects.map(({ slug, figure, title, result, tools, context }) => (
            <li key={slug}>
              <Link
                href={`/work/${slug}`}
                className="group block cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-carbon"
              >
                {figure && (
                  <LineFigure shape={figure} fill={0.64} className="aspect-3/2 w-full rounded-lg bg-tile" />
                )}
                <p className="mt-4 text-sm text-stone">{context}, {tools}</p>
                <h3 className="mt-1 text-lg font-medium underline-offset-4 group-hover:underline">{title}</h3>
                <p className="mt-1 leading-relaxed text-pretty text-stone">{result}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-stone">Figures are illustrations, not simulation output.</p>
      </Section>

      <Section title="Results">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {charts.map((chart) => (
            <BarChart key={chart.title} {...chart} />
          ))}
        </div>
      </Section>

      <Section title="More projects">
        <ul>
          {otherProjects.map(({ slug, title, result, tools }) => (
            <li key={slug} className={`grid gap-1 sm:grid-cols-[4fr_3fr_3fr] sm:gap-6 ${row}`}>
              <h3 className="font-medium">
                <Link href={`/work/${slug}`} className={`underline decoration-stream underline-offset-4 hover:decoration-carbon ${focus}`}>
                  {title}
                </Link>
              </h3>
              <p className="text-stone">{result}</p>
              <p className="text-stone sm:text-right">{tools}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        <ul>
          {experience.map(({ company, role, period, points }) => (
            <li key={company} className={`grid gap-4 sm:grid-cols-[2fr_3fr] sm:gap-8 ${row}`}>
              <div>
                <h3 className="font-medium">{company}</h3>
                <p className="mt-1 text-stone">{role}</p>
                {period && <p className="mt-1 text-sm text-stone">{period}</p>}
              </div>
              <ul className="space-y-2 leading-relaxed text-pretty">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Skills">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {skills.map(({ title, items }) => (
            <div key={title}>
              <h3 className="font-medium">{title}</h3>
              <ul className="mt-3 space-y-2 text-stone">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Education">
        <ul>
          {education.map(({ title, place, period }) => (
            <li key={title} className={`grid gap-1 sm:grid-cols-[4fr_3fr_2fr] sm:gap-6 ${row}`}>
              <h3 className="font-medium">{title}</h3>
              <p className="text-stone">{place}</p>
              <p className="text-stone sm:text-right">{period}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Certificates">
        <ul className="grid gap-4 sm:grid-cols-2">
          {certificates.map(({ title, issuer }) => (
            <li key={title} className="rounded-lg border border-rule p-5">
              <h3 className="font-medium text-pretty">{title}</h3>
              <p className="mt-1 text-sm text-stone">{issuer}</p>
            </li>
          ))}
        </ul>
      </Section>
    </Shell>
  );
}
