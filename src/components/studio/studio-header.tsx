"use client";

import Link from "next/link";
import { LogoMark } from "@/components/ui/logo";
import type { Draft } from "@/lib/draft";
import { FinishButton } from "./finish";
import { SavedIndicator } from "./saved";
import { StudioStepper } from "./studio-steps";

/** The sticky studio header: home link on phones, the stepper, the save state and (on the Book screen) Finish. */
export function StudioHeader({
  draft,
  onEditDetails,
  onFinish,
}: {
  draft: Draft;
  onEditDetails: () => void;
  onFinish: () => void;
}) {
  return (
    <header className="sticky top-0 z-20 grid grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 sm:grid-cols-[1fr_auto_1fr] sm:py-4 lg:px-6">
      {/* Content scrolls under the header: a blurred backing that fades out keeps the stepper readable. */}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 bg-canvas/55 backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_65%,transparent)]"
      />
      <div>
        <Link
          href="/"
          aria-label="Bindery home"
          className="grid size-10 place-items-center rounded-full bg-surface shadow-soft lg:hidden"
        >
          <LogoMark size={20} />
        </Link>
      </div>
      <div className="justify-self-center">
        <StudioStepper draft={draft} onEditDetails={onEditDetails} />
      </div>
      <div className="flex items-center justify-end gap-3 sm:gap-4">
        <SavedIndicator savedAt={draft.savedAt} visible={!!draft.answers.idea.trim() && draft.savedAt > 0} />
        {draft.phase === "book" && <FinishButton draft={draft} onFinish={onFinish} />}
      </div>
    </header>
  );
}
