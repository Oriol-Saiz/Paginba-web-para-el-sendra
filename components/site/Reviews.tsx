import { Reveal } from "@/components/ui/Reveal";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { IconStar } from "@/components/ui/icons";
import { REVIEWS, REVIEW_HIGHLIGHTS } from "@/lib/data/reviews";
import { RESTAURANT } from "@/lib/data/restaurant";

function Estrellas({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <span
      className={`inline-flex gap-0.5 ${className}`}
      aria-label={`${rating} de 5 estrellas`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <IconStar
          key={star}
          className={`h-4 w-4 ${star <= Math.round(rating) ? "" : "opacity-25"}`}
        />
      ))}
    </span>
  );
}

export function Reviews() {
  const score = RESTAURANT.rating.score.toFixed(1).replace(".", ",");

  return (
    <Section id="opiniones" className="bg-mar-900 text-arena-50">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Opiniones"
            title="Lo que cuentan quienes ya han venido"
            intro="Recogemos las reseñas publicadas en Google y TripAdvisor. Si ha comido con nosotros, contarlo nos ayuda mucho."
            align="center"
            tone="claro"
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12 flex flex-col items-center gap-8 rounded-card border border-arena-200/15 bg-arena-50/5 p-8 sm:flex-row sm:justify-between sm:p-10">
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="font-display text-6xl leading-none text-arena-50">{score}</p>
                <Estrellas
                  rating={RESTAURANT.rating.score}
                  className="mt-2 text-terracota-300"
                />
              </div>
              <div className="text-sm text-arena-200/80">
                <p className="font-semibold text-arena-50">{RESTAURANT.rating.source}</p>
                <p className="mt-1">{RESTAURANT.rating.count} opiniones verificadas</p>
                <a
                  href={RESTAURANT.social.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-terracota-300 underline underline-offset-4 hover:text-terracota-200"
                >
                  Leerlas en Google
                </a>
              </div>
            </div>

            <dl className="grid w-full grid-cols-2 gap-x-6 gap-y-5 sm:w-auto sm:grid-cols-4 sm:gap-x-10">
              {REVIEW_HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <dt className="font-display text-lg text-arena-50">{item.label}</dt>
                  <dd className="mt-1 text-xs leading-snug text-arena-200/70">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <Reveal as="li" key={review.author} delay={(index % 3) * 90}>
              <article className="flex h-full flex-col rounded-card border border-arena-200/12 bg-arena-50/[0.06] p-7 transition-colors hover:bg-arena-50/10">
                <Estrellas rating={review.rating} className="text-terracota-300" />
                <p className="mt-4 grow leading-relaxed text-pretty text-arena-100/90">
                  “{review.text}”
                </p>
                <footer className="mt-6 flex items-center justify-between gap-4 border-t border-arena-200/12 pt-4 text-sm">
                  <div>
                    <p className="font-semibold text-arena-50">{review.author}</p>
                    <p className="text-xs text-arena-200/60">
                      {review.date} · {review.source}
                    </p>
                  </div>
                  {review.tag && (
                    <span className="rounded-full bg-arena-50/10 px-3 py-1 text-[0.68rem] whitespace-nowrap text-arena-200/80">
                      {review.tag}
                    </span>
                  )}
                </footer>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
