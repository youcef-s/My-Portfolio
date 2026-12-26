import { getImageProps, type StaticImageData } from "next/image";
import digieye from "@/assets/digieye.webp";
import ftTranscendence from "@/assets/ft-transcendence.webp";
import rlinks from "@/assets/rlinks.webp";
import { roleId } from "@/content/experience";
import { profile } from "@/content/profile";
import { ArrowUpRightIcon } from "./icons";
import { Magnetic, Spotlight } from "./motion";

/** Entrance stagger for the blocks around the name. */
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

/**
 * One line of the name, split into letters that climb out from behind the
 * line's own mask. The whole word stays in the accessible name; the letters
 * are presentation only.
 */
function NameLine({ text, from, className = "" }: { text: string; from: number; className?: string }) {
  return (
    <span aria-hidden="true" className={`block overflow-hidden pb-[0.06em] ${className}`}>
      {[...text].map((char, i) => (
        <span key={i} className="inline-block animate-char" style={delay(from + i * 25)}>
          {char}
        </span>
      ))}
    </span>
  );
}

/**
 * Real captures from the work below, laid out as a loose stack. Each one links
 * to where it is described. Left out on narrow screens, where the first
 * capture is a short scroll away and the name needs the room.
 */
const deck = [
  { image: rlinks, name: "RLinks", href: `#${roleId("RLinks")}`, place: "top-0 right-0 w-[72%] rotate-[5deg] brightness-75", tag: "top-2.5 right-2.5" },
  { image: digieye, name: "DIGIEYE", href: `#${roleId("DIGIEYE")}`, place: "top-[23%] left-[4%] w-[88%] -rotate-[2deg]", tag: "bottom-2.5 left-2.5" },
  { image: ftTranscendence, name: "ft_transcendence", href: "#projects", place: "bottom-0 left-[26%] w-[62%] rotate-[4deg]", tag: "bottom-2.5 left-2.5" },
];

/** A transparent pixel, for the widths where the deck is not shown. */
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/**
 * The deck is the largest thing on the first screen, so its captures load
 * right away instead of lazily. The media query matches the breakpoint that
 * shows the deck: a plain eager image would also download on phones, where it
 * is hidden.
 */
function DeckImage({ image }: { image: StaticImageData }) {
  const {
    props: { srcSet, sizes, style, ...img },
  } = getImageProps({ src: image, alt: "", sizes: "460px", loading: "eager" });

  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={srcSet} sizes={sizes} />
      <img
        {...img}
        src={BLANK}
        alt=""
        className="h-auto w-full bg-cover"
        style={{ ...style, backgroundImage: `url("${image.blurDataURL}")` }}
      />
    </picture>
  );
}

function WorkDeck() {
  return (
    <div className="relative aspect-square w-full ml-auto max-w-[min(500px,62svh)]">
      {deck.map(({ image, name, href, place, tag }, i) => (
        <a
          key={name}
          href={href}
          className={`group/shot absolute block animate-rise-in overflow-hidden rounded-[18px] border border-white/10 bg-surface shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)] transition-[rotate,scale,filter,border-color] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:z-10 hover:scale-[1.04] hover:rotate-0 hover:border-lime/60 hover:brightness-100 focus-visible:z-10 focus-visible:rotate-0 focus-visible:brightness-100 ${place}`}
          style={delay(200 + i * 90)}
        >
          {/* Decorative here: the same capture is described in full below. */}
          <DeckImage image={image} />
          <span
            className={`absolute rounded-full border border-white/10 bg-bg/85 px-3 py-1 text-[12px] font-medium text-ink backdrop-blur-md transition-colors duration-300 group-hover/shot:bg-lime group-hover/shot:text-on-lime ${tag}`}
          >
            {name}
          </span>
        </a>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <Spotlight
      as="section"
      id="top"
      className="group/hero relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pt-[84px] pb-[96px] sm:pt-[92px] md:pb-[max(24px,4svh)]"
    >
      {/* Backdrop: a slow drifting bloom, a grid that fades toward the edges,
          and a light that follows the pointer across it. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[8%] left-[45%] size-[46vmax] animate-drift rounded-full bg-lime opacity-[0.09] blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(var(--rule)_1px,transparent_1px),linear-gradient(90deg,var(--rule)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)] bg-[size:72px_72px] opacity-60" />
        <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover/hero:opacity-100 [background:radial-gradient(520px_circle_at_var(--mx)_var(--my),var(--glow),transparent_60%)]" />
      </div>

      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-x-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)]">
        <div>
          <p
            className="inline-flex animate-rise-in items-center gap-2.5 rounded-full border border-rule-2 bg-surface/60 py-1.5 pr-4 pl-3 text-[13px] font-medium text-ink-2 backdrop-blur"
            style={delay(0)}
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping-soft rounded-full bg-lime" />
              <span className="relative size-2 rounded-full bg-lime" />
            </span>
            Available for full-stack roles
          </p>

          {/* Sized by whichever runs out first, width or height, and every gap
              below is in svh, so the whole hero fits one screen under the
              floating header on a short laptop as well as a tall monitor. */}
          <h1
            aria-label={`${profile.firstName} ${profile.lastName}`}
            className="mt-[clamp(16px,3.5svh,36px)] font-display text-[clamp(56px,min(16.5vw,21svh),240px)] lg:text-[clamp(56px,min(12.6vw,21svh),184px)] leading-[0.84] font-extrabold tracking-[-0.055em] [font-variation-settings:'opsz'_96]"
          >
            <NameLine text={profile.firstName} from={60} />
            <NameLine
              text={profile.lastName}
              from={60 + profile.firstName.length * 25}
              className="text-accent"
            />
          </h1>

          {/* Slides without fading: this is the largest text on a phone, and
              holding it back would hold back the whole first paint. */}
          <div className="mt-[clamp(20px,4.5svh,52px)] animate-slide-in">
            {/* One word visible at a time; the first is repeated at the end so
                the loop wraps without a jump. Screen readers get the list. */}
            <p className="font-display text-[clamp(24px,min(3.4vw,5svh),44px)] leading-[1.15] font-semibold tracking-[-0.03em]">
              <span className="sr-only">I build {profile.crafts.join(", ")}.</span>
              <span aria-hidden="true">
                I build{" "}
                <span className="inline-block h-[1lh] overflow-hidden align-bottom">
                  <span className="cycle-4 block">
                    {[...profile.crafts, profile.crafts[0]].map((word, i) => (
                      <span key={i} className="block text-accent italic">
                        {word}.
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </p>
            <p className="mt-[clamp(10px,2svh,20px)] max-w-[56ch] text-[clamp(16px,1.5vw,18px)] leading-[1.6] text-ink-2">{profile.intro}</p>

            <div className="mt-[clamp(18px,3.5svh,36px)] flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#contact"
                  className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-lime pr-2 pl-6 text-[15px] font-semibold text-on-lime shadow-[0_10px_40px_-10px_var(--lime)] transition-shadow hover:shadow-[0_14px_50px_-8px_var(--lime)]"
                >
                  Let&rsquo;s talk
                  <span className="grid size-8 place-items-center rounded-full bg-on-lime text-lime transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRightIcon className="size-4" />
                  </span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#work"
                  className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-rule-2 px-6 text-[15px] font-medium transition-colors hover:border-ink hover:bg-ink hover:text-bg"
                >
                  See my work
                  <ArrowUpRightIcon className="size-4 rotate-90 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        <div className="hidden lg:block">
          <WorkDeck />
        </div>
      </div>
    </Spotlight>
  );
}
