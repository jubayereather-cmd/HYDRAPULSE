import { CUSTOMER_REVIEWS } from '../data/hydrationData';

export function ReviewsAndFooter() {
  return (
    <>
      <section
        id="reviews"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0B6B4F] mb-2">
              Verified Outcomes
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#111D19] text-balance">
              Trusted Across 14,200+ US &amp; Canadian Households
            </h2>
          </div>
          <div className="font-mono text-sm font-semibold text-[#111D19] tabular-nums">
            4.9 / 5.0 Average Rating
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-2xl border border-[#E4E1D8] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#54635D] mb-4">
                  <span className="font-semibold text-[#0B6B4F]">{review.flavorUsed}</span>
                  <span>{review.location}</span>
                </div>

                <p className="text-xs text-[#54635D] mb-3 leading-relaxed">
                  <span className="font-semibold text-[#111D19]">Before:</span> {review.before}
                </p>

                <p className="text-sm text-[#111D19] leading-relaxed font-medium">
                  “{review.outcome}”
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EFECE4]">
                <div className="font-display font-bold text-sm text-[#111D19]">{review.name}</div>
                <div className="text-xs text-[#54635D]">{review.role}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#E4E1D8] bg-[#FAF9F6] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E4E1D8]">
            <div>
              <span className="font-display text-lg font-bold tracking-tight text-[#111D19]">
                HydraPulse
              </span>
              <p className="text-xs text-[#54635D] mt-1">
                Zero-Sugar Cellular Hydration · Austin, TX &amp; Toronto, ON Fulfillment
              </p>
            </div>

            <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#475650]">
              <a href="#flavors" className="hover:text-[#111D19]">
                Flavors
              </a>
              <a href="#ingredients" className="hover:text-[#111D19]">
                Ingredients
              </a>
              <a href="#compare" className="hover:text-[#111D19]">
                Compare
              </a>
              <a href="#checkout" className="hover:text-[#111D19]">
                Build Bundle
              </a>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] text-[#54635D]">
            <p className="max-w-2xl leading-relaxed">
              *These statements have not been evaluated by the Food and Drug Administration or
              Health Canada. This product is not intended to diagnose, treat, cure, or prevent any
              disease.
            </p>
            <p className="shrink-0">© {new Date().getFullYear()} HydraPulse Nutrition Inc.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
