/** Store screenshot pixel presets (portrait unless noted). */

export type ScreenshotPreset = {
  id: string;
  label: string;
  width: number;
  height: number;
  group: "iPhone" | "iPad" | "Play";
  note?: string;
  /** Included in “recommended ZIP” one-click pack */
  recommended?: boolean;
};

export const APP_STORE_PRESETS: ScreenshotPreset[] = [
  {
    id: "iphone-69",
    label: "iPhone 6.9\"",
    width: 1320,
    height: 2868,
    group: "iPhone",
    note: "iPhone 16 Pro Max class — often required for new submissions",
    recommended: true,
  },
  {
    id: "iphone-67",
    label: "iPhone 6.7\"",
    width: 1290,
    height: 2796,
    group: "iPhone",
    note: "Widely accepted 6.7″ / 6.9″ portrait slot",
    recommended: true,
  },
  {
    id: "iphone-65-a",
    label: "iPhone 6.5\" (1284)",
    width: 1284,
    height: 2778,
    group: "iPhone",
    note: "6.5″ accepted pair",
  },
  {
    id: "iphone-65-b",
    label: "iPhone 6.5\" (1242)",
    width: 1242,
    height: 2688,
    group: "iPhone",
    note: "Legacy XS Max / 11 Pro Max class",
  },
  {
    id: "iphone-61",
    label: "iPhone 6.1\"",
    width: 1170,
    height: 2532,
    group: "iPhone",
    note: "Common 6.1″ Super Retina",
  },
  {
    id: "iphone-55",
    label: "iPhone 5.5\"",
    width: 1242,
    height: 2208,
    group: "iPhone",
    note: "Legacy Plus if Connect still asks",
  },
  {
    id: "ipad-13",
    label: "iPad 13\"",
    width: 2064,
    height: 2752,
    group: "iPad",
    note: "13″ Pro class — primary iPad upload for many apps",
    recommended: true,
  },
  {
    id: "ipad-129",
    label: "iPad 12.9\"",
    width: 2048,
    height: 2732,
    group: "iPad",
    note: "12.9″ Pro legacy slot",
  },
  {
    id: "ipad-11",
    label: "iPad 11\"",
    width: 1668,
    height: 2388,
    group: "iPad",
    note: "11″ Pro / Air class",
  },
  {
    id: "play-phone",
    label: "Play phone",
    width: 1080,
    height: 1920,
    group: "Play",
    note: "Google Play recommended phone portrait",
    recommended: true,
  },
  {
    id: "play-7",
    label: "Play 7\" tablet",
    width: 1200,
    height: 1920,
    group: "Play",
    note: "Optional 7″ tablet",
  },
  {
    id: "play-10",
    label: "Play 10\" tablet",
    width: 1600,
    height: 2560,
    group: "Play",
    note: "Optional 10″ tablet portrait",
  },
];

export type FitMode = "cover" | "contain";

/**
 * Draw into exact preset size.
 * Always paints an opaque pad first so PNGs have no alpha (Connect rejects alpha).
 */
export function renderToPreset(
  image: CanvasImageSource,
  sourceWidth: number,
  sourceHeight: number,
  preset: ScreenshotPreset,
  fit: FitMode,
  padColor: string,
  landscape = false,
): HTMLCanvasElement {
  const width = landscape ? preset.height : preset.width;
  const height = landscape ? preset.width : preset.height;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported in this browser.");

  // Opaque fill — avoid App Store Connect alpha-channel rejection
  ctx.fillStyle = padColor;
  ctx.fillRect(0, 0, width, height);

  const scale =
    fit === "cover"
      ? Math.max(width / sourceWidth, height / sourceHeight)
      : Math.min(width / sourceWidth, height / sourceHeight);

  const drawW = sourceWidth * scale;
  const drawH = sourceHeight * scale;
  const dx = (width - drawW) / 2;
  const dy = (height - drawH) / 2;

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

export function folderForPreset(preset: ScreenshotPreset): string {
  if (preset.group === "Play") return "play-store";
  return "app-store";
}
