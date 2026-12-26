import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BarChart } from "@/components/bar-chart";
import { LineFigure } from "@/components/line-figure";
import { Section, Shell } from "@/components/shell";
import { focus, pageTitle, quietLink, row } from "@/components/styles";
import { projects } from "@/data/projects";

type Props = PageProps<"/work/[slug]">;

// Every project is prerendered, so there is no loading state worth streaming.
export const instant = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};

  const title = `${project.title}, Vishnu Vardhan Reddy`;
  const description = project.summary;
  const url = `/work/${slug}`;
  const images = "/opengraph-image";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const { title, summary, context, tools, figure, sections, facts, chart } = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <Shell>
      <div className="pt-8 pb-14 md:pt-14 md:pb-20">
        <Link href="/#work" className={`text-sm ${quietLink}`}>Back to all work</Link>
        <h1 className={`mt-6 max-w-2xl ${pageTitle}`}>{title}</h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-pretty text-stone">{summary}</p>
        {figure && (
          <figure className="mt-12">
            <LineFigure shape={figure} fill={0.7} className="aspect-3/2 w-full rounded-lg bg-tile md:aspect-9/4" />
            <figcaption className="mt-3 text-sm text-stone">Illustration, not project output.</figcaption>
          </figure>
        )}
      </div>

      <Section title="Overview">
        <dl>
          {[["Context", context], ["Tools", tools], ...facts].map(([term, value]) => (
            <div key={term} className={`grid gap-1 sm:grid-cols-[1fr_2fr] sm:gap-6 ${row}`}>
              <dt className="text-stone">{term}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {sections.map((item) => (
        <Section key={item.title} title={item.title}>
          <p className="max-w-2xl text-lg leading-relaxed text-pretty">{item.text}</p>
        </Section>
      ))}

      {chart && (
        <Section title="Data">
          <div className="max-w-xl">
            <BarChart {...chart} />
          </div>
        </Section>
      )}

      <Section title="Next project">
        <Link href={`/work/${next.slug}`} className={`text-2xl font-medium tracking-tight underline decoration-stream underline-offset-4 hover:decoration-carbon ${focus}`}>
          {next.title}
        </Link>
        <p className="mt-2 text-stone">{next.result}</p>
      </Section>
    </Shell>
  );
}
