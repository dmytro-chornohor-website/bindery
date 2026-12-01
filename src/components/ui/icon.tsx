import { cn } from "@/lib/cn";
import { ICON_PATHS, type IconName } from "@/design/icons";

export type { IconName };

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
  /** Lighter back layer, used inside buttons and chips (18% on light, 30% on dark). */
  soft?: "light" | "dark";
  label?: string;
}

/** Vuesax Bulk icon. Colour comes from `currentColor`. Paths are static strings from our own icon file. */
export function Icon({ name, size = 20, className, soft, label }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      // rem, so icons grow with the root size on large screens (globals.css → html font-size)
      style={{ width: `${size / 16}rem`, height: `${size / 16}rem` }}
      className={cn("shrink-0", soft === "light" && "icon-soft", soft === "dark" && "icon-soft-dark", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      dangerouslySetInnerHTML={{ __html: ICON_PATHS[name] }}
    />
  );
}
