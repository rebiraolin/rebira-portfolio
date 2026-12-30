import Image from "next/image";
import Icon from "@/components/Icon";
import { CV, GITHUB, LINKEDIN, intro } from "@/lib/content";
import { BIRR_PER_USD } from "@/lib/birr";
import platform from "@/public/work/skill-platform.webp";

const birr = BIRR_PER_USD.map(
  (v, i) =>
    `${((i / (BIRR_PER_USD.length - 1)) * 300).toFixed(1)},${(110 - (v / 165) * 105).toFixed(1)}`
).join("L");

/* Three real projects, dealt onto the page. Each card jumps to its project. */
function Cards() {
  return (
    <div className="cards">
      <a href="#skills" className="card card-a">
        <Image
          src={platform}
          alt="Skill Management System: an employee who is 50% ready for a target role"
          sizes="(min-width: 1024px) 32rem, 85vw"
          preload
          className="block h-auto w-full"
        />
      </a>
      <a href="#fx" className="card card-b">
        <span className="block font-semibold">The birr&apos;s fall</span>
        <span className="block text-sm opacity-80">Official rate, 2017 to 2026</span>
        <svg viewBox="0 0 300 112" className="mt-3 block w-full" aria-hidden>
          <path
            d={`M${birr}`}
            pathLength="1"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinejoin="round"
            className="card-line"
          />
        </svg>
      </a>
      <a href="#course" className="card card-c">
        <span className="block text-sm">Course Assistant</span>
        <span className="mt-1 block font-semibold leading-snug">
          What is a required interface?
        </span>
        <span className="mt-2 block text-sm">
          Answered from <mark>page 2</mark>
        </span>
      </a>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="hero">
      <div className="wrap grid items-center gap-x-14 gap-y-16 py-16 lg:min-h-[min(46rem,calc(100svh-4rem))] lg:grid-cols-[1.05fr_1fr]">
        <div className="hero-text">
          <h1 className="text-[clamp(3.1rem,7.2vw,5.75rem)] font-bold leading-[0.94]">
            Rebira Oli Negassa
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
            {intro.lead}
          </p>
          <p className="mt-5 max-w-[34rem] text-soft">
            {intro.status}. {intro.openTo}
          </p>
          <p className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn btn-solid">
              <Icon name="down" />
              See my work
            </a>
            <a href={CV} target="_blank" rel="noopener" className="btn">
              <Icon name="file" />
              Read my CV
            </a>
          </p>
          <p className="mt-4 flex gap-x-7">
            <a href={GITHUB} target="_blank" rel="noopener" className="link icon-link py-2">
              <Icon name="github" />
              GitHub
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener" className="link icon-link py-2">
              <Icon name="linkedin" />
              LinkedIn
            </a>
          </p>
        </div>
        <Cards />
      </div>
    </section>
  );
}
