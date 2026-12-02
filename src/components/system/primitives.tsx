"use client";

import { useState } from "react";
import { FieldLabel, inputCls } from "@/components/studio/step-card";
import { Banner } from "@/components/ui/banner";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Dialog } from "@/components/ui/dialog";
import { IconButton } from "@/components/ui/icon-button";
import { RadioCard, RadioCards, SegmentedControl } from "@/components/ui/radio-cards";
import { TagList } from "@/components/ui/tag-list";
import { cn } from "@/lib/cn";
import { Group, Section, Specimen } from "./section";

const BUTTONS = [
  { variant: "primary", use: "The one main action on a screen" },
  { variant: "secondary", use: "Alternatives next to the main action" },
  { variant: "ghost", use: "Quiet actions: Skip, Cancel" },
  { variant: "tool", use: "Editing tools in the chapter editor" },
] as const;

const BANNERS = [
  { tone: "info", text: "Info: neutral guidance, like where the draft is saved." },
  { tone: "tip", text: "Tip: a hint that makes the result better." },
  { tone: "success", text: "Success: something finished as asked." },
  { tone: "warning", text: "Warning: worth a look, nothing is lost." },
  { tone: "danger", text: "Danger: something failed and needs the user." },
] as const;

const LENGTH_CARDS = [
  { value: "short", label: "Short", hint: "~20 pages" },
  { value: "medium", label: "Medium", hint: "~60 pages" },
  { value: "long", label: "Long", hint: "~200 pages" },
] as const;

const VIEWS = [
  { value: "before", label: "Before" },
  { value: "after", label: "After" },
] as const;

