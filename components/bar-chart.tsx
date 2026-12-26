import type { Chart } from "@/data/projects";

/** Horizontal bars from zero. Values are printed, so the bars themselves are decorative. */
export function BarChart({ title, note, bars, full = Math.max(...bars.map(({ value }) => value)) }: Chart) {
  return (
    <figure>
      <figcaption>
        <p className="font-medium">{title}</p>
        {note && <p className="mt-1 text-sm text-stone">{note}</p>}
      </figcaption>
      <dl className="mt-6 space-y-5">
        {bars.map(({ label, value, display, strong }) => (
          <div key={label} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-sm">
            <dt className="text-stone">{label}</dt>
            <dd className="font-medium tabular-nums">{display}</dd>
            <svg
              aria-hidden="true"
              viewBox="0 0 100 1"
              preserveAspectRatio="none"
              className="col-span-2 h-1.5 w-full rounded-full bg-tile"
            >
              <rect
                width={(100 * value) / full}
                height="1"
                className={strong ? "fill-carbon" : "fill-stream"}
              />
            </svg>
          </div>
        ))}
      </dl>
    </figure>
  );
}
