export default function Logo({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <span
      role="img"
      aria-label="Alma Pura"
      className={`ink ${className}`}
      style={{ WebkitMaskImage: "url(/img/logo-mask.png)", maskImage: "url(/img/logo-mask.png)", backgroundColor: color, aspectRatio: "630 / 403" }}
    />
  );
}
