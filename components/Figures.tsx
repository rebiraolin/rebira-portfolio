import type { FigureName } from "@/lib/content";

/* Small pictures of what each project really found or does. */

function Path() {
  const steps = [
    ["Python", "You have this"],
    ["Django", "Learn next"],
    ["REST APIs", "After that"],
    ["Backend Developer", "Target role"],
  ];
  return (
    <ol className="border-l-2 border-line">
      {steps.map(([name, state], i) => (
        <li key={name} className="relative flex justify-between gap-4 py-2 pl-6">
          <span
            className={`absolute -left-[0.5rem] top-[1.05rem] size-3.5 rounded-full border-2 border-ink ${
              i === 0 ? "bg-green" : i === 1 ? "bg-sun" : "bg-paper"
            }`}
          />
          <span className="font-medium">{name}</span>
          <span className="text-soft">{state}</span>
        </li>
      ))}
    </ol>
  );
}

function Amharic() {
  const rows = [
    { label: "Always guessing the biggest topic", value: 40.7, main: false },
    { label: "My classifier", value: 76.3, main: true },
  ];
  return (
    <dl className="space-y-4">
      {rows.map((r) => (
        <div key={r.label}>
          <div className="flex justify-between gap-4">
            <dt>{r.label}</dt>
            <dd className="font-semibold tabular-nums">{r.value}%</dd>
          </div>
          <div className="mt-1.5 h-3 bg-line">
            <div
              className={`h-full ${r.main ? "bg-green" : "bg-soft"}`}
              style={{ width: `${r.value}%` }}
            />
          </div>
        </div>
      ))}
    </dl>
  );
}

function Review() {
  const steps = ["Visit record", "AI drafts an explanation", "Clinician approves it", "Patient reads, hears or prints it"];
  return (
    <ol className="space-y-2">
      {steps.map((s, i) => (
        <li
          key={s}
          className={`px-3 py-2 ${
            i === 2 ? "bg-sun font-semibold text-[#13211b]" : "border border-line"
          }`}
        >
          {i + 1}. {s}
        </li>
      ))}
    </ol>
  );
}

function Contrastive() {
  const rows: [string, number][] = [
    ["Higher temperature", 94.55],
    ["Starting point", 96.42],
    ["Weaker augmentation", 97.12],
    ["Also without the projection head", 98.02],
  ];
  const at = (v: number) => ((v - 94) / 4.5) * 100;
  return (
    <dl className="space-y-2.5">
      {rows.map(([label, value], i) => (
        <div key={label}>
          <div className="flex justify-between gap-4">
            <dt>{label}</dt>
            <dd className="font-semibold tabular-nums">{value.toFixed(2)}%</dd>
          </div>
          <div className="relative mt-1.5 h-3.5">
            <span className="absolute inset-x-0 top-1/2 h-px bg-line" />
            <span
              className={`absolute top-0 size-3.5 -translate-x-1/2 rounded-full border-2 border-ink ${
                i === rows.length - 1 ? "bg-sun" : "bg-paper"
              }`}
              style={{ left: `${at(value)}%` }}
            />
          </div>
        </div>
      ))}
    </dl>
  );
}

function Cancer() {
  return (
    <div
      role="img"
      aria-label="32 dots, one for each malignant case in the test set. 31 are filled because the model found them, and one is marked as missed."
      className="grid max-w-64 grid-cols-8 gap-2"
    >
      {Array.from({ length: 32 }, (_, i) => (
        <span
          key={i}
          className={`aspect-square rounded-full border-2 ${
            i === 31 ? "border-ink bg-sun" : "border-green bg-green"
          }`}
        />
      ))}
    </div>
  );
}

const figures: Record<FigureName, { draw: () => React.JSX.Element; caption: string }> = {
  path: { draw: Path, caption: "A made-up example of a learning path" },
  amharic: { draw: Amharic, caption: "Accuracy on articles it had not seen" },
  review: { draw: Review, caption: "Nothing reaches a patient unchecked" },
  contrastive: { draw: Contrastive, caption: "Accuracy without training labels. Scale starts at 94%" },
  cancer: { draw: Cancer, caption: "31 of 32 cancers found, 1 missed" },
};

export default function Figure({ name }: { name: FigureName }) {
  const { draw: Draw, caption } = figures[name];
  return (
    <figure className="max-w-md text-[0.95rem] leading-snug">
      <Draw />
      <figcaption className="mt-3 text-sm text-soft">{caption}</figcaption>
    </figure>
  );
}
