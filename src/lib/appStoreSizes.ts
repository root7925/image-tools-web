/** Common App Store Connect screenshot pixel sizes (portrait). */
export type ScreenshotPreset = {
  id: string;
  label: string;
  width: number;
  height: number;
  group: "iPhone" | "iPad";
  note?: string;
};

export const APP_STORE_PRESETS: ScreenshotPreset[] = [
  {
    id: "iphone-67",
    label: "iPhone 6.7\"",
    width: 1290,
    height: 2796,
    group: "iPhone",
    note: "Common 6.7″ portrait slot",
  },
  {
    id: "iphone-65",
    label: "iPhone 6.5\"",
    width: 1284,
    height: 2778,
    group: "iPhone",
    note: "6.5″ / older Max class",
  },
  {
    id: "iphone-61",
    label: "iPhone 6.1\"",
    width: 1179,
    height: 2556,
    group: "iPhone",
    note: "Many 6.1″ Super Retina slots",
  },
  {
    id: "iphone-55",
    label: "iPhone 5.5\"",
    width: 1242,
    height: 2208,
    group: "iPhone",
    note: "Legacy 5.5″ if Connect still asks",
  },
  {
    id: "ipad-129",
    label: "iPad 12.9\"",
    width: 2048,
    height: 2732,
    group: "iPad",
    note: "12.9″ portrait",
  },
  {
    id: "ipad-13",
    label: "iPad 13\"",
    width: 2064,
    height: 2752,
    group: "iPad",
    note: "13″ class portrait",
  },
];

export type FitMode = "cover" | "contain";

/**
 * Draw `image` into a canvas of exact preset size.
 * - cover: fill frame, crop overflow (centered)
 * - contain: fit inside, pad with `padColor`
 */
export function renderToPreset(
  image: CanvasImageSource,
  sourceWidth: number,
  sourceHeight: number,
  preset: ScreenshotPreset,
  fit: FitMode,
  padColor: string,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = preset.width;
  canvas.height = preset.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported in this browser.");

  ctx.fillStyle = padColor;
  ctx.fillRect(0, 0, preset.width, preset.height);

  const scale =
    fit === "cover"
      ? Math.max(preset.width / sourceWidth, preset.height / sourceHeight)
      : Math.min(preset.width / sourceWidth, preset.height / sourceHeight);

  const drawW = sourceWidth * scale;
  const drawH = sourceHeight * scale;
  const dx = (preset.width - drawW) / 2;
  const dy = (preset.height - drawH) / 2;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, dx, dy, drawW, drawH);

  return canvas;
}

export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read that image."));
    };
    img.src = url;
  });
}

export function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Failed to encode PNG."));
      },
      "image/png",
      1,
    );
  });
}
