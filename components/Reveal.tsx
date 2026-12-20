import type { CSSProperties, ReactNode } from "react";

export default function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const style = {
    "--reveal-delay": Math.round(delay * 1000) + "ms",
    "--reveal-y": y + "px",
  } as CSSProperties;
  return (
    <div data-reveal="" style={style} className={className}>
      {children}
    </div>
  );
}
