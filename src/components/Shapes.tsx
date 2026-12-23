/** Shapes drawn from the leaves in the Bibloom logo. Decorative only, so hidden from screen readers. */
const PETAL = "M0 0C-118-96-150-300 26-488 158-352 142-128 0 0Z";

/** The Bibloom flower: logo leaves set in a circle. It opens once, then turns a little as the page scrolls. */
export const Bloom = ({ className = "", colors = ["var(--color-orange)", "var(--color-amber)"], still }: { className?: string; colors?: string[]; still?: boolean }) => (
  <svg viewBox="-500 -500 1000 1000" aria-hidden="true" className={`pointer-events-none ${className}`}>
    <g className="bloom-turn">
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 45})`}><path d={PETAL} fill={colors[i % colors.length]} className={still ? undefined : "petal"} style={{ animationDelay: `${i * 60}ms` }} /></g>
      ))}
    </g>
  </svg>
);

/** The two leaves from the top of the logo. */
export const Sprig = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 330 190" aria-hidden="true" className={className}>
    <path fill="var(--color-amber)" d="M102 186C32 180 4 130 1 77c64-1 104 34 101 109Z" />
    <path fill="var(--color-orange)" d="M118 182C104 72 190 0 324 1c-6 110-60 184-180 176 25-45 57-84 103-117-54 28-94 70-129 122Z" />
  </svg>
);

/** Build, Run, Grow: the same plant at three ages, all standing on one ground line. */
const leaf = (x: number, y: number, r: number, s: number, c: string) => <path key={`${x}${y}${r}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill={`var(--color-${c})`} d={PETAL} />;
export function Plant({ stage, className = "" }: { stage: 0 | 1 | 2; className?: string }) {
  const top = [150, 92, 84][stage];
  return (
    <svg viewBox="0 0 220 220" aria-hidden="true" className={className}>
      <path d={`M110 220V${top}`} stroke="var(--color-brown)" strokeWidth="6" />
      {stage === 0 && [leaf(110, 154, -52, .13, "amber"), leaf(110, 154, 48, .17, "orange")]}
      {stage === 1 && [leaf(110, 188, -58, .14, "orange"), leaf(110, 168, 56, .14, "amber"), leaf(110, 134, -48, .16, "amber"), leaf(110, 112, 46, .17, "orange"), leaf(110, 96, -4, .17, "amber")]}
      {stage === 2 && [leaf(110, 196, -60, .13, "amber"), leaf(110, 184, 58, .13, "orange"), ...Array.from({ length: 8 }, (_, i) => leaf(110, 84, i * 45, .165, i % 2 ? "amber" : "orange"))]}
      {stage === 2 && <circle cx="110" cy="84" r="13" fill="var(--color-brown)" />}
    </svg>
  );
}
