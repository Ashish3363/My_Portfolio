export default function Section({ id, label, children }) {
  return (
    // Spacing above is a margin (not padding), so a nav link lands right on the
    // section label. scroll-mt-20 leaves room for the fixed navbar.
    <section id={id} className="mt-24 scroll-mt-20 md:mt-32">
      <h2 className="label border-b border-ink pb-2 text-accent">{label}</h2>
      <div className="pt-10 md:pt-12">{children}</div>
    </section>
  );
}

// One size for every section heading, small enough that long words fit their column.
export function BigTitle({ children, className = '' }) {
  return (
    <h3 className={`break-words font-display text-4xl uppercase leading-[0.95] sm:text-5xl md:text-3xl lg:text-4xl xl:text-5xl ${className}`}>
      {children}
    </h3>
  );
}
