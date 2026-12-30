import type { Promotion } from "../data/promotions";

export function PromotionCard({ promotion }: { promotion: Promotion }) {
  const { title, description, validity } = promotion;

  return (
    <article className="flex h-full flex-col rounded-brand bg-background p-7 sm:p-9">
      <h2 className="font-display text-3xl leading-tight font-medium text-balance">
        {title}
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-pretty">{description}</p>
      {validity && (
        <p className="mt-auto pt-6 font-medium text-accent">{validity}</p>
      )}
    </article>
  );
}
