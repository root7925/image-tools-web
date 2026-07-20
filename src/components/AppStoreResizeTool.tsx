"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import JSZip from "jszip";
import {
  APP_STORE_PRESETS,
  canvasToPngBlob,
  folderForPreset,
  loadImageFromFile,
  renderToPreset,
  type FitMode,
  type ScreenshotPreset,
} from "@/lib/appStoreSizes";

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function AppStoreResizeTool() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [presetId, setPresetId] = useState("iphone-69");
  const [fit, setFit] = useState<FitMode>("cover");
  const [padColor, setPadColor] = useState("#000000");
  const [landscape, setLandscape] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [status, setStatus] = useState<"idle" | "working" | "done" | "error">(
    "idle",
  );
  const [message, setMessage] = useState(
    "Drop a PNG/JPG — resize one size, or ZIP every recommended store size.",
  );
  const [sourceLabel, setSourceLabel] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultName, setResultName] = useState("app-store-screenshot.png");
  const [hasFile, setHasFile] = useState(false);
  const fileRef = useRef<File | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  const preset = useMemo(
    () =>
      APP_STORE_PRESETS.find((p) => p.id === presetId) ?? APP_STORE_PRESETS[0],
    [presetId],
  );

  const resetPreview = useCallback(() => {
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setResultBlob(null);
  }, []);

  const runZip = useCallback(
    async (mode: "recommended" | "all") => {
      const file = fileRef.current;
      let img = imageRef.current;
      if (!file) {
        setMessage("Drop a screenshot first, then export ZIP.");
        setStatus("error");
        return;
      }

      setStatus("working");
      setMessage(
        mode === "recommended"
          ? "Building recommended ZIP (iPhone + iPad + Play)…"
          : "Building ZIP of every preset…",
      );

      try {
        if (!img) {
          img = await loadImageFromFile(file);
          imageRef.current = img;
        }

        const list =
          mode === "recommended"
            ? APP_STORE_PRESETS.filter((p) => p.recommended)
            : APP_STORE_PRESETS;

        const zip = new JSZip();
        const base = file.name.replace(/\.[^.]+$/, "") || "screenshot";

        for (const p of list) {
          const canvas = renderToPreset(
            img,
            img.naturalWidth,
            img.naturalHeight,
            p,
            fit,
            padColor,
            landscape,
          );
          const blob = await canvasToPngBlob(canvas);
          const w = landscape ? p.height : p.width;
          const h = landscape ? p.width : p.height;
          const folder = folderForPreset(p);
          zip.file(`${folder}/${p.id}-${w}x${h}.png`, blob);
          zip.file(`${base}-${p.id}-${w}x${h}.png`, blob);
        }

        zip.file(
          "README.txt",
          [
            "Clearframe — store screenshot pack",
            "All PNGs are opaque (no alpha) at exact pixels.",
            "Apple: often upload largest iPhone + iPad slots only; Connect scales down.",
            "Folders: app-store/ and play-store/",
            "",
            `Fit: ${fit} · Landscape: ${landscape} · Pad: ${padColor}`,
          ].join("\n"),
        );

        const zipBlob = await zip.generateAsync({ type: "blob" });
        const zipName = `${base}-store-screenshots.zip`;
        downloadBlob(zipBlob, zipName);
        setStatus("done");
        setMessage(`Downloaded ${zipName} — ${list.length} sizes, local only.`);
      } catch (err) {
        console.error(err);
        setStatus("error");
        setMessage(
          err instanceof Error ? err.message : "ZIP export failed.",
        );
      }
    },
    [fit, landscape, padColor],
  );

  const runSingle = useCallback(
    async (
      file: File,
      nextPreset: ScreenshotPreset,
      nextFit: FitMode,
      nextLandscape: boolean,
    ) => {
      resetPreview();
      setStatus("working");
      const { w, h } = {
        w: nextLandscape ? nextPreset.height : nextPreset.width,
        h: nextLandscape ? nextPreset.width : nextPreset.height,
      };
      setMessage(`Resizing to ${w}×${h}…`);
      fileRef.current = file;
      setHasFile(true);

      try {
        if (!file.type.startsWith("image/")) {
          throw new Error("Please choose a PNG or JPG screenshot.");
        }

        const img = await loadImageFromFile(file);
        imageRef.current = img;
        const canvas = renderToPreset(
          img,
          img.naturalWidth,
          img.naturalHeight,
          nextPreset,
          nextFit,
          padColor,
          nextLandscape,
        );
        const blob = await canvasToPngBlob(canvas);
        const url = URL.createObjectURL(blob);
        const base = file.name.replace(/\.[^.]+$/, "") || "screenshot";
        const name = `${base}-${w}x${h}.png`;

        setSourceLabel(
          `${img.naturalWidth}×${img.naturalHeight} → ${w}×${h} (opaque PNG)`,
        );
        setResultBlob(blob);
        setResultName(name);
        setPreviewUrl(url);
        setStatus("done");
        setMessage("Exact pixels ready — nothing uploaded.");
      } catch (err) {
        console.error(err);
        setStatus("error");
        setMessage(
          err instanceof Error ? err.message : "Resize failed. Try another PNG.",
        );
      }
    },
    [padColor, resetPreview],
  );

  const runZip = useCallback(
    async (mode: "recommended" | "all") => {
      const file = fileRef.current;
      let img = imageRef.current;
      if (!file) {
        setMessage("Drop a screenshot first, then export ZIP.");
        setStatus("error");
        return;
      }

      setStatus("working");
      setMessage(
        mode === "recommended"
          ? "Building recommended ZIP (iPhone + iPad + Play)…"
          : "Building ZIP of every preset…",
      );

      try {
        if (!img) {
          img = await loadImageFromFile(file);
          imageRef.current = img;
        }

        const list =
          mode === "recommended"
            ? APP_STORE_PRESETS.filter((p) => p.recommended)
            : APP_STORE_PRESETS;

        const zip = new JSZip();
        const base = file.name.replace(/\.[^.]+$/, "") || "screenshot";

        for (const p of list) {
          const canvas = renderToPreset(
            img,
            img.naturalWidth,
            img.naturalHeight,
            p,
            fit,
            padColor,
            landscape,
          );
          const blob = await canvasToPngBlob(canvas);
          const { w, h } = outSize(p);
          const folder = folderForPreset(p);
          zip.file(
            `${folder}/${p.id}-${w}x${h}.png`,
            blob,
          );
          // Also keep a flat name for quick drag into Connect
          zip.file(`${base}-${p.id}-${w}x${h}.png`, blob);
        }

        // Tiny readme inside zip
        zip.file(
          "README.txt",
          [
            "Clearframe — store screenshot pack",
            "All PNGs are opaque (no alpha) at exact pixels.",
            "Apple: often upload largest iPhone + iPad slots only; Connect scales down.",
            "Folders: app-store/ and play-store/",
            "",
            `Fit: ${fit} · Landscape: ${landscape} · Pad: ${padColor}`,
          ].join("\n"),
        );

        const zipBlob = await zip.generateAsync({ type: "blob" });
        const zipName = `${base}-store-screenshots.zip`;
        downloadBlob(zipBlob, zipName);
        setStatus("done");
        setMessage(`Downloaded ${zipName} — ${list.length} sizes, local only.`);
      } catch (err) {
        console.error(err);
        setStatus("error");
        setMessage(
          err instanceof Error ? err.message : "ZIP export failed.",
        );
      }
    },
    [fit, landscape, padColor],
  );

  const onFiles = (files: FileList | null) => {
    const file = files?.[0];
    if (file) void runSingle(file, preset, fit, landscape);
  };

  const rerunIfLoaded = (
    nextPreset: ScreenshotPreset,
    nextFit: FitMode,
    nextLandscape: boolean,
  ) => {
    const file = fileRef.current;
    if (file) void runSingle(file, nextPreset, nextFit, nextLandscape);
  };

  const groups: { key: ScreenshotPreset["group"]; title: string }[] = [
    { key: "iPhone", title: "iPhone (App Store)" },
    { key: "iPad", title: "iPad (App Store)" },
    { key: "Play", title: "Google Play" },
  ];

  return (
    <section className="tool-shell" aria-label="App Store screenshot resizer">
      <div className="callout">
        <strong>2026 shortcut:</strong> Apple often only needs the largest class
        (e.g. 1320×2868 or 1290×2796) plus iPad if you support it. Use{" "}
        <em>ZIP recommended</em> for that pack + Play phone size.
      </div>

      {groups.map(({ key, title }) => (
        <div key={key} className="preset-panel">
          <p className="preset-panel__label">{title}</p>
          <div className="chip-row">
            {APP_STORE_PRESETS.filter((p) => p.group === key).map((p) => (
              <button
                key={p.id}
                type="button"
                className={`chip ${presetId === p.id ? "chip--on" : ""}`}
                onClick={() => {
                  setPresetId(p.id);
                  rerunIfLoaded(p, fit, landscape);
                }}
              >
                {p.label}
                {p.recommended ? (
                  <span className="chip__badge">rec</span>
                ) : null}
                <span className="chip__meta">
                  {landscape ? `${p.height}×${p.width}` : `${p.width}×${p.height}`}
                </span>
              </button>
            ))}
          </div>
        </div>
      ))}
      {preset.note && (
        <p className="preset-panel__note">{preset.note}</p>
      )}

      <div
        className={`dropzone ${dragOver ? "dropzone--active" : ""} ${status === "working" ? "dropzone--busy" : ""}`}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setDragOver(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          onFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        role="button"
        tabIndex={0}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg,image/webp"
          className="sr-only"
          onChange={(e) => onFiles(e.target.files)}
        />
        <p className="dropzone__kicker">Local · opaque PNG · free</p>
        <p className="dropzone__title">
          {status === "working" ? "Working…" : "Drop screenshot here"}
        </p>
        <p className="dropzone__hint">{message}</p>
      </div>

      <div className="tool-controls tool-controls--stack">
        <div className="fit-row">
          <span className="fit-row__label">Fit</span>
          <button
            type="button"
            className={`chip ${fit === "cover" ? "chip--on" : ""}`}
            onClick={() => {
              setFit("cover");
              rerunIfLoaded(preset, "cover", landscape);
            }}
          >
            Cover (crop)
          </button>
          <button
            type="button"
            className={`chip ${fit === "contain" ? "chip--on" : ""}`}
            onClick={() => {
              setFit("contain");
              rerunIfLoaded(preset, "contain", landscape);
            }}
          >
            Contain (pad)
          </button>
          <button
            type="button"
            className={`chip ${landscape ? "chip--on" : ""}`}
            onClick={() => {
              const next = !landscape;
              setLandscape(next);
              rerunIfLoaded(preset, fit, next);
            }}
          >
            Landscape
          </button>
        </div>
        {fit === "contain" && (
          <label className="quality">
            <span>Pad color (also flattens alpha)</span>
            <input
              type="color"
              value={padColor}
              onChange={(e) => {
                setPadColor(e.target.value);
                if (fileRef.current) {
                  void runSingle(fileRef.current, preset, "contain", landscape);
                }
              }}
            />
          </label>
        )}
        <div className="btn-row">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => inputRef.current?.click()}
          >
            Choose file
          </button>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => void runZip("recommended")}
            disabled={!hasFile}
          >
            ZIP recommended
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => void runZip("all")}
            disabled={!hasFile}
          >
            ZIP all sizes
          </button>
        </div>
      </div>

      {previewUrl && resultBlob && (
        <div className="result-panel animate-rise">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt="Resized store screenshot preview"
            className="result-panel__img result-panel__img--tall"
          />
          <div className="result-panel__meta">
            <p>{sourceLabel}</p>
            <p>
              {(resultBlob.size / 1024).toFixed(0)} KB · {resultName}
            </p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => downloadBlob(resultBlob, resultName)}
            >
              Download this PNG
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
