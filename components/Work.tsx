import Figure from "@/components/Figures";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { projects, type Project } from "@/lib/content";

function Links({ project: p }: { project: Project }) {
  return (
    <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
      {p.demo && (
        <a href={p.demo.href} target="_blank" rel="noopener" className="btn btn-solid">
          <Icon name="open" />
          <span>
            {p.demo.label}
            <span className="sr-only"> for {p.title}</span>
          </span>
        </a>
      )}
      {p.code && (
        <a href={p.code.href} target="_blank" rel="noopener" className="btn">
          <Icon name="github" />
          <span>
            {p.code.label}
            <span className="sr-only"> for {p.title}</span>
          </span>
        </a>
      )}
      {p.note && <span className="text-soft">{p.note}</span>}
    </p>
  );
}

function Words({ project: p }: { project: Project }) {
  return (
    <div>
      <p className="text-soft">
        {p.kind}. {p.when}.
      </p>
      <h3 className="mt-2 text-[1.75rem] font-bold sm:text-4xl">{p.title}</h3>
      <p className="mt-4 max-w-[58ch]">{p.text}</p>
      <p className="mt-3 max-w-[58ch] font-medium">{p.point}</p>
      <p className="mt-4 text-soft">{p.tools}</p>
      <Links project={p} />
    </div>
  );
}

export default function Work() {
  const main = projects.slice(0, 4);
  const smaller = projects.slice(4);

  return (
    <section id="work" aria-labelledby="work-title" className="py-24">
      <div className="wrap">
        <h2 id="work-title" className="text-4xl font-bold sm:text-6xl">
          Work
        </h2>

        {main.map((p, i) => (
          <article key={p.id} id={p.id} className={i ? "mt-20 sm:mt-28" : "mt-12"}>
            <Reveal className="grid items-center gap-x-14 gap-y-8 lg:grid-cols-[1.15fr_1fr]">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <Figure name={p.figure} />
              </div>
              <Words project={p} />
            </Reveal>
          </article>
        ))}

        <div className="mt-24 grid gap-x-14 gap-y-20 sm:mt-32 lg:grid-cols-2">
          {smaller.map((p) => (
            <article key={p.id} id={p.id}>
              <Reveal className="grid gap-8">
                <Figure name={p.figure} />
                <Words project={p} />
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
