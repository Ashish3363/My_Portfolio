import { useEffect, useState } from 'react';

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

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-paper">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex h-16 items-end justify-end">
          <nav className="hidden gap-10 border-b border-ink pb-2 lg:flex">
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} className="group block">
                <span
                  className={`block font-display text-lg uppercase leading-tight transition-colors ${
                    active === l.id ? 'text-accent' : 'group-hover:text-accent'
                  }`}
                >
                  {l.label}
                </span>
              </a>
            ))}
          </nav>
          <a href="#contact" className="border-b border-ink pb-1 font-display text-lg uppercase lg:hidden">
            Contact ↗
          </a>
        </div>
      </div>
    </header>
  );
}
