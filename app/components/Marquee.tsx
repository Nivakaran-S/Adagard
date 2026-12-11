import type { ReactNode } from "react";

export default function Marquee({ children, duration = 32 }: { children: ReactNode; duration?: number }) {
  return (
    <div className="marquee" style={{ ["--marquee-duration" as string]: `${duration}s` }}>
      <div className="marquee-track">
        <div className="flex shrink-0 items-center gap-10">{children}</div>
        <div className="flex shrink-0 items-center gap-10" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
