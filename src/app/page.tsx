import { Awards } from "@/components/Awards";
import { projects } from "@/content/projects";
import { Curriculum } from "@/components/Curriculum";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ProjectFilters } from "@/components/Projects";
import { Section } from "@/components/Section";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { Stack } from "@/components/Stack";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="fixed top-4 left-4 z-[80] -translate-y-24 rounded-full bg-lime px-5 py-3 text-[14px] font-semibold text-on-lime transition-transform focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      {/* Without JS the filters do nothing and the rest of the list is unreachable. */}
      <noscript>
        <style>{"[data-extra]{display:block!important}[data-needs-js]{display:none!important}"}</style>
      </noscript>
      <SiteNav />
      <Hero />
      <Marquee />
      <main id="main" className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <Experience />

        <Section
          id="projects"
          label="Academic work"
          title={
            <>
              Built from <em>scratch</em>
            </>
          }
          note={`${projects.length} projects at 1337`}
        >
          <ProjectFilters />
        </Section>

        <Curriculum />
        <Awards />
        <Stack />
      </main>
      <SiteFooter />
    </>
  );
}
