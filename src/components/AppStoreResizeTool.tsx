"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import {
  APP_STORE_PRESETS,
  canvasToPngBlob,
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
  const [presetId, setPresetId] = useState(APP_STORE_PRESETS[0].id);
  const [fit, setFit] = useState<FitMode>("cover");
  const [padColor, setPadColor] = useState("#000000");
  const [dragOver, setDragOver] = useState(false);
  const [status, setStatus] = useState<"idle" | "working" | "done" | "error">(
    "idle",
  );
  const [message, setMessage] = useState(
    "Drop a PNG/JPG screenshot — pick an App Store size — download.",
  );
  const [sourceLabel, setSourceLabel] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultName, setResultName] = useState("app-store-screenshot.png");
  const fileRef = useRef<File | null>(null);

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

  const run = useCallback(
    async (file: File, nextPreset: ScreenshotPreset, nextFit: FitMode) => {
      resetPreview();
      setStatus("working");
      setMessage(`Resizing to ${nextPreset.width}×${nextPreset.height}…`);
      fileRef.current = file;

      try {
        if (!file.type.startsWith("image/")) {
          throw new Error("Please choose a PNG or JPG screenshot.");
        }

        const img = await loadImageFromFile(file);
        const canvas = renderToPreset(
          img,
          img.naturalWidth,
          img.naturalHeight,
          nextPreset,
          nextFit,
          padColor,
        );
        const blob = await canvasToPngBlob(canvas);
        const url = URL.createObjectURL(blob);
        const base = file.name.replace(/\.[^.]+$/, "") || "screenshot";
        const name = `${base}-${nextPreset.width}x${nextPreset.height}.png`;

        setSourceLabel(`${img.naturalWidth}×${img.naturalHeight} → ${nextPreset.width}×${nextPreset.height}`);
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

  const onFiles = (files: FileList | null) => {
    const file = files?.[0];
    if (file) void run(file, preset, fit);
  };

  const rerunIfLoaded = (nextPreset: ScreenshotPreset, nextFit: FitMode) => {
    const file = fileRef.current;
    if (file) void run(file, nextPreset, nextFit);
  };

  const iphone = APP_STORE_PRESETS.filter((p) => p.group === "iPhone");
  const ipad = APP_STORE_PRESETS.filter((p) => p.group === "iPad");

  return (
    <section className="tool-shell" aria-label="App Store screenshot resizer">
      <div className="preset-panel">
        <p className="preset-panel__label">iPhone sizes</p>
        <div className="chip-row">
          {iphone.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`chip ${presetId === p.id ? "chip--on" : ""}`}
              onClick={() => {
                setPresetId(p.id);
                rerunIfLoaded(p, fit);
              }}
            >
              {p.label}
              <span className="chip__meta">
                {p.width}×{p.height}
              </span>
            </button>
          ))}
        </div>
        <p className="preset-panel__label">iPad sizes</p>
        <div className="chip-row">
          {ipad.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`chip ${presetId === p.id ? "chip--on" : ""}`}
              onClick={() => {
                setPresetId(p.id);
                rerunIfLoaded(p, fit);
              }}
            >
              {p.label}
              <span className="chip__meta">
                {p.width}×{p.height}
              </span>
            </button>
          ))}
        </div>
        {preset.note && <p className="preset-panel__note">{preset.note}</p>}
      </div>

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
        <p className="dropzone__kicker">Local · exact pixels · free</p>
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
              rerunIfLoaded(preset, "cover");
            }}
          >
            Cover (crop)
          </button>
          <button
            type="button"
            className={`chip ${fit === "contain" ? "chip--on" : ""}`}
            onClick={() => {
              setFit("contain");
              rerunIfLoaded(preset, "contain");
            }}
          >
            Contain (pad)
          </button>
        </div>
        {fit === "contain" && (
          <label className="quality">
            <span>Pad color</span>
            <input
              type="color"
              value={padColor}
              onChange={(e) => {
                setPadColor(e.target.value);
                if (fileRef.current) {
                  void run(fileRef.current, preset, "contain");
                }
              }}
            />
          </label>
        )}
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => inputRef.current?.click()}
        >
          Choose file
        </button>
      </div>

      {previewUrl && resultBlob && (
        <div className="result-panel animate-rise">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt="Resized App Store screenshot preview"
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
              Download PNG
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
