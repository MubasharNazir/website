/**
 * Iqra wordmark: "IQRA." in spaced serif capitals with an amber full stop,
 * a hairline divider, and a two-line tagline. On small screens the divider
 * and tagline are hidden so the mark stays compact.
 * app/icon.svg (the favicon) is the matching "I." monogram.
 */
export default function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span
      className={`flex items-center gap-3.5 ${inverted ? "text-cream" : "text-pine-dark"}`}
    >
      <span className="font-display text-[1.65rem] font-medium leading-none tracking-[0.2em]">
        IQRA<span className="-ml-[0.15em] text-amber">.</span>
      </span>
      <span aria-hidden="true" className="hidden h-7 w-px bg-current opacity-25 sm:block" />
      <span
        className={`hidden font-body text-[0.58rem] font-semibold uppercase leading-[1.6] tracking-[0.24em] sm:block ${
          inverted ? "text-cream/65" : "text-ink-soft"
        }`}
      >
        Pharmacist
        <br />
        &amp; Marketing
      </span>
    </span>
  );
}
