import Link from "next/link";
import { REVIEWS, type ReviewEntry } from "@/constants/reviews";
import { COPY } from "@/lib/copy";
import { cn } from "@/lib/utils";
import { ReviewStars } from "./ReviewStars";

const breakdownLevels = [5, 4, 3, 2, 1] as const;

export function ReviewsPageContent() {
  const totalReviews = REVIEWS.length;
  const verifiedCount = REVIEWS.filter((review) => review.verified).length;
  const averageRating =
    REVIEWS.reduce((sum, review) => sum + review.rating, 0) / totalReviews;

  const breakdown = breakdownLevels.map((level) => {
    const count = REVIEWS.filter((review) => review.rating === level).length;
    const width = totalReviews === 0 ? 0 : (count / totalReviews) * 100;

    return {
      level,
      count,
      width,
    };
  });

  const leadingTheme = getTopTheme(REVIEWS);

  return (
    <main className="bg-[#FCFBF9] pt-40 pb-32">
      <section className="relative px-6 sm:px-8 md:px-12">
        <div className="relative mx-auto grid max-w-[1400px] gap-16 xl:grid-cols-[1fr_2fr]">
          <aside className="xl:sticky xl:top-32 xl:self-start space-y-16">
            <div>
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#8C8276] mb-6 block">
                {COPY.reviews.page.eyebrow}
              </span>

              <h1 className="font-heading text-5xl font-light leading-[1.05] text-[#1A1514] md:text-6xl lg:text-7xl">
                {COPY.reviews.page.title}
              </h1>
              <p className="mt-8 max-w-xl font-body text-lg leading-relaxed text-[#7A7268]">
                {COPY.reviews.page.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 border-y border-[#D8D0C5] py-10">
              <StatCard
                label={COPY.reviews.page.statsLabel}
                value={`${averageRating.toFixed(1)}${COPY.reviews.labels.averageSuffix}`}
              />
              <StatCard
                label={COPY.reviews.page.totalLabel}
                value={String(totalReviews)}
              />
            </div>

            <div>
              <p className="font-heading text-3xl font-light text-[#1A1514] mb-8">
                {COPY.reviews.page.highlightTitle}
              </p>
              <div className="grid gap-4">
                {COPY.reviews.page.highlightItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-4 border-b border-[#EFEBE5] pb-4"
                  >
                    <span className="mt-2 h-1.5 w-1.5 bg-[#1A1514]" />
                    <span className="font-body text-base leading-[1.8] text-[#1A1514]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-12 flex flex-col sm:flex-row gap-4">
                <Link className={primaryButtonClassName} href="/tasarimlar">
                  {COPY.reviews.page.ctaPrimary}
                </Link>
                <Link className={secondaryButtonClassName} href="/girisyap">
                  {COPY.reviews.page.ctaSecondary}
                </Link>
              </div>
            </div>
          </aside>

          <section>
            <div className="grid gap-12">
              <FeaturedReviewCard
                averageRating={averageRating}
                totalReviews={totalReviews}
                verifiedCount={verifiedCount}
              />

              <div className="flex flex-col gap-4 border-b border-[#1A1514] pb-6 mb-8 mt-12 md:flex-row md:items-end md:justify-between">
                <h2 className="font-heading text-4xl font-light text-[#1A1514]">
                  {COPY.reviews.page.reviewListTitle}
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C8276]">
                  {verifiedCount} {COPY.reviews.page.verifiedLabel}
                </span>
              </div>

              <div className="grid gap-16">
                {REVIEWS.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

function FeaturedReviewCard({
  averageRating,
  totalReviews,
  verifiedCount,
}: {
  averageRating: number;
  totalReviews: number;
  verifiedCount: number;
}) {
  return (
    <div className="bg-[#2D2926] text-[#FCFBF9] p-12 md:p-16 relative overflow-hidden group">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_#FCFBF9_0%,_transparent_40%)]" />
      
      <div className="relative z-10">
        <span className="text-[9px] font-bold tracking-[0.4em] uppercase text-[#8C8276] mb-8 block">
          {COPY.home.socialProof.title}
        </span>

        <p className="font-heading text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
          "Çiftler en çok akışın sadeliğini ve temaların karakterini seviyor."
        </p>
        <p className="mt-8 max-w-2xl font-body text-lg leading-relaxed text-[#D8D0C5] italic">
          Özellikle paylaşım kolaylığı, RSVP takibi ve davetiye ekranlarının tek bir panelden
          yönetilmesi tekrar tekrar öne çıkan üç başlık.
        </p>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-12 border-t border-white/10 pt-12">
          <MetricPanel
            label={COPY.reviews.page.statsLabel}
            value={`${averageRating.toFixed(1)}`}
          />
          <MetricPanel
            label={COPY.reviews.labels.reviewCountSuffix}
            value={String(totalReviews)}
          />
          <MetricPanel
            label={COPY.reviews.page.verifiedLabel}
            value={String(verifiedCount)}
          />
        </div>
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: ReviewEntry }) {
  return (
    <article className="border-b border-[#D8D0C5] pb-12">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-8">
        <div>
          <h3 className="font-heading text-4xl font-light text-[#1A1514]">
            {review.name}
          </h3>
          <div className="mt-4 flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-[#8C8276]">
            <span>{review.date}</span>
            <span>{review.city}</span>
            {review.verified && (
              <span className="text-[#1A1514]">
                Doğrulanmış
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 md:justify-end">
          <Tag>{review.theme}</Tag>
          <Tag>{review.eventType}</Tag>
        </div>
      </div>

      <p className="font-heading text-2xl md:text-3xl leading-snug text-[#1A1514]">
        "{review.text}"
      </p>
    </article>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="border border-[#1A1514] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-[#1A1514]">
      {children}
    </span>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#8C8276] mb-3">
        {label}
      </p>
      <p className="font-heading text-4xl text-[#1A1514]">{value}</p>
    </div>
  );
}

function MetricPanel({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#8C8276] mb-3">
        {label}
      </p>
      <p className="font-heading text-5xl text-white">{value}</p>
    </div>
  );
}

function getTopTheme(reviews: readonly ReviewEntry[]) {
  const counts = new Map<string, number>();

  for (const review of reviews) {
    counts.set(review.theme, (counts.get(review.theme) ?? 0) + 1);
  }

  const sorted = [...counts.entries()].sort((left, right) => right[1] - left[1]);
  return sorted[0]?.[0] ?? "-";
}

const primaryButtonClassName =
  "inline-flex items-center justify-center bg-[#1A1514] px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-white hover:text-[#1A1514] border border-[#1A1514]";

const secondaryButtonClassName = cn(
  "inline-flex items-center justify-center border border-[#1A1514] px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1514] transition-all",
  "hover:bg-[#1A1514] hover:text-white"
);
