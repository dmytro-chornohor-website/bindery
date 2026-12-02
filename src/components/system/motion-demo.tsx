"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Code } from "./section";

/**
 * Each dot crosses its track with one duration token and our ease-out curve.
 * Reduced motion: globals.css cuts every transition to ~0 ms, so the dots jump instead of gliding.
 */
export function MotionDemo({
  durations,
  easings,
}: {
  durations: { name: string; value: string }[];
  easings: { name: string; value: string }[];
}) {
  const [moved, setMoved] = useState(false);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-lg bg-subtle p-4 sm:p-6">
        {durations.map((d) => (
          <div key={d.name} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-4">
            <div>
              <p className="text-label-s font-semibold text-ink">duration-{d.name}</p>
              <Code>{d.value}</Code>
            </div>
            <div className="h-8 rounded-full bg-surface p-1">
              <div
                className="h-6 w-[calc(100%-1.5rem)] transition-transform"
                style={{
                  transform: moved ? "translateX(100%)" : "none",
                  transitionDuration: `var(--dur-${d.name})`,
                  transitionTimingFunction: "var(--ease-out)",
                }}
              >
                <span aria-hidden className="block size-6 rounded-full bg-accent" />
              </div>
            </div>
          </div>
        ))}
        <Button
          variant="secondary"
          size="sm"
          icon={moved ? "arrow-left" : "arrow-right"}
          onClick={() => setMoved((m) => !m)}
          className="self-start"
        >
          {moved ? "Back" : "Play"}
        </Button>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {easings.map((e) => (
          <li key={e.name} className="flex flex-col gap-1 rounded-lg border border-line-subtle p-4">
            <p className="text-label-s font-semibold text-ink">{e.name}</p>
            <Code>{e.value}</Code>
            <p className="text-body-s text-ink-3">
              {e.name === "ease-out"
                ? "Default for everything that enters or responds: quick start, soft landing."
                : "For motion that travels or loops. Defined, not used by a component yet."}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
