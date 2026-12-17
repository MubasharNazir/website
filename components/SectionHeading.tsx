export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p
          className={`inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-pine ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-6 bg-amber" />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 font-display text-4xl font-normal tracking-[-0.015em] text-pine-dark sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 font-body text-lg leading-relaxed text-ink-soft">
          {description}
        </p>
      )}
    </div>
  );
}
