"use client";

import { useEffect, useRef, useState } from "react";
import type { Candidate } from "@/lib/discogs";
import { resizeImage } from "@/lib/image/resize";
import { splitDiscogsTitle } from "@/lib/ui/candidate";
import { PhotoButton } from "@/components/photo-button";
import { IdentifyProgress } from "@/components/identify-progress";
import { MatchView } from "@/components/match-view";

// "import type" försvinner helt vid bygget, så ingen serverkod från
// lib/discogs.ts följer med till webbläsaren, bara typen.
type Result =
  | { status: "ok"; guess: { artist: string; title: string; confidence: string }; candidates: Candidate[] }
  | { status: "lookup_unavailable" | "not_recognised"; guess: { artist: string | null; title: string | null; confidence: string } }
  // scope: vilket tak som tog stopp. "visitor" = den här besökarens, "global" = hela appens.
  | { status: "ai_quota_exceeded"; scope?: "visitor" | "global" }
  | { status: "ai_unavailable" | "bad_request"; message?: string };

// Felvyerna har kvar sitt gamla utseende; de byggs om i nästa commit.
export function IdentifyFlow() {
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [chosen, setChosen] = useState<Candidate | null>(null);

  const view = result?.status === "ok" ? "match" : "add";

  // När vyn byts flyttas fokus till den nya rubriken. Annars står tangentbords-
  // och skärmläsarfokus kvar på en knapp som inte längre finns.
  // Jämförelsen med förra vyn gör att inget fokuseras när sidan först laddas.
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shownView = useRef(view);
  useEffect(() => {
    if (shownView.current !== view) {
      shownView.current = view;
      headingRef.current?.focus();
    }
  }, [view]);

  async function onFile(file: File) {
    setBusy(true);
    setResult(null);
    setChosen(null);
    try {
      const body = new FormData();
      body.set("image", await resizeImage(file), "cover.jpg");
      const res = await fetch("/api/identify", { method: "POST", body });
      setResult(await res.json());
    } catch {
      setResult({ status: "ai_unavailable" });
    } finally {
      setBusy(false);
    }
  }

  if (result?.status === "ok") {
    return (
      <MatchView
        guess={result.guess}
        candidates={result.candidates}
        onChoose={(c) => {
          setChosen(c);
          setResult(null); // tillbaka till Lägg till, redo för nästa skiva
        }}
        onCancel={() => setResult(null)}
        onFile={onFile}
        headingRef={headingRef}
      />
    );
  }

  const chosenName = chosen ? splitDiscogsTitle(chosen.title) : null;

  return (
    <div className="flex flex-1 flex-col gap-4">
      <h1 ref={headingRef} tabIndex={-1} className="pt-5 font-display text-34 font-semibold outline-none">
        Lägg till
      </h1>

      {!busy && !result && !chosen && (
        <p className="text-muted">
          Fota framsidan av omslaget. AI:n läser av artist och titel, sedan letar vi upp skivan i
          Discogs. Du väljer själv rätt utgåva innan något sparas.
        </p>
      )}

      {/* Ett "live region" som finns hela tiden: skärmläsare läser bara upp
          ändringar i en region som redan fanns när innehållet byttes. */}
      <div role="status">
        {busy && <IdentifyProgress />}
        {chosenName && !busy && (
          <div className="flex gap-3 rounded-field bg-accent-soft p-4 text-14">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 flex-none">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            <p>
              <strong className="font-semibold">
                Valt: {chosenName.title}
                {chosenName.artist && ` av ${chosenName.artist}`}
              </strong>
              <br />
              Den sparas i samlingen när databasen är på plats. Fota nästa skiva när du vill.
            </p>
          </div>
        )}
      </div>

      {result?.status === "ai_unavailable" && <p>Bildigenkänningen svarar inte just nu. Försök igen strax.</p>}
      {result?.status === "ai_quota_exceeded" && (
        <p>
          {result.scope === "visitor"
            ? "Du har använt dagens identifieringar. Försök igen i morgon."
            : "Dagens gräns för bildigenkänning är nådd. Försök igen i morgon."}
        </p>
      )}
      {result?.status === "bad_request" && <p>{result.message}</p>}
      {result?.status === "not_recognised" && <p>Kunde inte läsa omslaget säkert. Prova en skarpare bild.</p>}
      {result?.status === "lookup_unavailable" && (
        <p>
          Databasen svarar inte just nu. AI:n tror att det är {result.guess.artist} – {result.guess.title}.
        </p>
      )}

      {/* Knappen längst ned, där tummen når på en mobil. */}
      <div className="mt-auto pt-2">
        <PhotoButton onFile={onFile} disabled={busy} />
      </div>
    </div>
  );
}