import type { Testimonial } from "../data/testimonials";

const MAX_RATING = 5;

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { quote, author, service, rating } = testimonial;

  return (
    <figure className="flex h-full flex-col rounded-brand bg-background-soft p-7 sm:p-9">
      {rating && <Rating value={rating} />}
      <blockquote className="font-display text-2xl leading-snug font-medium text-pretty">
        <p>{quote}</p>
      </blockquote>
      <figcaption className="mt-auto pt-8">
        <span className="block font-medium">{author}</span>
        {service && <span className="text-accent">{service}</span>}
      </figcaption>
    </figure>
  );
}

function Rating({ value }: { value: number }) {
  return (
    <div
      role="img"
      aria-label={`Valoración: ${value} de ${MAX_RATING}`}
      className="mb-6 flex gap-1"
    >
      {Array.from({ length: MAX_RATING }, (_, index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          className={`size-5 stroke-accent stroke-[1.5] ${index < value ? "fill-accent" : "fill-none"}`}
        >
          <path d="m12 3 2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8L12 3Z" />
        </svg>
      ))}
    </div>
  );
}
