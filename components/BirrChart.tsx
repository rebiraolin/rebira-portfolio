"use client";

import { useState } from "react";
import { BIRR_PER_USD, BIRR_START } from "@/lib/birr";

const W = 1000;
const H = 300;
const MAX = 165;
const LAST = BIRR_PER_USD.length - 1;

const x = (i: number) => (i / LAST) * W;
const y = (v: number) => H - (v / MAX) * H;

const points = BIRR_PER_USD.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
const line = `M${points.join("L")}`;

const dateOf = (i: number) =>
  new Date(Date.parse(BIRR_START) + i * 7 * 86_400_000);
const show = (d: Date) =>
  d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
const weekOf = (iso: string) =>
  Math.round((Date.parse(iso) - Date.parse(BIRR_START)) / (7 * 86_400_000));

const CHANGE = weekOf("2024-07-29");
const YEARS = [2018, 2020, 2022, 2024, 2026];

export default function BirrChart() {
  const [active, setActive] = useState<number | null>(null);
  const i = active ?? LAST;

  const follow = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const share = (e.clientX - box.left) / box.width;
    setActive(Math.max(0, Math.min(LAST, Math.round(share * LAST))));
  };

  return (
    <figure>
      <p className="wrap mb-3 text-soft" aria-hidden>
        <span className="font-semibold text-ink">
          1 US dollar = {BIRR_PER_USD[i].toFixed(2)} birr
        </span>{" "}
        on {show(dateOf(i))}
      </p>

      <div
        className="relative touch-pan-y"
        onPointerMove={follow}
        onPointerDown={follow}
        onPointerLeave={() => setActive(null)}
      >
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="block h-[clamp(11rem,34vh,20rem)] w-full overflow-visible"
          role="img"
          aria-label="Line chart of the official price of one US dollar in Ethiopian birr. It rises slowly from 22 birr in January 2017 to 58 birr in July 2024, then jumps past 100 within two weeks and reaches 158 birr in April 2026."
        >
          <g className="chart-line">
            <path d={`${line}L${W},${H}L0,${H}Z`} fill="var(--green)" opacity="0.08" />
            <path
              d={line}
              fill="none"
              stroke="var(--green)"
              strokeWidth="3"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </g>
          {active !== null && (
            <line
              x1={x(i)}
              x2={x(i)}
              y1={0}
              y2={H}
              stroke="var(--ink)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>

        <span
          aria-hidden
          className="pointer-events-none absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-sun chart-note"
          style={{
            left: `${(x(active ?? CHANGE) / W) * 100}%`,
            top: `${(y(BIRR_PER_USD[active ?? CHANGE]) / H) * 100}%`,
          }}
        />
        <p
          className="chart-note pointer-events-none absolute w-max pr-5 text-right text-sm leading-snug sm:text-base"
          style={{ right: `${100 - (x(CHANGE) / W) * 100}%`, top: "22%" }}
        >
          <span className="bg-sun px-1.5 py-0.5 font-semibold text-[#13211b]">
            31 July 2024
          </span>
          <br />
          the dollar costs 31% more
          <br />
          than the day before
        </p>
      </div>

      <div className="relative h-8 border-t border-line text-sm text-soft" aria-hidden>
        {YEARS.map((year) => (
          <span
            key={year}
            className="absolute top-1.5 -translate-x-1/2"
            style={{ left: `min(${(x(weekOf(`${year}-01-01`)) / W) * 100}%, 100% - 1.5rem)` }}
          >
            {year}
          </span>
        ))}
      </div>
      <figcaption className="wrap mt-3 max-w-none text-sm text-soft">
        The official birr rate, 2017 to 2026. Data: World
        Food Programme and Trading Economics. My{" "}
        <a href="#fx" className="link">
          main project
        </a>{" "}
        asks whether the black market saw it coming.
      </figcaption>
    </figure>
  );
}
