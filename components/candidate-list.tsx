import type { Candidate } from "@/lib/discogs";
import { toCandidateView } from "@/lib/ui/candidate";
import { CoverThumb } from "@/components/cover-thumb";

type Props = {
  candidates: Candidate[];
  onChoose: (candidate: Candidate) => void;
};

export function CandidateList({ candidates, onChoose }: Props) {
  return (
    <ul role="list" aria-label="Förslag" className="flex flex-col gap-2.5">
      {candidates.map((c) => {
        const v = toCandidateView(c);
        return (
          <li key={c.discogsId}>
            <button
              type="button"
              onClick={() => onChoose(c)}
              aria-label={v.ariaLabel}
              className="flex w-full cursor-pointer items-center gap-3.5 rounded-button border border-line bg-raised p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <CoverThumb src={c.thumb} seed={`${c.title}${c.discogsId}`} />
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="font-display text-17 font-semibold">{v.title}</span>
                {v.artist && <span className="text-14">{v.artist}</span>}
                {v.meta && <span className="text-13 text-muted">{v.meta}</span>}
              </div>
              <span
                aria-hidden="true"
                className="flex h-9 flex-none items-center rounded-full bg-accent px-3.5 text-14 font-semibold text-on-accent"
              >
                Välj
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}