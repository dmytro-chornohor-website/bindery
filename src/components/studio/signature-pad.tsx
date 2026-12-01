"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { color } from "@/design/tokens";

/** Draw a signature with mouse, finger or pen. Exported as a transparent PNG. */
export function SignaturePad({ onSave, onCancel }: { onSave: (dataUrl: string) => void; onCancel: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [empty, setEmpty] = useState(true);

  useEffect(() => {
    const c = ref.current!;
    const ratio = window.devicePixelRatio || 1;
    c.width = c.offsetWidth * ratio;
    c.height = c.offsetHeight * ratio;
    const ctx = c.getContext("2d")!;
    ctx.scale(ratio, ratio);
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = color.textPrimary;
  }, []);

  const point = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <div>
      <canvas
        ref={ref}
        aria-label="Signature drawing area"
        className="h-[11.25rem] w-full touch-none rounded-lg border border-dashed border-line-strong bg-subtle"
        onPointerDown={(e) => {
          drawing.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          const ctx = ref.current!.getContext("2d")!;
          const p = point(e);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
        }}
        onPointerMove={(e) => {
          if (!drawing.current) return;
          const ctx = ref.current!.getContext("2d")!;
          const p = point(e);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
          setEmpty(false);
        }}
        onPointerUp={() => (drawing.current = false)}
      />
      <p className="mt-2 text-caption text-ink-3">Sign with your mouse, finger or pen.</p>
      <div className="mt-6 flex justify-end gap-3">
        <Button
          variant="ghost"
          onClick={() => {
            const c = ref.current!;
            c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
            setEmpty(true);
          }}
        >
          Clear
        </Button>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          disabled={empty}
          onClick={() => {
            // Downscale so the signature stays small enough for the share link.
            const src = ref.current!;
            const out = document.createElement("canvas");
            out.width = 360;
            out.height = Math.round((src.height / src.width) * 360);
            out.getContext("2d")!.drawImage(src, 0, 0, out.width, out.height);
            onSave(out.toDataURL("image/png"));
          }}
        >
          Use signature
        </Button>
      </div>
    </div>
  );
}
