import atjConsulting from "@/assets/atj-consulting.webp";
import digieye from "@/assets/digieye.webp";
import rlinks from "@/assets/rlinks.webp";
import type { LogoName } from "@/components/logos";
import type { Figure } from "@/lib/screenshot";

export type Role = {
  company: string;
  /** Where the company name points. The company's own site when it has one, otherwise LinkedIn. */
  href?: string;
  /** Omitted when the employer has no mark worth showing. */
  logo?: LogoName;
  /** A second link when the employer sits under a parent company. */
  parent?: { name: string; href: string; logo?: LogoName };
  title: string;
  /** Rendered in the left rail; keep to the `MM - MM.YYYY` shape for alignment. */
  period: string;
  place: string;
  /** Employment type. Location lives in `place`, on the left rail. */
  employment: string;
  highlights: string[];
  stack: string[];
  /** Shown beside the text: a product shot, or an example of the work when it had no interface. */
  shot?: Figure;
};

/**
 * What fills the time since the last role. A note rather than a `Role`: it sits
 * on the timeline as one line, without a card, and is not counted as a role.
 */
export const current = {
  period: "Since 10.2025",
  note: "Freelancing and working on projects at 1337.",
} as const;

export const experience: Role[] = [
  {
    company: "DIGIEYE",
    href: "https://www.linkedin.com/company/iot-digieye/",
    logo: "digieye",
    parent: { name: "ABA Technology", href: "https://aba.technology/", logo: "aba" },
    title: "Full Stack Developer",
    period: "07 - 10.2025",
    place: "Casablanca",
    employment: "Full-time",
    highlights: [
      "Built a Jupyter-style notebook interface covering cell execution, ordered output and an editing model that holds up over long sessions.",
      "Designed the conversational UI through which users direct and supervise autonomous agents.",
      "Implemented a low-code drag-and-drop application builder.",
      "Contributed to an AI workflow assistant that generates automation processes inside a visual orchestration system, and explains what it built.",
    ],
    stack: ["React", "Vite", "TypeScript", "LangChain", "FastAPI", "TailwindCSS"],
    shot: {
      kind: "screenshot",
      image: digieye,
      cover: { tint: "#2ba6f7", detail: { x: 750, y: 328, w: 388, h: 208 } },
      alt: "The Flowstream visual orchestration canvas: a node graph wiring Odoo, RabbitMQ and Databricks through agent, validation and text-to-SQL steps out to a dashboard, WhatsApp, email and webhooks, with a searchable component palette on the left.",
    },
  },
  {
    company: "RLinks",
    title: "Frontend Developer",
    period: "04 - 06.2025",
    place: "Remote",
    employment: "Freelance",
    highlights: [
      "Built the customer-facing food ordering site from scratch: menu browsing, cart and checkout.",
      "Modelled server state with React Query and client state with Zustand, so order data stayed consistent across the app without prop drilling.",
      "Worked into the restaurant dashboard, fixing bugs and reworking order tracking so staff could follow an order through its whole lifecycle.",
    ],
    stack: ["Next.js", "React", "React Query", "Zustand", "TailwindCSS"],
    shot: {
      kind: "screenshot",
      image: rlinks,
      cover: { tint: "#38adb6", detail: { x: 1317, y: 544, w: 804, h: 386 } },
      alt: "The restaurant dashboard: sidebar navigation for stats, orders, menu, dispatch and users, a row of menu section tiles, and a grid of breakfast dishes with photos and prices in dirhams, alongside controls to add products and options.",
    },
  },
  {
    company: "Outlier",
    href: "https://outlier.ai/",
    logo: "outlier",
    parent: { name: "Scale AI", href: "https://scale.com/", logo: "scale" },
    title: "Full Stack Software Engineer",
    period: "01 - 04.2025",
    place: "Remote",
    employment: "Freelance",
    highlights: [
      "Reviewed and tested AI-generated code, comparing competing implementations for correctness.",
      "Debugged and repaired faulty or incomplete submissions rather than just flagging them.",
      "Stress-tested models to surface edge cases and failure modes.",
    ],
    stack: ["Code review", "Python", "JavaScript", "C++", "Model evaluation"],
    shot: {
      kind: "review",
      review: {
        prompt: "Write chunk(list, n): split a list into groups of n.",
        answers: [
          {
            name: "Answer A",
            rank: "2nd",
            code: ["for (let i = 0; i < list.length; i += n)", "  out.push(list.slice(i, i + n));"],
            key: 0,
          },
          {
            name: "Answer B",
            rank: "1st",
            code: ['if (n < 1) throw new RangeError("n < 1");', "for (let i = 0; i < list.length; i += n)", "  out.push(list.slice(i, i + n));"],
            key: 0,
          },
        ],
        tests: [
          { input: "3 items, n = 2", results: [{ ok: true, text: "correct" }, { ok: true, text: "correct" }] },
          { input: "Empty list", results: [{ ok: true, text: "correct" }, { ok: true, text: "correct" }] },
          { input: "n = 0", results: [{ ok: false, text: "never ends" }, { ok: true, text: "throws" }] },
        ],
        fix: "A gets the size check that B already has.",
      },
      alt: "An example of the review work: one prompt, two AI answers in JavaScript, and three tests run on both. Both answers handle ordinary lists. With a group size of 0, answer A never ends and answer B throws an error, so B ranks first and A is repaired with the missing check.",
    },
  },
  {
    company: "ATJ Consulting",
    href: "https://www.linkedin.com/company/atj-consulting-digital/",
    logo: "atj",
    title: "Full Stack Developer",
    period: "11.2023 - 05.2024",
    place: "Remote",
    employment: "Internship",
    highlights: [
      "Built a bulk WhatsApp messaging platform end to end: contact management, message scheduling, queued delivery through RabbitMQ, real-time status updates and Stripe payments.",
      "Built the backend on Nest.js and the operator interface on React.",
      "Migrated a corporate site off Laravel and PHP onto Vue.js with PayloadCMS.",
      "Built and refined interface components for a mobile playdate scheduling app.",
    ],
    stack: ["Nest.js", "React.js", "Vue.js", "Node.js", "RabbitMQ", "Stripe API", "PayloadCMS", "React Native"],
    shot: {
      kind: "screenshot",
      image: atjConsulting,
      cover: { tint: "#17c1e8", detail: { x: 34, y: 217, w: 234, h: 223 }, zoom: 1.5 },
      alt: "The SwiftBroadcast operator dashboard: contact, message and device counters beside a campaigns panel, with navigation for devices, contacts and campaigns.",
    },
  },
];

/**
 * The span the roles cover, read off the periods rather than restated, so the
 * heading cannot disagree with the entries under it.
 */
const years = experience.flatMap((role) => role.period.match(/\d{4}/g) ?? []).map(Number);
export const roleYears = `${Math.min(...years)}-${Math.max(...years)}`;

/** The role's anchor on the page, so the hero can link to it. */
export const roleId = (company: string) => company.toLowerCase().replace(/[^a-z0-9]+/g, "-");
