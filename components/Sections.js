import Section from "./Section";
import { site, skills, projects, experience, education } from "@/lib/site";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-2xl space-y-4 text-lg leading-relaxed">
        {site.about.map((p) => <p key={p}>{p}</p>)}
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="divide-y divide-mist border-y border-mist">
        {skills.map((s) => (
          <div key={s.group} className="grid gap-2 py-4 sm:grid-cols-[11rem_1fr]">
            <dt className="font-display text-lg font-semibold">{s.group}</dt>
            <dd className="flex flex-wrap gap-2">
              {s.items.map((i) => (
                <span key={i} className="border border-ink bg-white px-3 py-1 text-sm">{i}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="divide-y divide-mist border-y border-mist">
        {projects.map((p) => (
          <li key={p.title} className="group py-7 transition-colors hover:bg-forest-light/50 sm:px-3">
            <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-start">
              <div>
                <p className="text-sm font-medium text-forest">{p.kind}</p>
                <h3 className="font-display text-2xl font-semibold">{p.title}</h3>
              </div>
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer" className="w-fit border border-ink px-4 py-2 text-sm font-medium transition-colors hover:bg-ink hover:text-frost">
                  View on GitHub
                </a>
              )}
            </div>
            <p className="mt-3 max-w-2xl leading-relaxed">{p.text}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((t) => (
                <li key={t} className="bg-ink px-2.5 py-1 text-xs font-medium text-frost">{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-8 border-l-2 border-ink pl-6">
        {experience.map((e) => (
          <li key={e.role + e.org}>
            <p className="text-sm font-medium text-forest">{e.period}</p>
            <h3 className="font-display text-xl font-semibold">{e.role}, {e.org}</h3>
            <p className="mt-1 max-w-xl leading-relaxed">{e.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-12 border border-ink bg-white p-5">
        <p className="text-sm font-medium text-forest">{education.period}</p>
        <h3 className="font-display text-xl font-semibold">{education.degree}</h3>
        <p>{education.school}</p>
        <p className="mt-2 leading-relaxed">{education.note}</p>
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="bg-ink text-frost">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="max-w-2xl font-display text-4xl font-bold leading-tight md:text-5xl">
          Have a product to build or a role to fill? Let us talk.
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${site.email}`} className="bg-frost px-6 py-3 font-medium text-ink transition-colors hover:bg-forest-light">
            Email me
          </a>
          <a href={site.github} target="_blank" rel="noreferrer" className="border border-frost px-6 py-3 font-medium transition-colors hover:bg-frost hover:text-ink">
            GitHub
          </a>
          {site.linkedin && (
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="border border-frost px-6 py-3 font-medium transition-colors hover:bg-frost hover:text-ink">
              LinkedIn
            </a>
          )}
        </div>
        <p className="mt-16 text-sm text-mist">
          &copy; {new Date().getFullYear()} {site.name}. Built with Next.js and Tailwind CSS.
        </p>
      </div>
    </section>
  );
}
