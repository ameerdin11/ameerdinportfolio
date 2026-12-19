import Image from "next/image";
import { site } from "@/lib/site";

const corner = "absolute h-7 w-7 border-ink";

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 md:grid-cols-[1.4fr_1fr] md:pt-24">
      <div>
        <h1 className="font-display text-6xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
          {site.name}
        </h1>
        <p className="mt-3 font-display text-2xl font-medium text-forest sm:text-3xl">{site.title}</p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed">{site.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="bg-forest px-6 py-3 font-medium text-white transition-colors hover:bg-forest-dark">
            See my projects
          </a>
          <a href={site.github} target="_blank" rel="noreferrer" className="border border-ink px-6 py-3 font-medium transition-colors hover:bg-ink hover:text-frost">
            GitHub profile
          </a>
        </div>
      </div>

      <figure className="mx-auto w-full max-w-sm">
        <div className="relative aspect-square p-5">
          <span className={`${corner} left-0 top-0 border-l-2 border-t-2`} />
          <span className={`${corner} right-0 top-0 border-r-2 border-t-2`} />
          <span className={`${corner} bottom-0 left-0 border-b-2 border-l-2`} />
          <span className={`${corner} bottom-0 right-0 border-b-2 border-r-2`} />
          <div className="relative h-full w-full overflow-hidden rounded-full bg-mist">
            <Image src="/ameer.png" alt={`Portrait of ${site.name}`} fill priority sizes="384px" className="object-cover" />
          </div>
        </div>
        <figcaption className="mt-3 flex items-center justify-between text-sm font-medium">
          <span>{site.location}</span>
          {site.openToWork && (
            <span className="flex items-center gap-2">
              <span className="rec-dot h-2.5 w-2.5 rounded-full bg-rec" aria-hidden="true" />
              Open to work
            </span>
          )}
        </figcaption>
      </figure>
    </section>
  );
}
