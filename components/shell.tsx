import Link from "next/link";
import { button, quietLink } from "@/components/styles";
import { profile } from "@/data/profile";

export function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="grid gap-8 border-t border-rule py-14 md:grid-cols-4 md:py-20">
      <h2 className="self-start font-medium md:sticky md:top-10">{title}</h2>
      <div className="min-w-0 md:col-span-3">{children}</div>
    </section>
  );
}

/** Header, page width and contact footer shared by every page. */
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-5 md:px-10">
      <header className="flex items-center justify-between gap-4 py-6 text-sm">
        <Link href="/" className="cursor-pointer rounded-sm font-medium whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-carbon">
          Vishnu Vardhan Reddy
        </Link>
        <nav aria-label="Main" className="flex gap-3 sm:gap-7">
          <Link href="/#work" className={quietLink}>Work</Link>
          <Link href="/#experience" className={`max-[25rem]:hidden ${quietLink}`}>Experience</Link>
          <a href="#contact" className={quietLink}>Contact</a>
        </nav>
      </header>

      <main>{children}</main>

      <footer id="contact" className="border-t border-rule py-14 md:py-20">
        <div className="grid gap-8 md:grid-cols-4">
          <h2 className="font-medium">Contact</h2>
          <div className="md:col-span-3">
            <p className="max-w-md text-2xl leading-snug font-medium tracking-tight text-balance">
              Open to aerospace opportunities in simulation, propulsion and design.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className={`${button} bg-carbon text-white hover:bg-carbon/85`}>
                {profile.email}
              </a>
              <a href={profile.phoneHref} className={`${button} border border-rule hover:bg-tile`}>
                {profile.phone}
              </a>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-4 text-sm md:mt-24">
          <p className="text-stone">{profile.name}</p>
          <div className="flex gap-6">
            <a href={profile.linkedin} className={quietLink}>LinkedIn</a>
            <a href={profile.github} className={quietLink}>GitHub</a>
            <a href={profile.resume} className={quietLink}>Resume</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
