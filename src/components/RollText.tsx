// Hover "roll" effect: text slides up to reveal a duplicate.
export default function RollText({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span className={`group/roll relative inline-flex overflow-hidden ${className}`}>
      <span className="flex">
        {children.split("").map((c, i) => (
          <span
            key={i}
            className="inline-block transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover/roll:-translate-y-full"
            style={{ transitionDelay: `${i * 18}ms` }}
          >
            {c === " " ? " " : c}
          </span>
        ))}
      </span>
      <span className="absolute left-0 top-0 flex" aria-hidden>
        {children.split("").map((c, i) => (
          <span
            key={i}
            className="inline-block translate-y-full transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover/roll:translate-y-0"
            style={{ transitionDelay: `${i * 18}ms` }}
          >
            {c === " " ? " " : c}
          </span>
        ))}
      </span>
    </span>
  );
}
