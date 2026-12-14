"use client";

import Image from "next/image";
import { useState } from "react";
import type { Copy } from "@/content/copy";
import type { ProjectImage } from "@/content/projects";
import type { Locale } from "@/content/site";

type Labels = Copy["projects"];

function Frame({ image, locale }: { image: ProjectImage; locale: Locale }) {
  return (
    <Image
      src={image.src}
      alt={image.alt[locale]}
      width={image.width}
      height={image.height}
      sizes="(max-width: 800px) 100vw, 720px"
    />
  );
}

export function ProjectGallery({
  locale,
  images,
  comparison,
  labels,
}: {
  locale: Locale;
  images: ProjectImage[];
  comparison?: { before: ProjectImage; after: ProjectImage };
  labels: Labels;
}) {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<"still" | "compare">("still");
  const [reveal, setReveal] = useState(50);
  const current = images[index];
  const count = images.length;

  return (
    <div className="gallery" aria-label={labels.gallery}>
      {comparison ? (
        <div className="gallery-modes">
          <button type="button" aria-pressed={mode === "compare"} onClick={() => setMode("compare")}>
            {labels.compare}
          </button>
          <button type="button" aria-pressed={mode === "still"} onClick={() => setMode("still")}>
            {labels.still}
          </button>
        </div>
      ) : null}

      {comparison && mode === "compare" ? (
        <div className="compare">
          <div className="compare-frame">
            <Frame image={comparison.before} locale={locale} />
            <div className="compare-after" style={{ clipPath: `inset(0 ${100 - reveal}% 0 0)` }}>
              <Frame image={comparison.after} locale={locale} />
            </div>
          </div>
          <label className="compare-slider">
            {labels.slider}
            <input
              type="range"
              min={0}
              max={100}
              value={reveal}
              onChange={(event) => setReveal(Number(event.target.value))}
            />
          </label>
        </div>
      ) : null}

      {comparison && mode === "still" ? (
        <div className="compare-stills">
          <figure>
            <Frame image={comparison.before} locale={locale} />
            <figcaption>{labels.before}</figcaption>
          </figure>
          <figure>
            <Frame image={comparison.after} locale={locale} />
            <figcaption>{labels.after}</figcaption>
          </figure>
        </div>
      ) : null}

      {!comparison && current ? (
        <figure className="gallery-frame">
          <Frame image={current} locale={locale} />
          {count > 1 ? (
            <figcaption>
              {labels.photoLabel} {index + 1} {labels.of} {count}
            </figcaption>
          ) : null}
        </figure>
      ) : null}

      {!comparison && count > 1 ? (
        <div className="gallery-controls">
          <button type="button" onClick={() => setIndex((value) => (value - 1 + count) % count)}>
            {labels.previous}
          </button>
          <button type="button" onClick={() => setIndex((value) => (value + 1) % count)}>
            {labels.next}
          </button>
          <ul className="thumbs">
            {images.map((image, imageIndex) => (
              <li key={image.src}>
                <button
                  type="button"
                  aria-current={imageIndex === index ? "true" : undefined}
                  aria-label={`${labels.photoLabel} ${imageIndex + 1}`}
                  onClick={() => setIndex(imageIndex)}
                >
                  <Image src={image.src} alt="" width={96} height={72} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
