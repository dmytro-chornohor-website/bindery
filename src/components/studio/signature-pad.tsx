"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { color } from "@/design/tokens";

/** The canvas and its pen; null before mount or if the browser refuses a 2D context. */
function pad(canvas: HTMLCanvasElement | null) {
  const ctx = canvas?.getContext("2d");
  return canvas && ctx ? { canvas, ctx } : null;
}

/** Draw a signature with mouse, finger or pen. Exported as a transparent PNG. */
export function SignaturePad({ onSave, onCancel }: { onSave: (dataUrl: string) => void; onCancel: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [empty, setEmpty] = useState(true);

  useEffect(() => {
    const p = pad(ref.current);
    if (!p) return;
    const { canvas: c, ctx } = p;
    const ratio = window.devicePixelRatio || 1;
    c.width = c.offsetWidth * ratio;
    c.height = c.offsetHeight * ratio;
    ctx.scale(ratio, ratio);
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = color.textPrimary;
  }, []);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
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
          const ctx = pad(ref.current)?.ctx;
          if (!ctx) return;
          const p = point(e);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
        }}
        onPointerMove={(e) => {
          if (!drawing.current) return;
          const ctx = pad(ref.current)?.ctx;
          if (!ctx) return;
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
            const p = pad(ref.current);
            p?.ctx.clearRect(0, 0, p.canvas.width, p.canvas.height);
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
            const src = ref.current;
            const out = document.createElement("canvas");
            const ctx = out.getContext("2d");
            if (!src || !ctx) return;
            out.width = 360;
            out.height = Math.round((src.height / src.width) * 360);
            ctx.drawImage(src, 0, 0, out.width, out.height);
            onSave(out.toDataURL("image/png"));
          }}
        >
          Use signature
        </Button>
      </div>
    </div>
  );
}
