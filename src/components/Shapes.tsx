/** Background shapes drawn from the curves and leaves in the Bibloom logo. Decorative only. */
export function Swoop({ className = "", a = "var(--color-orange)", b = "var(--color-amber)" }: { className?: string; a?: string; b?: string }) {
  return (
    <svg viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <path className="grow" style={{ transformOrigin: "30% 100%" }} fill={a} d="M0 620C110 330 400 60 1000 40 760 170 480 330 330 620Z" />
      <path className="grow" style={{ transformOrigin: "80% 100%", animationDelay: ".12s" }} fill={b} d="M372 620C520 350 760 190 1000 84V620Z" />
    </svg>
  );
}
export function Leaves({ className = "", a = "var(--color-orange)", b = "var(--color-amber)" }: { className?: string; a?: string; b?: string }) {
  return (
    <svg viewBox="0 0 330 190" aria-hidden="true" className={className}>
      <path className="sprout" style={{ transformOrigin: "100% 100%", animationDelay: ".55s" }} fill={b} d="M102 186C32 180 4 130 1 77c64-1 104 34 101 109Z" />
      <path className="sprout" style={{ transformOrigin: "0% 100%", animationDelay: ".4s" }} fill={a} d="M118 182C104 72 190 0 324 1c-6 110-60 184-180 176 25-45 57-84 103-117-54 28-94 70-129 122Z" />
    </svg>
  );
}
/** One leaf, used as a marker. */
export const Leaf = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}><path fill="currentColor" d="M2 22C1 9 10 1 22 1c0 13-7 21-17 20 3-5 6-8 10-11C9 13 5 17 2 22Z" /></svg>
);
