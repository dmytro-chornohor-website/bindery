/** A 2D canvas of the given size; browsers can refuse one (e.g. out of memory), so that is an error the user sees. */
function canvas2d(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser couldn't process this image. Try another one.");
  return { canvas, ctx };
}

/** Shrinks an uploaded photo to a small JPEG data URL so it fits in the autosave and the share link. */
export async function shrinkImage(file: File, size = 160, quality = 0.72): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("This file isn't an image we can read."));
      el.src = url;
    });
    const { canvas, ctx } = canvas2d(size, size);
    const s = Math.min(img.width, img.height);
    ctx.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
    return canvas.toDataURL("image/jpeg", quality);
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Uploaded signature: keep aspect ratio, max 360px wide PNG. */
export async function shrinkSignature(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("This file isn't an image we can read."));
      el.src = url;
    });
    const scale = Math.min(1, 360 / img.width);
    const { canvas, ctx } = canvas2d(Math.round(img.width * scale), Math.round(img.height * scale));
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(url);
  }
}
