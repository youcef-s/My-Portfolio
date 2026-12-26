import { CheckIcon, CloseIcon } from "./icons";

type Answer = {
  name: string;
  rank: string;
  /** Only the lines the comparison turns on. */
  code: string[];
  /** Zero-based index of the line that decides it. */
  key: number;
};

export type AnswerReview = {
  prompt: string;
  /** The better answer is the one ranked first. */
  answers: [Answer, Answer];
  /** The same inputs run against both answers, in the order the answers appear. */
  tests: { input: string; results: [Result, Result] }[];
  /** What was changed in the weaker answer. */
  fix: string;
};

type Result = { ok: boolean; text: string };

const panel = "rounded-[12px] border bg-bg/90 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.9)]";
const label = "font-medium text-ink-3";

function Outcome({ ok, text }: Result) {
  const Icon = ok ? CheckIcon : CloseIcon;
  return (
    <span className={`inline-flex items-center gap-[0.4em] ${ok ? "text-ok" : "text-bad"}`}>
      <Icon className="size-[1em] shrink-0" />
      {text}
    </span>
  );
}

/**
 * One review task from start to finish: a prompt, two AI answers, the same
 * tests run on both, and the repair. For a role whose output was judgement, so
 * there is no interface of its own to show. Drawn in the site's type and colour
 * to read as an illustration, never as a captured screen.
 *
 * Sized by its container, so the card and the enlarged view share one drawing.
 */
export function AnswerReview({ review }: { review: AnswerReview }) {
  return (
    <div className="@container w-full">
      <div className="grid gap-2 text-[clamp(11.5px,3.2cqw,15px)] leading-[1.45] @min-[700px]:gap-3">
        <div className={`${panel} w-fit max-w-[90%] justify-self-end border-white/10 px-[1em] py-[0.65em] text-ink`}>
          <span className={`${label} block`}>Prompt</span>
          {review.prompt}
        </div>

        <div className="grid gap-2 @min-[700px]:grid-cols-2 @min-[700px]:gap-3">
          {review.answers.map((answer, i) => {
            const best = answer.rank === "1st";
            return (
              <div key={answer.name} className={`${panel} overflow-hidden ${best ? "border-lime/60" : "border-white/10"}`}>
                <div className="flex items-center justify-between px-[1em] pt-[0.6em]">
                  <span className="font-medium text-ink">{answer.name}</span>
                  <span
                    className={`rounded-full px-[0.7em] py-[0.1em] font-medium ${best ? "bg-lime text-on-lime" : "bg-white/10 text-ink-2"}`}
                  >
                    {answer.rank}
                  </span>
                </div>
                <pre className="overflow-hidden py-[0.6em] font-mono text-[clamp(9.5px,3.5cqw,14px)] leading-[1.6] @min-[700px]:text-[clamp(10px,1.55cqw,14px)]">
                  {answer.code.map((line, n) => (
                    <span
                      key={n}
                      className={`block px-[1.1em] ${
                        n !== answer.key
                          ? "text-ink-2"
                          : review.tests.every((test) => test.results[i].ok)
                            ? "bg-ok/10 text-ink shadow-[inset_2px_0_0_var(--ok)]"
                            : "bg-bad/10 text-ink shadow-[inset_2px_0_0_var(--bad)]"
                      }`}
                    >
                      {line}
                    </span>
                  ))}
                </pre>
              </div>
            );
          })}
        </div>

        <div className={`${panel} border-white/10 px-[1em] py-[0.7em]`}>
          <div className="grid grid-cols-[1fr_auto_auto] gap-x-[1.4em] gap-y-[0.35em]">
            <span className={label}>Tests</span>
            {review.answers.map((answer) => (
              <span key={answer.name} className={label}>
                {answer.name}
              </span>
            ))}
            {review.tests.map((test) => (
              <div key={test.input} className="contents">
                <span className="text-ink-2">{test.input}</span>
                {test.results.map((result, i) => (
                  <Outcome key={i} {...result} />
                ))}
              </div>
            ))}
          </div>
          <p className="mt-[0.7em] border-t border-white/10 pt-[0.6em] pr-9 text-ink">
            <span className={label}>Fix</span> {review.fix}
          </p>
        </div>
      </div>
    </div>
  );
}
