export function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.18em] text-academy-green">{eyebrow}</p> : null}
      <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">{title}</h2>
      {description ? <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">{description}</p> : null}
    </div>
  );
}
