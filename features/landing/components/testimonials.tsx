import { TESTIMONIALS } from "../data/testimonials";
import { TestimonialCard } from "./testimonial-card";

export function Testimonials() {
  return (
    <section
      id="testimonios"
      aria-labelledby="testimonios-titulo"
      className="container-page py-24 lg:py-36"
    >
      <h2 id="testimonios-titulo" className="section-title">
        Testimonios y experiencias
      </h2>

      {TESTIMONIALS.length > 0 ? (
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <li key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-10 max-w-[44ch] rounded-brand bg-secondary px-7 py-10 text-xl leading-relaxed sm:px-12 sm:py-14 lg:mt-14 lg:max-w-none lg:text-2xl lg:leading-relaxed">
          <span className="block max-w-[52ch]">
            Este espacio es para las palabras de quienes nos visitan. Pronto
            podrás leer aquí sus experiencias, con sus propias palabras.
          </span>
        </p>
      )}
    </section>
  );
}
