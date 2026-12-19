import { useEffect, useRef, useState } from 'react';

const links = [
  { id: 'hero', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav() {
  const [active, setActive] = useState('hero');
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const sections = links
      .map((l) => l.id)
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (sections.length === 0) return;

    // A section is "active" while it crosses a thin band near the top third of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-35% 0px -60% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 bg-paper">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex h-16 items-end justify-between md:justify-end">
          <nav
            aria-label="Primary navigation"
            className="hidden gap-5 border-b border-ink md:flex lg:gap-10"
          >
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className="group flex min-h-[44px] items-end pb-2 pt-2"
              >
                <span
                  className={`block font-display text-base uppercase leading-tight transition-colors lg:text-lg ${
                    active === l.id ? 'text-accent' : 'group-hover:text-accent'
                  }`}
                >
                  {l.label}
                </span>
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] items-center gap-2 border-b border-ink pb-1 font-display text-lg uppercase leading-tight transition-colors hover:text-accent md:hidden"
          >
            <span aria-hidden="true" className="text-accent">
              {open ? '×' : '≡'}
            </span>
            <span>{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-b border-ink bg-paper px-5 pb-4 pt-2 shadow-lg md:hidden"
        >
          <ul className="mx-auto max-w-6xl">
            {links.map((l) => (
              <li key={l.id} className="border-t border-ink/20 first:border-t-0">
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between font-display text-xl uppercase transition-colors ${
                    active === l.id ? 'text-accent' : 'hover:text-accent'
                  }`}
                >
                  <span>{l.label}</span>
                  <span aria-hidden="true" className="text-sm text-accent">
                    {active === l.id ? '●' : '↗'}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
