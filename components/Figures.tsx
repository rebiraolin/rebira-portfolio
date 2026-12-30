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

/* Dots start mixed and move into groups. Positions are fixed, not random, so
   the server and the browser draw the same picture. */
const GROUPS = [
  [70, 60, "var(--dot-1)"],
  [205, 45, "var(--dot-2)"],
  [330, 75, "var(--dot-3)"],
  [120, 165, "var(--dot-4)"],
  [270, 175, "var(--dot-5)"],
] as const;
const dots = Array.from({ length: 90 }, (_, i) => {
  const [cx, cy, fill] = GROUPS[i % 5];
  const n = Math.floor(i / 5);
  const turn = n * 2.4 + (i % 5);
  const away = 9.5 * Math.sqrt(n);
  const x = Math.round(cx + Math.cos(turn) * away);
  const y = Math.round(cy + Math.sin(turn) * away * 0.85);
  return { x, y, fill, dx: ((i * 83) % 380) + 10 - x, dy: ((i * 47) % 200) + 10 - y };
});

function Clusters() {
  return (
    <svg
      viewBox="0 0 400 220"
      className="block w-full"
      role="img"
      aria-label="Mixed coloured dots move apart into five groups"
    >
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r="5"
          fill={d.fill}
          className="dot"
          style={{ "--dx": `${d.dx}px`, "--dy": `${d.dy}px` } as React.CSSProperties}
        />
      ))}
    </svg>
  );
}

function Bars() {
  const rows = [
    ["Always guessing the biggest topic", 40.7],
    ["My classifier", 76.3],
  ] as const;
  return (
    <dl className="space-y-7">
      {rows.map(([label, value], i) => (
        <div key={label}>
          <div className="flex items-baseline justify-between gap-4">
            <dt>{label}</dt>
            <dd className="font-display text-2xl font-bold tabular-nums">{value}%</dd>
          </div>
          <div className="mt-2 h-4 rounded-sm bg-[color-mix(in_srgb,var(--ink)_14%,transparent)]">
            <div
              style={{ ...order(i), width: `${value}%` }}
              className={`bar h-full rounded-sm ${i ? "bg-ink" : "bg-soft"}`}
            />
          </div>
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
  clusters: { draw: Clusters, panel: "panel-mint", caption: "Illustration of the idea, not real data" },
  bars: { draw: Bars, panel: "panel-sky", caption: "Accuracy on articles it had not seen" },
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
