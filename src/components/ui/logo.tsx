import { cn } from "@/lib/cn";

/** Bindery mark: a "B" whose stem runs past the bowls, like the spine of a bound book. */
export function LogoMark({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      style={{ width: `${size / 16}rem`, height: `${size / 16}rem` }}
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M6 1.5h3v2.25h3.9c3.06 0 5.1 1.73 5.1 4.32 0 1.6-.83 2.88-2.18 3.5 1.82.55 2.98 2.03 2.98 3.95 0 2.92-2.26 4.73-5.6 4.73H9v2.25H6V1.5Zm3 5.1v4.03h3.62c1.32 0 2.18-.8 2.18-2.02 0-1.22-.86-2.01-2.18-2.01H9Zm0 6.68v4.17h4.04c1.48 0 2.44-.82 2.44-2.08 0-1.27-.96-2.09-2.44-2.09H9Z"
      />
    </svg>
  );
}

export function Lockup({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-ink", className)}>
      <LogoMark size={24} />
      <span className="text-[1.1875rem] font-bold leading-6 tracking-[-0.02em]">Bindery</span>
    </span>
  );
}
