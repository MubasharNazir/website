/**
 * Marks copy the site owner still needs to fill in. Deliberately quiet:
 * it inherits the surrounding colour and shows a dotted underline, so it's
 * easy to spot when editing without overpowering the design.
 */
export default function Placeholder({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span
      title="Placeholder — replace with real content"
      className="italic opacity-70 underline decoration-dotted decoration-1 underline-offset-4"
    >
      {children}
    </span>
  );
}
