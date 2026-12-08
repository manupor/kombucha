import type { CSSProperties } from "react";

export default function Ink({ name, className = "", style, ink = "#FBF8F1" }: { name: string; className?: string; style?: CSSProperties; ink?: string }) {
  const url = `url(/img/ink-${name}.png)`;
  return (
    <span aria-hidden className={`block overflow-hidden rounded-full bg-current shadow-[0_12px_24px_-12px_rgba(27,26,22,0.45)] ${className}`} style={style}>
      <span className="ink h-full w-full scale-110" style={{ WebkitMaskImage: url, maskImage: url, WebkitMaskSize: "cover", maskSize: "cover", backgroundColor: ink }} />
    </span>
  );
}
