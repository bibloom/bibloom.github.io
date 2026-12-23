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

const Note = ({ x, y, w, text }: { x: number; y: number; w: number; text: string }) => (
  <g className="note" transform={`translate(${x} ${y})`}>
    <rect width={w} height="44" fill="var(--color-brown)" style={{ clipPath: "inset(0 round 0 15px 0 15px)" }} />
    <path transform="translate(20 33) rotate(38) scale(.05)" d={PETAL} fill="var(--color-amber)" />
    <text x="42" y="29" fill="#fff" fontSize="19" fontWeight="600">{text}</text>
  </g>
);
/** A drawn example of an audit: an ordinary product page with three notes on it. Not a real store. */
export const AuditArt = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 500 330" role="img" aria-label="Example of an audit: a product page with notes reading slow photo, button hard to spot and no delivery info" className={className}>
    <rect x="92" y="14" width="316" height="306" rx="22" fill="#fff" />
    <path d="M116 56h60M300 56h22M336 56h22M372 56h14" stroke="var(--color-line)" strokeWidth="9" strokeLinecap="round" />
    <path d="M116 86h134v158H116Z" fill="#ffe3c2" />
    <g transform="translate(183 206)">{[-46, 0, 46].map((r) => <path key={r} transform={`rotate(${r}) scale(.17)`} d={PETAL} fill={r ? "var(--color-amber)" : "var(--color-orange)"} />)}<path d="M-25-8h50l-7 38h-36Z" fill="var(--color-brown)" /></g>
    <path d="M272 98h108M272 122h72" stroke="var(--color-brown)" strokeWidth="11" strokeLinecap="round" />
    <path d="M272 152h100M272 170h84" stroke="var(--color-line)" strokeWidth="8" strokeLinecap="round" />
    <rect x="268" y="196" width="116" height="36" rx="5" fill="#f7ece4" />
    <path d="M116 272h230M116 294h176" stroke="var(--color-line)" strokeWidth="8" strokeLinecap="round" />
    <Note x={8} y={100} w={162} text="Slow photo" />
    <Note x={262} y={208} w={232} text="Button hard to spot" />
    <Note x={26} y={262} w={206} text="No delivery info" />
  </svg>
);

/** Commission, drawn: the client keeps the flower and one petal comes away. */
export const ShareArt = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 500 330" role="img" aria-label="A flower with one petal lifting away" className={className}>
    <g transform="translate(222 172)">
      {Array.from({ length: 9 }, (_, i) => i).filter((i) => i !== 1).map((i) => <path key={i} transform={`rotate(${i * 40 + 12}) scale(.315 .325)`} d={PETAL} fill={i % 2 ? "#ffe3c2" : "#fff"} />)}
      <circle r="21" fill="var(--color-brown)" />
      <g className="share"><path transform="translate(80 -58) rotate(56) scale(.315 .325)" d={PETAL} fill="var(--color-brown)" /></g>
    </g>
  </svg>
);

/** A rating out of five, drawn as stars. The number beside it carries the meaning for screen readers. */
export const FiveStars = ({ className = "", color = "currentColor" }: { className?: string; color?: string }) => (
  <svg viewBox="0 0 136 24" aria-hidden="true" className={className}>
    {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${i * 28} 0)`} fill={color} stroke={color} strokeWidth="1.5" strokeLinejoin="round" d="M12 1.6l3.2 6.6 7.2 1-5.2 5 1.3 7.2-6.5-3.4-6.5 3.4 1.3-7.2-5.2-5 7.2-1Z" />)}
  </svg>
);
