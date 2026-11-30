import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./icon";

type Tone = "info" | "tip" | "success" | "warning" | "danger";

const tones: Record<Tone, { box: string; icon: string; name: IconName }> = {
  info: { box: "bg-tint-sky border-line-sky", icon: "text-icon-sky", name: "info-circle" },
  tip: { box: "bg-tint-butter border-line-butter", icon: "text-icon-butter", name: "lamp-on" },
  success: { box: "bg-tint-mint border-line-mint", icon: "text-icon-success", name: "timer" },
  warning: { box: "bg-tint-butter border-line-butter", icon: "text-icon-butter", name: "danger" },
  danger: { box: "bg-tint-danger border-line-danger", icon: "text-icon-danger", name: "danger" },
};

interface BannerProps {
  tone?: Tone;
  icon?: IconName;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
  role?: "status" | "alert";
}

/** Tinted block: same-hue stroke + icon (design-system rule). */
export function Banner({ tone = "info", icon, children, action, className, role }: BannerProps) {
  const t = tones[tone];
  return (
    <div role={role} className={cn("flex items-center gap-3 rounded-lg border px-4 py-3 text-body-s text-ink", t.box, className)}>
      <Icon name={icon ?? t.name} size={20} className={t.icon} />
      <div className="min-w-0 flex-1">{children}</div>
      {action}
    </div>
  );
}
