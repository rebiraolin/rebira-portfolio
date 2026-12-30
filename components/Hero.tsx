import BirrChart from "@/components/BirrChart";
import { CV, GITHUB, LINKEDIN } from "@/lib/content";

export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="pb-20 pt-14 sm:pt-20">
      <div className="wrap mb-14 grid gap-x-12 gap-y-8 lg:grid-cols-[1.25fr_1fr] lg:items-end">
        <h1 className="text-[clamp(3rem,8.5vw,6.25rem)] font-bold leading-[0.95]">
          Rebira Oli Negassa
        </h1>
        <div>
          <p className="max-w-[34rem] text-lg sm:text-xl sm:leading-relaxed">
            I&apos;m a final-year software engineering student in Addis Ababa. I
            build backend software and machine learning, and the problems I care
            about most are the ones around me.
          </p>
          <p className="mt-3 text-soft">
            Applying for master&apos;s programs in computer science and related
            fields for 2027.
          </p>
          <p className="mt-6 flex flex-wrap gap-3">
            <a href="#work" className="btn btn-solid">
              See my work
            </a>
            <a href={CV} target="_blank" rel="noopener" className="btn">
              Read my CV
            </a>
          </p>
          <p className="mt-2 flex gap-x-6">
            <a href={GITHUB} target="_blank" rel="noopener" className="link py-2">
              GitHub
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener" className="link py-2">
              LinkedIn
            </a>
          </p>
        </div>
      </div>
      <BirrChart />
    </section>
  );
}
