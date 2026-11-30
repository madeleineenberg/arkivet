"use client";

import { useState } from "react";
import { resizeImage } from "@/lib/image/resize";
import { PhotoButton } from "@/components/photo-button";
import { IdentifyProgress } from "@/components/identify-progress";

type Candidate = {
  discogsId: number;
  title: string;
  year: string | null;
  formats: string[];
  label: string | null;
  thumb: string | null;
};
type Result =
  | { status: "ok"; guess: { artist: string; title: string; confidence: string }; candidates: Candidate[] }
  | { status: "lookup_unavailable" | "not_recognised"; guess: { artist: string | null; title: string | null; confidence: string } }
  | { status: "ai_quota_exceeded"; scope?: "visitor" | "global" }
  | { status: "ai_unavailable" | "bad_request"; message?: string };


export function IdentifyFlow() {
  const [result, setResult] = useState<Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [chosen, setChosen] = useState<Candidate | null>(null);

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

  return (
    <div className="flex flex-1 flex-col gap-4">
      {!busy && !result && (
        <p className="text-muted">
          Fota framsidan av omslaget. AI:n läser av artist och titel, sedan letar vi upp skivan i
          Discogs. Du väljer själv rätt utgåva innan något sparas.
        </p>
      )}

      {/* Ett "live region" som finns hela tiden: skärmläsare läser bara upp
          ändringar i en region som redan fanns när innehållet byttes. */}
      <div role="status">{busy && <IdentifyProgress />}</div>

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

      {result?.status === "ok" && (
        <>
          <p>
            AI:n föreslår: <b>{result.guess.artist} – {result.guess.title}</b> ({result.guess.confidence}). Välj rätt träff:
          </p>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {result.candidates.map((c) => (
              <li key={c.discogsId} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                {c.thumb && <img src={c.thumb} alt="" width={56} height={56} />}
                <div style={{ flex: 1 }}>
                  {c.title} {c.year && `(${c.year})`}
                  <br />
                  <small>{[c.formats.join(", "), c.label].filter(Boolean).join(" · ")}</small>
                </div>
                <button onClick={() => setChosen(c)}>Det här</button>
              </li>
            ))}
          </ul>
        </>
      )}
      {chosen && <p>Valt: {chosen.title}. (Sparas i databasen i nästa steg.)</p>}

      {/* Knappen längst ned, där tummen når på en mobil. */}
      <div className="mt-auto pt-2">
        <PhotoButton onFile={onFile} disabled={busy} />
      </div>
    </div>
  );
}
