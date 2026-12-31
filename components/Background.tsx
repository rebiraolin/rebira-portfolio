import Reveal from "@/components/Reveal";
import { education, experience, profile, skills, volunteering, type Entry } from "@/lib/content";

function Timeline({ title, entries }: { title?: string; entries: Entry[] }) {
  return (
    <div className={title ? "mt-16" : "mt-12"}>
      {title && <h3 className="mb-6 text-2xl font-bold sm:text-3xl">{title}</h3>}
      <ol>
        {entries.map((e) => (
          <li key={e.title + e.place}>
            <Reveal className="grid gap-x-10 gap-y-1 border-t border-line py-7 md:grid-cols-[11rem_1fr]">
              <p className="text-soft">{e.when}</p>
              <div>
                <h4 className="text-xl font-semibold">
                  {e.title}, <span className="font-normal">{e.place}</span>
                </h4>
                <p className="mt-2 max-w-[65ch]">{e.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Background() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-surface py-24">
      <div className="wrap">
        <h2 id="experience-title" className="text-4xl font-bold sm:text-6xl">
          Experience
        </h2>
        <p className="mt-7 max-w-[62ch] text-lg sm:text-xl sm:leading-relaxed">{profile}</p>

        <Timeline entries={experience} />
        <Timeline title="Volunteering" entries={volunteering} />

        <h3 className="mb-6 mt-16 text-2xl font-bold sm:text-3xl">Skills</h3>
        <dl className="grid gap-x-14 md:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group} className="border-t border-line py-4">
              <dt className="font-semibold">{s.group}</dt>
              <dd className="mt-0.5">{s.items}</dd>
            </div>
          ))}
        </dl>

        <Timeline title="Education" entries={education} />
      </div>
    </section>
  );
}
