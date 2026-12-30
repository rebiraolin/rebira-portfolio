import { education, experience, skills, type Entry } from "@/lib/content";

function Timeline({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <div className="mb-16">
      <h3 className="mb-6 text-2xl font-bold">{title}</h3>
      <ol>
        {entries.map((e) => (
          <li
            key={e.title + e.place}
            className="grid gap-x-10 gap-y-1 border-t border-line py-6 md:grid-cols-[11rem_1fr]"
          >
            <p className="text-soft">{e.when}</p>
            <div>
              <h4 className="text-lg font-semibold">
                {e.title}, <span className="font-normal">{e.place}</span>
              </h4>
              <p className="mt-1.5 max-w-[65ch]">{e.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Background() {
  return (
    <section
      id="background"
      aria-labelledby="background-title"
      className="border-t border-line py-20"
    >
      <div className="wrap">
        <h2 id="background-title" className="text-4xl font-bold sm:text-5xl">
          Background
        </h2>
        <p className="mb-14 mt-5 max-w-[60ch] text-lg">
          I had never written a line of code before my first C++ course at
          university. Since then I have built software with teams, worked as an
          intern twice, and started teaching other students. Next, I want to
          go deeper through a master&apos;s degree and build tools that work for
          people in Ethiopia.
        </p>

        <Timeline title="Experience" entries={experience} />
        <Timeline title="Education" entries={education} />

        <h3 className="mb-6 text-2xl font-bold">What I use</h3>
        <dl>
          {skills.map((s) => (
            <div
              key={s.group}
              className="grid gap-x-10 border-t border-line py-3.5 md:grid-cols-[11rem_1fr]"
            >
              <dt className="text-soft">{s.group}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
