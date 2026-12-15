import { testimonials } from "../content";

/** Cards pin and stack on top of each other as you scroll. */
export default function ReviewDeck() {
  return (
    <div className="mx-auto mt-14 max-w-3xl">
      {testimonials.map((t, i) => (
        <figure key={t.by} style={{ top: `${110 + i * 18}px` }} className="bento sticky mb-24 flex min-h-[260px] flex-col justify-between gap-8 p-8 shadow-[0_-12px_40px_-24px_rgba(11,11,11,0.35)] last:mb-0 sm:p-10">
          <blockquote className="text-2xl leading-snug sm:text-3xl">“{t.quote}”</blockquote>
          <figcaption className="label">{t.by}, {t.company}</figcaption>
        </figure>
      ))}
    </div>
  );
}
