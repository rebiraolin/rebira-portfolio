import Figure from "@/components/Figures";
import { featured, projects, smaller, type Project } from "@/lib/content";

function CodeLink({ project }: { project: Pick<Project, "title" | "link" | "note"> }) {
  if (project.link)
    return (
      <a href={project.link.href} target="_blank" rel="noopener" className="link">
        {project.link.label}
        <span className="sr-only"> for {project.title}</span>
      </a>
    );
  return project.note ? <span className="text-soft">{project.note}</span> : null;
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line py-20">
      <div className="wrap">
        <h2 id="work-title" className="mb-12 text-4xl font-bold sm:text-5xl">
          Work
        </h2>

        <article id="fx" className="bg-surface p-6 sm:p-10">
          <p className="text-soft">
            {featured.kind}. {featured.when}.
          </p>
          <h3 className="mt-2 max-w-[22ch] text-3xl font-bold sm:text-[2.75rem]">
            {featured.title}
          </h3>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {featured.parts.map((p) => (
              <div key={p.label}>
                <h4 className="font-semibold">{p.label}</h4>
                <p className="mt-1.5">{p.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            <span className="text-soft">{featured.tools}</span>
            <a href={featured.demo} target="_blank" rel="noopener" className="link">
              Try the dashboard
            </a>
            <CodeLink project={featured} />
          </p>
        </article>

        {projects.map((p) => (
          <article
            key={p.title}
            className="grid gap-x-16 gap-y-8 border-b border-line py-14 last-of-type:border-b-0 md:grid-cols-[1.35fr_1fr] md:items-center"
          >
            <div>
              <p className="text-soft">
                {p.kind}. {p.when}.
              </p>
              <h3 className="mt-1.5 text-2xl font-bold sm:text-3xl">{p.title}</h3>
              <p className="mt-4 max-w-[60ch]">{p.text}</p>
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                <span className="text-soft">{p.tools}</span>
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener" className="link">
                    Try the demo<span className="sr-only"> of {p.title}</span>
                  </a>
                )}
                <CodeLink project={p} />
              </p>
            </div>
            {p.figure && <Figure name={p.figure} />}
          </article>
        ))}

        <div className="grid gap-10 border-t border-line pt-12 md:grid-cols-2">
          {smaller.map((p) => (
            <div key={p.title}>
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="mt-1 text-soft">
                {p.kind}. {p.when}.
              </p>
              <p className="mt-3 max-w-[55ch]">{p.text}</p>
              <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                <span className="text-soft">{p.tools}</span>
                <CodeLink project={p} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
