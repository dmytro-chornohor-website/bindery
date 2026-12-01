export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-flex h-6 min-w-6 items-center justify-center rounded-[0.375rem] border border-line bg-subtle px-1.5 font-sans text-caption text-ink-3">
      {children}
    </kbd>
  );
}

/** "⌘ ↵" hint next to the main action. Hidden from screen readers: the shortcut is announced on the button. */
export function SubmitHint() {
  return (
    <span className="hidden items-center gap-1 md:inline-flex" aria-hidden>
      <Kbd>⌘</Kbd>
      <Kbd>↵</Kbd>
    </span>
  );
}
