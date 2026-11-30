import type { Ref } from "react";
import type { Candidate } from "@/lib/discogs";
import { CandidateList } from "@/components/candidate-list";
import { PhotoButton } from "@/components/photo-button";

type Props = {
  guess: { artist: string; title: string; confidence: string };
  candidates: Candidate[];
  onChoose: (candidate: Candidate) => void;
  onCancel: () => void;
  onFile: (file: File) => void;
  headingRef: Ref<HTMLHeadingElement>;
};

export function MatchView({ guess, candidates, onChoose, onCancel, onFile, headingRef }: Props) {
  const hasCandidates = candidates.length > 0;

  return (
    <div className="flex flex-1 flex-col gap-4">
      <button
        type="button"
        onClick={onCancel}
        className="-ml-3 flex min-h-11 cursor-pointer items-center gap-1 self-start pr-3 pl-1.5 focus-visible:outline-2 focus-visible:outline-ink"
      >
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 5l-7 7 7 7" />
        </svg>
        Avbryt
      </button>

      <div className="flex flex-col gap-1.5">
        {/* tabIndex -1: rubriken kan ta emot fokus från koden, men hamnar inte i tab-ordningen. */}
        <h1 ref={headingRef} tabIndex={-1} className="font-display text-28 font-semibold outline-none">
          {hasCandidates ? "Är det någon av dessa?" : "Ingen utgåva hittades"}
        </h1>
        <p className="text-14 text-muted">Utifrån omslaget du fotade.</p>
      </div>

      <div className="flex gap-3 rounded-field bg-accent-soft p-4">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 flex-none">
          <path d="M12 3l7 3v6c0 4-3 7.5-7 9-4-1.5-7-5-7-9V6z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
        <div className="flex flex-col gap-1 text-14">
          <strong className="font-semibold">AI föreslår, du bekräftar</strong>
          <span>
            AI:n läste <strong className="font-semibold">{guess.artist} – {guess.title}</strong>. Inget
            sparas i samlingen förrän du väljer en utgåva.
          </span>
          {guess.confidence === "low" && (
            <span className="mt-1 self-start rounded-full bg-warn-soft px-2.5 py-0.5 text-12 font-semibold text-warn-ink">
              Osäker läsning
            </span>
          )}
        </div>
      </div>

      {hasCandidates ? (
        <CandidateList candidates={candidates} onChoose={onChoose} />
      ) : (
        <p className="text-muted">
          Discogs hittade ingen utgåva som matchar. Fota igen, gärna rakt framifrån och utan reflexer.
        </p>
      )}

      <div className="mt-auto pt-2">
        <PhotoButton
          variant="secondary"
          label={hasCandidates ? "Ingen av dessa – fota igen" : "Fota igen"}
          onFile={onFile}
        />
      </div>
    </div>
  );
}