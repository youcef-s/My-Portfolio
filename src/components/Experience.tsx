import { current, experience, roleId, roleYears, type Role } from "@/content/experience";
import { CompanyLink } from "./CompanyLink";
import { Figure } from "./Figure";
import { Logo } from "./logos";
import { RailFill, Spotlight } from "./motion";
import { Reveal } from "./Reveal";
import { Section } from "./Section";
import { ReviewSample } from "./ReviewSample";

/** The employer, with its mark when it has one. The underline stays on the name. */
function Employer({ role }: { role: Role }) {
  const name = (
    <span
      className={
        role.href
          ? "underline decoration-dotted decoration-from-font underline-offset-[4px] group-hover/name:decoration-solid"
          : undefined
      }
    >
      {role.company}
    </span>
  );
  const inner = (
    <>
      {role.logo ? <Logo name={role.logo} className="size-[0.72em] shrink-0" /> : null}
      {name}
    </>
  );
  const className = "inline-flex items-center gap-[0.28em]";
  if (!role.href) return <span className={className}>{inner}</span>;
  return (
    <a href={role.href} target="_blank" rel="noopener noreferrer" className={`group/name ${className}`}>
      {inner}
    </a>
  );
}

export function Experience() {
  return (
    <Section
      id="work"
      label="Experience"
      title={
        <>
          Where I&rsquo;ve <em>shipped</em>
        </>
      }
      note={`${experience.length} roles · ${roleYears}`}
    >
      {/* The rail runs the full height of the list and fills in lime as the
          reader scrolls down it. It sits in the gutter between the dates and
          the cards on wide screens, and down the left edge on narrow ones. */}
      <div className="relative">
        <div aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-rule md:left-[199px]">
          <RailFill className="h-full w-full bg-accent shadow-[0_0_12px_var(--accent)]" />
        </div>

        {/* A line, not a card: it accounts for the time since the last role
            without reading as one. */}
        <Reveal className="relative mb-10 pl-9 md:grid md:grid-cols-[176px_1fr] md:items-baseline md:gap-12 md:pl-0">
          <span aria-hidden="true" className="absolute top-[7px] left-0 flex size-[11px] md:left-[194px]">
            <span className="absolute inset-0 animate-ping-soft rounded-full bg-lime" />
            <span className="relative size-full rounded-full bg-lime" />
          </span>
          <p className="font-mono text-[14px] font-medium text-accent md:text-right">{current.period}</p>
          <p className="mt-1 text-[16px] text-balance text-ink-2 md:mt-0">{current.note}</p>
        </Reveal>

        <div className="grid gap-8">
          {experience.map((role) => (
            <Reveal
              key={role.company}
              id={roleId(role.company)}
              as="article"
              className="relative grid scroll-mt-[100px] gap-4 pl-9 md:grid-cols-[176px_1fr] md:gap-12 md:pl-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-2 left-0 size-[11px] rounded-full border-2 border-accent bg-bg md:left-[194px]"
              />

              <div className="md:pt-1 md:text-right">
                <p className="font-mono text-[14px] font-medium text-ink">{role.period}</p>
                <p className="mt-1 text-[14px] text-ink-3">{role.place}</p>
                <p className="mt-2 inline-block rounded-full border border-rule-2 px-2.5 py-0.5 text-[12px] text-ink-3">
                  {role.employment}
                </p>
              </div>

              <Spotlight
                className={`spotlight overflow-hidden rounded-[28px] border border-rule bg-surface transition-colors hover:border-rule-2 ${
                  role.shot ? "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]" : ""
                }`}
              >
                <div className="p-[clamp(22px,3vw,36px)]">
                  <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 font-display text-[clamp(26px,3.2vw,40px)] leading-[1.05] font-bold tracking-[-0.035em]">
                    <Employer role={role} />
                    {role.parent ? (
                      <span className="inline-flex items-center gap-[0.4em] font-sans text-[15px] font-normal tracking-normal text-ink-3">
                        part of
                        <CompanyLink href={role.parent.href} logo={role.parent.logo} className="text-ink-2">
                          {role.parent.name}
                        </CompanyLink>
                      </span>
                    ) : null}
                  </h3>
                  <p className="mt-2 text-[16px] font-medium text-accent">{role.title}</p>

                  <ul className="mt-6 grid gap-3">
                    {role.highlights.map((line) => (
                      <li key={line} className="relative max-w-[70ch] pl-6 text-[16px] leading-[1.6] text-ink-2">
                        <span aria-hidden="true" className="absolute top-[0.1em] left-0 text-accent">
                          ↳
                        </span>
                        {line}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {role.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-bg-2 px-3 py-1 text-[12.5px] font-medium text-ink-2"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {role.sample ? <ReviewSample sample={role.sample} /> : null}
                </div>

                {/* Runs off the card's right and bottom edges on wide screens,
                    which shows the interface at a readable size. */}
                {role.shot ? (
                  <Figure
                    figure={role.shot}
                    name={role.company}
                    className="mx-2.5 mb-2.5 aspect-[16/10] rounded-[20px] lg:mt-9 lg:mr-0 lg:mb-0 lg:ml-0 lg:aspect-auto lg:min-h-[300px] lg:rounded-none lg:rounded-tl-[20px] lg:border-t lg:border-l lg:border-rule-2 lg:[&>img]:absolute lg:[&>img]:inset-0"
                    sizes="(max-width: 1023px) 100vw, 800px"
                  />
                ) : null}
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
