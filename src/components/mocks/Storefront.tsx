import type { CSSProperties, ReactNode } from "react";

/** Wraps an illustration so screen readers get one description and not every label in it. */
export function Mock({ label, children, className = "", style }: { label: string; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div role="img" aria-label={label} className={`mk ${className}`} style={style}>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}
export const Monitor = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`dv-mon ${className}`}><div className="scr">{children}</div><div className="neck" /><div className="foot" /></div>
);
export const Phone = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`dv-ph ${className}`}><div className="bz">{children}</div></div>
);
