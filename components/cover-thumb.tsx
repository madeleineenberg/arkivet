"use client";

import { useState } from "react";
import { coverGradient } from "@/lib/ui/cover";


export function CoverThumb({ src, seed }: { src: string | null; seed: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    // Dynamiska värden kan inte bli Tailwind-klasser, därför inline-stil här.
    return (
      <div
        aria-hidden="true"
        className="size-19 flex-none rounded-thumb"
        style={{ backgroundImage: coverGradient(seed) }}
      />
    );
  }

  return (
    // Vanlig <img>: Discogs miniatyrer är redan små (ca 150 px), så next/image
    // skulle mest kräva konfiguration och äta av Vercels bildkvot.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={76}
      height={76}
      onError={() => setFailed(true)}
      className="size-19 flex-none rounded-thumb bg-skeleton object-cover"
    />
  );
}