export function PrimitivesSection() {
  const [dialog, setDialog] = useState(false);
  const [length, setLength] = useState<(typeof LENGTH_CARDS)[number]["value"]>("medium");
  const [view, setView] = useState<(typeof VIEWS)[number]["value"]>("after");
  const [density, setDensity] = useState<"cosy" | "compact">("cosy");
  const [chips, setChips] = useState<string[]>(["Busy parents"]);
  const [include, setInclude] = useState(["Weeknight recipes", "A shopping list"]);
  const [leaveOut, setLeaveOut] = useState(["Deep frying"]);
  const toggle = (c: string) => setChips((all) => (all.includes(c) ? all.filter((x) => x !== c) : [...all, c]));

  return (
    <Section
      id="components"
      kicker="Components"
      title="Primitives"
      lead="The building blocks in src/components/ui, rendered live with their real props. Everything here is interactive: hover, focus and press them."
    >
      <Group title="Button" hint="variant × size; sm in toolbars, md by default, lg for the landing page's call to action">
        <div className="flex flex-col gap-3">
          {BUTTONS.map(({ variant, use }) => (
            <div
              key={variant}
              className="grid items-center gap-x-6 gap-y-3 rounded-lg bg-subtle p-4 lg:grid-cols-[13rem_minmax(0,1fr)]"
            >
              <div>
                <p className="text-label-s font-semibold text-ink">{variant}</p>
                <p className="text-caption text-ink-3">{use}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant={variant} size="sm">
                  Small
                </Button>
                <Button variant={variant}>Medium</Button>
                <Button variant={variant} size="lg">
                  Large
                </Button>
                <Button variant={variant} icon="magic-star">
                  With icon
                </Button>
                <Button variant={variant} iconRight="arrow-right">
                  Continue
                </Button>
                <Button variant={variant} disabled>
                  Disabled
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Group>

      <Group title="Icon button" hint="A label is required: it becomes the accessible name and the tooltip">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {(["default", "plain", "dark", "accent"] as const).map((tone) => (
            <Specimen key={tone} label={`tone="${tone}" · sm, md, lg`}>
              <IconButton icon="edit-2" label={`Edit (${tone}, small)`} tone={tone} size="sm" />
              <IconButton icon="edit-2" label={`Edit (${tone}, medium)`} tone={tone} />
              <IconButton icon="edit-2" label={`Edit (${tone}, large)`} tone={tone} size="lg" />
            </Specimen>
          ))}
          <Specimen label="selected · disabled">
            <IconButton icon="book" label="Book (selected)" selected />
            <IconButton icon="book" label="Book (disabled)" disabled />
          </Specimen>
        </div>
      </Group>

      <Group title="Chip" hint="Suggestions that fill a field; selected chips turn black">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <Specimen label='tone="sky" (default) · click to select'>
            {["Busy parents", "Complete beginners", "People over 60"].map((c) => (
              <Chip key={c} icon="profile-2user" selected={chips.includes(c)} onClick={() => toggle(c)}>
                {c}
              </Chip>
            ))}
          </Specimen>
          <Specimen label='tone="white" · selected'>
            <Chip tone="white">Mystery</Chip>
            <Chip tone="white" icon="magic-star">
              Fantasy
            </Chip>
            <Chip tone="white" selected>
              Bedtime story
            </Chip>
          </Specimen>
        </div>
      </Group>

      <Group
        title="Radio cards"
        hint="One choice from a few: Tab reaches the group once, arrow keys move the choice. The highlight slides to the new pick"
      >
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <Specimen label="RadioCards + RadioCard · layoutId, default ring highlight">
            <RadioCards label="Book length" value={length} onValueChange={setLength} className="grid w-full gap-3 sm:grid-cols-3">
              {LENGTH_CARDS.map((o) => (
                <RadioCard
                  key={o.value}
                  value={o.value}
                  layoutId="sys-length-ring"
                  className="rounded-lg border border-line bg-surface p-3 text-left transition-[border-color,box-shadow] duration-base ease-out hover:border-line-strong hover:shadow-card"
                >
                  {(on) => (
                    <>
                      <span className="block text-label font-medium text-ink">{o.label}</span>
                      <span className={on ? "block text-body-s text-ink-success" : "block text-body-s text-ink-3"}>
                        {on ? "Selected" : o.hint}
                      </span>
                    </>
                  )}
                </RadioCard>
              ))}
            </RadioCards>
          </Specimen>
          <Specimen label='SegmentedControl · tone="light" and "dark"'>
            <SegmentedControl
              label="Density"
              options={[
                { value: "cosy", label: "Cosy" },
                { value: "compact", label: "Compact" },
              ]}
              value={density}
              onValueChange={setDensity}
              layoutId="sys-density"
            />
            <SegmentedControl
              label="Compare versions"
              options={VIEWS}
              value={view}
              onValueChange={setView}
              layoutId="sys-compare"
              tone="dark"
            />
          </Specimen>
        </div>
      </Group>

      <Group title="Banner" hint="Tinted block: same-hue border and icon">
        <div className="flex flex-col gap-3">
          {BANNERS.map((b) => (
            <Banner key={b.tone} tone={b.tone}>
              {b.text}
            </Banner>
          ))}
          <Banner
            tone="danger"
            action={
              <Button size="sm" variant="secondary">
                Try again
              </Button>
            }
          >
            With an action: the fix sits right next to the problem.
          </Banner>
        </div>
      </Group>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <Group title="Fields" hint="inputCls and FieldLabel from studio/step-card">
          <div className="flex flex-col gap-5 rounded-lg bg-subtle p-4">
            <div>
              <FieldLabel htmlFor="sys-name">Your name</FieldLabel>
              <input id="sys-name" className={cn(inputCls, "h-12")} placeholder="As it should appear on the cover" />
            </div>
            <div>
              <FieldLabel htmlFor="sys-title" hint="optional">
                Subtitle
              </FieldLabel>
              <input
                id="sys-title"
                className={cn(inputCls, "h-12 font-serif text-book-heading")}
                defaultValue="Healthy meals for busy parents"
              />
            </div>
          </div>
        </Group>

        <Group title="Tag list" hint="Add with the dashed pill, remove with ×">
          <div className="flex flex-col gap-5 rounded-lg bg-subtle p-4">
            <div>
              <FieldLabel id="sys-include">Must include</FieldLabel>
              <TagList
                label="Must include"
                items={include}
                onChange={setInclude}
                tone="mint"
                placeholder="e.g. a shopping list"
              />
            </div>
            <div>
              <FieldLabel id="sys-leave">Leave out</FieldLabel>
              <TagList label="Leave out" items={leaveOut} onChange={setLeaveOut} tone="danger" placeholder="e.g. jargon" />
            </div>
          </div>
        </Group>
      </div>

      <Group title="Dialog" hint="Focus trap, Esc to close, the page dims behind it (bg-overlay)">
        <Specimen label="Dialog with a description and a footer">
          <Button variant="secondary" onClick={() => setDialog(true)}>
            Open dialog
          </Button>
        </Specimen>
        <Dialog
          open={dialog}
          onOpenChange={setDialog}
          title="Start a new book?"
          description="A dialog asks one question. The safe choice is secondary; the main action is primary and on the right."
          footer={
            <>
              <Button variant="secondary" onClick={() => setDialog(false)}>
                Keep this one
              </Button>
              <Button onClick={() => setDialog(false)}>Start a new book</Button>
            </>
          }
        />
      </Group>
    </Section>
  );
}
