import type { Palette } from "@/lib/data";

/** Generative, image-free artwork used as project visuals. */
export default function Art({
  palette,
  shape,
  className = "",
}: {
  palette: Palette;
  shape: "orb" | "ring" | "grid" | "blob" | "arch";
  className?: string;
}) {
  const { bg, a, b, c } = palette;
  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 80% at 20% 10%, ${b} 0%, transparent 60%),
          radial-gradient(90% 70% at 90% 100%, ${a}55 0%, transparent 60%), ${bg}`,
      }}
    >
      {shape === "orb" && (
        <div
          className="absolute left-1/2 top-1/2 aspect-square w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${c}, ${a} 35%, ${b} 75%, ${bg})`,
            boxShadow: `0 0 120px 20px ${a}55`,
          }}
        />
      )}
      {shape === "ring" && (
        <div className="absolute inset-0 flex items-center justify-center">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="absolute aspect-square rounded-full border"
              style={{
                width: `${30 + i * 16}%`,
                borderColor: i % 2 ? b : a,
                borderWidth: 2 + i,
                animation: `spin ${14 + i * 6}s linear infinite ${i % 2 ? "reverse" : ""}`,
                borderStyle: i === 2 ? "dashed" : "solid",
              }}
            />
          ))}
          <div className="aspect-square w-[18%] rounded-full" style={{ background: c }} />
        </div>
      )}
      {shape === "grid" && (
        <div className="absolute inset-0" style={{ perspective: "600px" }}>
          <div
            className="absolute inset-x-[-50%] bottom-[-20%] h-[90%]"
            style={{
              transform: "rotateX(62deg)",
              backgroundImage: `linear-gradient(${a}88 1px, transparent 1px), linear-gradient(90deg, ${a}88 1px, transparent 1px)`,
              backgroundSize: "48px 48px",
              animation: "gridmove 3s linear infinite",
            }}
          />
          <div
            className="absolute left-1/2 top-[22%] aspect-square w-[28%] -translate-x-1/2 rounded-full"
            style={{ background: `linear-gradient(${c}, ${a})`, boxShadow: `0 0 80px ${a}` }}
          />
        </div>
      )}
      {shape === "blob" && (
        <div
          className="absolute left-1/2 top-1/2 aspect-square w-[60%] -translate-x-1/2 -translate-y-1/2"
          style={{
            background: `linear-gradient(135deg, ${a}, ${c} 50%, ${b})`,
            animation: "morph 9s ease-in-out infinite",
            filter: "blur(0.5px)",
          }}
        />
      )}
      {shape === "arch" && (
        <div className="absolute inset-0 flex items-end justify-center gap-[4%] px-[10%]">
          {[0.55, 0.8, 0.65].map((h, i) => (
            <div
              key={i}
              className="w-1/4 rounded-t-full"
              style={{
                height: `${h * 100}%`,
                background: i === 1 ? `linear-gradient(${a}, ${b})` : `linear-gradient(${c}22, ${b})`,
                border: `1px solid ${c}33`,
              }}
            />
          ))}
        </div>
      )}
      <div
        className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
