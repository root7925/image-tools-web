"use client";

import { useCallback, useRef, useState } from "react";

type Status = "idle" | "working" | "done" | "error";

function isHeicLike(file: File) {
  const name = file.name.toLowerCase();
  return (
    name.endsWith(".heic") ||
    name.endsWith(".heif") ||
    file.type === "image/heic" ||
    file.type === "image/heif"
  );
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function HeicToJpgTool() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("Drop a HEIC from your iPhone — or browse.");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultName, setResultName] = useState("photo.jpg");
  const [dragOver, setDragOver] = useState(false);
  const [quality, setQuality] = useState(0.92);

  const resetPreview = useCallback(() => {
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setResultBlob(null);
  }, []);

  const convert = useCallback(
    async (file: File) => {
      resetPreview();
      setStatus("working");
      setMessage(`Converting ${file.name}…`);

      try {
        if (!isHeicLike(file) && !file.type.startsWith("image/")) {
          throw new Error("Please choose a HEIC / HEIF (or image) file.");
        }

        const heic2any = (await import("heic2any")).default;
        const output = await heic2any({
          blob: file,
          toType: "image/jpeg",
          quality,
        });
        const blob = Array.isArray(output) ? output[0] : output;
        if (!blob) throw new Error("Conversion returned an empty file.");

        const base = file.name.replace(/\.(heic|heif)$/i, "") || "photo";
        const name = `${base}.jpg`;
        const url = URL.createObjectURL(blob);

        setResultBlob(blob);
        setResultName(name);
        setPreviewUrl(url);
        setStatus("done");
        setMessage("Ready — download your JPG. Nothing was uploaded.");
      } catch (err) {
        console.error(err);
        setStatus("error");
        setMessage(
          err instanceof Error
            ? err.message
            : "Could not convert this file. Try another HEIC export from Photos.",
        );
      }
    },
    [quality, resetPreview],
  );

  const onFiles = (files: FileList | null) => {
    const file = files?.[0];
    if (file) void convert(file);
  };

  return (
    <section className="tool-shell" aria-label="HEIC to JPG converter">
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
          accept=".heic,.heif,image/heic,image/heif,image/*"
          className="sr-only"
          onChange={(e) => onFiles(e.target.files)}
        />
        <p className="dropzone__kicker">Local · private · free</p>
        <p className="dropzone__title">
          {status === "working" ? "Working…" : "Drop HEIC here"}
        </p>
        <p className="dropzone__hint">{message}</p>
      </div>

      <div className="tool-controls">
        <label className="quality">
          <span>JPG quality · {Math.round(quality * 100)}%</span>
          <input
            type="range"
            min={0.7}
            max={0.98}
            step={0.01}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
          />
        </label>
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
          <img src={previewUrl} alt="Converted JPG preview" className="result-panel__img" />
          <div className="result-panel__meta">
            <p>
              {(resultBlob.size / 1024).toFixed(0)} KB · {resultName}
            </p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => downloadBlob(resultBlob, resultName)}
            >
              Download JPG
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
