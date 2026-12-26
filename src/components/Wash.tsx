/**
 * The colour behind a role's visual, fading into the card. Masked toward the
 * text on wide screens, so the wash has no edge there.
 */
export function Wash({ tint }: { tint: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 lg:[mask-image:linear-gradient(to_right,transparent,black_60%)]"
      style={{
        background: `radial-gradient(130% 100% at 100% 0%, color-mix(in oklab, ${tint} 68%, var(--surface)), color-mix(in oklab, ${tint} 20%, var(--surface)) 62%, var(--surface))`,
      }}
    />
  );
}
