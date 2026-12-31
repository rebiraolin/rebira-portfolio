import Image from "next/image";
import BirrChart from "@/components/BirrChart";
import type { FigureName } from "@/lib/content";
import platform from "@/public/work/skill-platform.webp";

/* A picture of what each project does or found. Each one plays once, when it
   scrolls into view; --i sets the order of its parts. */
const order = (i: number) => ({ "--i": i }) as React.CSSProperties;

function Review() {
  const steps = [
    ["Visit record", "Medicine, dose and dates"],
    ["AI writes a draft", "In simple words"],
    ["Clinician approves", "Nothing passes without this"],
    ["Patient reads, hears or prints it", "English, Amharic or Afaan Oromo"],
  ];
  return (
    <ol className="space-y-3">
      {steps.map(([name, detail], i) => (
        <li
          key={name}
          style={order(i)}
          className={`step flex items-center gap-4 rounded-lg px-4 py-3 ${
            i === 2 ? "bg-sun text-[#13211b]" : "bg-surface"
          }`}
        >
          <span className="font-display text-2xl font-bold tabular-nums">{i + 1}</span>
          <span>
            <span className="block font-semibold">{name}</span>
            <span className="block text-sm opacity-80">{detail}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function Platform() {
  return (
    <div className="step overflow-hidden rounded-lg shadow-xl" style={order(0)}>
      <Image
        src={platform}
        alt="The employee page: 50% ready for Senior Python and AI Developer, with suggested skills to learn next"
        sizes="(min-width: 1024px) 38rem, 90vw"
        className="block h-auto w-full"
      />
    </div>
  );
}

/* A real question and page from the sample notes in the repository. */
function Answer() {
  return (
    <div className="space-y-4">
      <p
        style={order(0)}
        className="step ml-auto w-fit max-w-[85%] rounded-lg bg-[#13211b] px-4 py-3 text-white"
      >
        What is a required interface?
      </p>
      <p style={order(2)} className="step max-w-[92%] rounded-lg bg-surface px-4 py-3">
        A required interface describes the services that a component needs from
        others in order to work. <b>[1]</b>
      </p>
      <p style={order(4)} className="step max-w-[92%] rounded-lg bg-surface px-4 py-3 text-sm">
        <b>[1]</b> component-basics.pdf,{" "}
        <span className="bg-sun px-1 font-semibold text-[#13211b]">page 2</span>
      </p>
    </div>
  );
}

/* Real features from the project, with some of the words that switch them on. */
function Features() {
  const found = [
    ["Storms", ["weakened", "striking", "struck"]],
    ["Roads", ["Street", "Drive", "Road"]],
    ["Chemicals", ["-ium", "-yl", "-ine"]],
    ["After \u201cnot\u201d", ["emerged", "tested", "disclosed"]],
  ] as const;
  return (
    <dl className="space-y-5">
      {found.map(([name, words], row) => (
        <div key={name} className="grid gap-x-4 gap-y-2 sm:grid-cols-[7.5rem_1fr] sm:items-center">
          <dt className="font-semibold">{name}</dt>
          <dd className="flex flex-wrap gap-2">
            {words.map((word, i) => (
              <span
                key={word}
                style={order(row * 1.2 + i * 0.4)}
                className="step rounded-md bg-surface px-3 py-1.5"
              >
                {word}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

const figures: Record<
  FigureName,
  { draw: () => React.JSX.Element; panel: string; caption?: string }
> = {
  review: { draw: Review, panel: "panel-sky" },
  birr: { draw: BirrChart, panel: "panel-deep" },
  platform: { draw: Platform, panel: "panel-coral", caption: "Live demo, with made-up employees" },
  answer: { draw: Answer, panel: "panel-sand" },
  features: { draw: Features, panel: "panel-mint", caption: "Features it found, and words that switch them on" },
};

export default function Figure({ name }: { name: FigureName }) {
  const { draw: Draw, panel, caption } = figures[name];
  return (
    <figure className={`panel ${panel}`}>
      <div className="w-full">
        <Draw />
        {caption && <figcaption className="mt-5 text-sm text-soft">{caption}</figcaption>}
      </div>
    </figure>
  );
}
