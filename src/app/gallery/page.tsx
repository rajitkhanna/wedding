"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { db } from "@/lib/instant/db";
import { cld } from "@/lib/cloudflare";
import { useLotusBackground } from "@/lib/useLotusBackground";
import { SHARED_ALBUM_URL } from "@/lib/album";

/**
 * Sits above the grid: the grid is what we shot, this is where guests add
 * what they shot. Kept dark so it doesn't compete with the photographs.
 */
function AlbumCallout({ thumbs }: { thumbs: string[] }) {
  return (
    <div className="mb-10 overflow-hidden rounded-xl">
      {thumbs.length > 0 && (
        <div className="grid grid-cols-4">
          {thumbs.slice(0, 4).map((thumb, i) => (
            <div
              key={thumb}
              style={{
                backgroundImage: `url('${thumb}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                aspectRatio: "4 / 3",
                opacity: i === 0 ? 1 : 0.55,
              }}
            />
          ))}
        </div>
      )}
      <div
        className="flex flex-col gap-5 px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-9"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border-gold)",
          borderTop: "none",
        }}
      >
        <div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-text)",
              fontSize: "1.75rem",
              fontWeight: 400,
              margin: 0,
              lineHeight: 1.1,
            }}
          >
            Add your photos
          </h2>
          <p
            className="mt-1.5"
            style={{
              color: "var(--color-text-muted)",
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-sm)",
            }}
          >
            Help us fill the shared album with everything you captured.
          </p>
        </div>
        <a
          href={SHARED_ALBUM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-2.5 px-6 py-3.5 transition-transform hover:-translate-y-0.5"
          style={{
            backgroundColor: "var(--color-text)",
            color: "var(--color-surface)",
            borderRadius: "4px",
            fontFamily: "var(--font-body)",
            fontSize: "0.6875rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            textDecoration: "none",
          }}
        >
          Join the album
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const lotusBg = useLotusBackground();
  const [lightbox, setLightbox] = useState<string | null>(null);

  const EXCLUDED_EVENTS = new Set(["hero", "ui-asset"]);

  const { isLoading, data } = db.useQuery({ $files: {} });
  const files = data?.$files ?? [];

  const photos = useMemo(() => {
    return files
      .filter((f) => (f as any).event && !EXCLUDED_EVENTS.has((f as any).event))
      .sort((a, b) => a.path.localeCompare(b.path))
      .map((f) => ({
        thumb: cld(f.url, { width: 600, quality: 80 }),
        full: cld(f.url, { width: 1800, quality: 90 }),
        event: (f as any).event as string,
      }));
  }, [files]);

  return (
    <div
      className="min-h-screen w-full pb-24"
      style={{
        backgroundImage: lotusBg
          ? [
              "linear-gradient(to bottom, rgba(8,28,22,0.55) 0%, rgba(8,28,22,0.55) 75%, rgba(8,28,22,0.85) 100%)",
              `url('${lotusBg}')`,
            ].join(", ")
          : "linear-gradient(to bottom, rgba(8,28,22,1) 0%, rgba(8,28,22,1) 100%)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="mx-auto max-w-5xl px-5 pt-32">
        <header className="mb-12 text-center">
          <p
            className="mb-3 text-xs tracking-[0.3em] uppercase font-medium"
            style={{
              color: "rgba(255,255,255,0.75)",
              textShadow: "0 1px 4px rgba(0,0,0,0.8)",
            }}
          >
            Meghana &amp; Rajit
          </p>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
              fontSize: "clamp(3rem, 8vw, 5rem)",
              fontWeight: 400,
              letterSpacing: "0.06em",
              lineHeight: 1.05,
              textShadow: "0 2px 12px rgba(0,0,0,0.7)",
            }}
          >
            Gallery
          </h1>
          <div
            className="mx-auto mt-5 h-px w-24"
            style={{ backgroundColor: "var(--color-gold-dim)", opacity: 0.6 }}
          />
        </header>

        <AlbumCallout thumbs={photos.slice(0, 4).map((p) => p.thumb)} />

        {isLoading ? (
          <p
            className="text-center text-sm py-12"
            style={{ color: "var(--color-hero-muted)" }}
          >
            Loading photos…
          </p>
        ) : photos.length === 0 ? (
          <p
            className="text-center text-sm py-12"
            style={{ color: "var(--color-hero-muted)" }}
          >
            No photos found.
          </p>
        ) : (
          <div
            className="grid gap-3"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            }}
          >
            {photos.map(({ thumb, full }, i) => (
              <button
                key={i}
                onClick={() => setLightbox(full)}
                className="group relative overflow-hidden rounded-lg focus:outline-none"
                style={{
                  aspectRatio: "3 / 4",
                  border: "1px solid var(--color-border)",
                }}
              >
                <Image
                  src={thumb}
                  alt={`Gallery photo ${i + 1}`}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  style={{ backgroundColor: "rgba(0,0,0,0.25)" }}
                >
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="1.5"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                    <path d="M11 8v6M8 11h6" strokeLinecap="round" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.92)" }}
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-5 right-5 p-2 rounded-full transition-opacity hover:opacity-70"
            style={{ color: "white" }}
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
          <div
            className="relative"
            style={{ maxWidth: "90vw", maxHeight: "90vh" }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox}
              alt="Full size photo"
              style={{
                maxWidth: "90vw",
                maxHeight: "90vh",
                objectFit: "contain",
                borderRadius: "8px",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
