"use client";

const TRUSTPILOT_URL = "https://www.trustpilot.com/review/futureframes.it";

function ReviewCard({ review, hidden }) {
  return (
    <a
      href={TRUSTPILOT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className="group flex w-[280px] sm:w-[340px] flex-shrink-0 flex-col justify-between rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-900/20 via-[#0d0b2a] to-slate-950/80 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.6)] transition hover:border-violet-400/40"
    >
      <div className="space-y-4">
        <div className="flex gap-1" aria-label="5 stelle su 5">
          {[...Array(5)].map((_, i) => (
            <i key={i} className="fa-solid fa-star text-amber-400 text-sm" />
          ))}
        </div>
        <p className="font-montserrat text-sm leading-relaxed text-zinc-200 italic line-clamp-4">
          “{review.text}”
        </p>
      </div>

      <div className="mt-5 flex items-end justify-between gap-3 border-t border-violet-500/15 pt-4">
        <div className="min-w-0">
          {review.name && <p className="font-antonio text-sm tracking-wide text-white">{review.name}</p>}
          <p className="truncate font-montserrat text-[0.6rem] uppercase tracking-[0.15em] text-violet-300">{review.detail}</p>
        </div>
        <span className="flex-shrink-0 font-montserrat text-[0.6rem] uppercase tracking-[0.15em] text-violet-400 transition group-hover:text-violet-300">
          Leggi →
        </span>
      </div>
    </a>
  );
}

// Le schede scorrono in loop: la lista è ripetuta due volte e l'animazione sposta il nastro di metà larghezza.
export default function ReviewsMarquee({ reviews }) {
  return (
    <div className="reviews-marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div className="reviews-marquee-track flex w-max gap-5 py-2">
        {[...reviews, ...reviews, ...reviews, ...reviews].map((review, i) => (
          <ReviewCard key={i} review={review} hidden={i >= reviews.length} />
        ))}
      </div>

      <style>{`
        .reviews-marquee-track { animation: reviews-marquee 45s linear infinite; }
        .reviews-marquee:hover .reviews-marquee-track,
        .reviews-marquee:focus-within .reviews-marquee-track { animation-play-state: paused; }
        @keyframes reviews-marquee { to { transform: translateX(calc(-50% - 0.625rem)); } }
        @media (prefers-reduced-motion: reduce) {
          .reviews-marquee { overflow-x: auto; }
          .reviews-marquee-track { animation: none; }
        }
      `}</style>
    </div>
  );
}
