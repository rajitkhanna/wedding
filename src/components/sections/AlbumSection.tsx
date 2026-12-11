"use client";

import { db } from "@/lib/instant/db";
import { cld } from "@/lib/cloudflare";
import { SHARED_ALBUM_URL } from "@/lib/album";

/** Photo shown beside the copy — falls back to the page background if absent. */
function useAlbumPhoto(): string | null {
  const candidates = ["hero/thank-you-night.jpg", "hero/thank-you-hero.jpg"];
  const { data } = db.useQuery({ $files: {} });
  const files = (data?.$files ?? []) as Array<{ path: string; url: string }>;
  const match =
    candidates
      .map((path) => files.find((f) => f.path === path))
      .find(Boolean) ?? null;
  return match ? cld(match.url, { width: 900, quality: 85 }) : null;
}

export function AlbumSection() {
  const photo = useAlbumPhoto();

  return (
    <section id="album" className="w-full py-16 px-5">
      <div
        className="mx-auto grid max-w-5xl overflow-hidden rounded-xl md:grid-cols-2"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border-gold)",
        }}
      >
        <div className="flex flex-col justify-center px-8 py-12 md:px-14 md:py-16">
          <p
            className="mb-4 text-[0.8125rem] tracking-[0.22em] uppercase"
            style={{
              color: "var(--color-gold-dim)",
              fontFamily: "var(--font-body)",
              fontWeight: 500,
            }}
          >
            The album is open
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-text)",
              fontSize: "clamp(1.875rem, 3.6vw, 2.5rem)",
              fontWeight: 400,
              lineHeight: 1.1,
              margin: 0,
              textWrap: "balance",
            }}
          >
            See everyone&rsquo;s photos from the weekend
          </h2>
          <p
            className="mt-4 mb-8 max-w-[38ch]"
            style={{
              color: "var(--color-text-muted)",
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-base)",
              lineHeight: 1.6,
            }}
          >
            Our shared album is live. Add the photos and videos you took — we
            want to see the wedding through your eyes.
          </p>
          <a
            href={SHARED_ALBUM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2.5 px-7 py-4 transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: "var(--color-text)",
              color: "var(--color-surface)",
              borderRadius: "4px",
              fontFamily: "var(--font-body)",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            Open shared album
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {photo ? (
          <a
            href={SHARED_ALBUM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block min-h-[260px] md:min-h-[380px]"
            style={{
              backgroundImage: `url('${photo}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            aria-label="Open the shared photo album"
          />
        ) : (
          <div
            className="hidden md:block"
            style={{ backgroundColor: "var(--color-surface-alt)" }}
          />
        )}
      </div>
    </section>
  );
}
