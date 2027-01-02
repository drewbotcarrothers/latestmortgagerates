import type { HeroCardModel } from "@/lib/homepageRates";
import type { PublishedRate } from "@/lib/publishedRates";

interface HeroRateCardsProps {
  cards: HeroCardModel[];
  onLenderClick: (rate: PublishedRate) => void;
}

export default function HeroRateCards({ cards, onLenderClick }: HeroRateCardsProps) {
  return (
    <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const [first, second] = card.rows;
        const median = card.reported;
        return (
          <article
            key={card.key}
            className="flex flex-col justify-between rounded-xl border border-white/12 bg-white/[0.06] p-4 transition hover:border-white/25 hover:bg-white/[0.09]"
          >
            <div>
              <div className="flex flex-col gap-0.5">
                <a
                  href={card.href}
                  className="text-xs font-semibold text-white hover:text-teal-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                >
                  {card.title}
                </a>
                <a
                  href={card.seeAllHref}
                  className="text-[11px] font-medium text-slate-400 hover:text-slate-200"
                >
                  {card.badge}
                </a>
              </div>

              {first ? (
                <a
                  href={`/lenders/${first.lender_slug}/`}
                  onClick={() => onLenderClick(first)}
                  className="group mt-3 block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                >
                  <div className="text-[2rem] font-extrabold leading-none tracking-tight tabular-nums text-emerald-300 group-hover:text-emerald-200">
                    {first.rate.toFixed(2)}%
                  </div>
                  <div className="mt-1.5 truncate text-sm font-medium text-slate-100 group-hover:text-white">
                    {first.lender_name}
                  </div>
                </a>
              ) : (
                <p className="mt-3 text-sm text-slate-300">No rates available</p>
              )}

              {median ? (
                <p className="mt-2 text-xs text-slate-300">
                  30-day median{" "}
                  <strong className="font-semibold tabular-nums text-white">{median.label}</strong>{" "}
                  <span className="text-slate-400">(n={median.n})</span>
                </p>
              ) : null}
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-xs text-slate-400">
              {second ? (
                <a
                  href={`/lenders/${second.lender_slug}/`}
                  onClick={() => onLenderClick(second)}
                  className="whitespace-nowrap hover:text-slate-200"
                >
                  2nd: <span className="font-semibold tabular-nums text-slate-200">{second.rate.toFixed(2)}%</span>
                </a>
              ) : (
                <span>{card.lenderCount} lenders</span>
              )}
              <a
                href={card.seeAllHref}
                className="shrink-0 font-semibold text-teal-200 hover:text-white"
              >
                All {card.lenderCount} →
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
