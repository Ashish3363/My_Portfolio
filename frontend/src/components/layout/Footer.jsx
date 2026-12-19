import { profile } from '../../data/portfolio.js';

export default function Footer() {
  return (
    <footer className="mx-auto mt-24 max-w-6xl px-5 md:px-8">
      <div className="label flex flex-wrap items-center justify-between gap-2 border-t border-ink py-6 text-muted">
        <p className="flex items-center gap-3">
          <span
            className="grid h-7 w-7 place-items-center bg-accent font-display text-sm not-italic tracking-normal text-ink"
            aria-hidden="true"
          >
            AK
          </span>
          Designed and developed by {profile.name}
        </p>
        <a href="#hero" className="inline-flex min-h-[44px] items-center hover:text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
