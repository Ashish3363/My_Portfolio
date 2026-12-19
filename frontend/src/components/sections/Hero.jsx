import Corners from '../ui/Corners.jsx';
import { profile } from '../../data/portfolio.js';

function HeroLink({ href, icon, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group inline-flex min-h-[44px] items-stretch">
      <span className="flex items-center bg-accent px-3.5 py-2 font-display text-sm uppercase tracking-wide text-paper transition-colors group-hover:bg-ink">
        {children}
      </span>
      <span className="grid w-9 place-items-center border border-accent bg-paper text-xs text-ink">{icon}</span>
    </a>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="flex min-h-svh flex-col justify-center pb-8 pt-24 md:pt-28">
      <div className="relative border border-ink p-7 sm:p-10">
        <Corners className="text-accent" />

        <h1 className="whitespace-normal font-display text-[11vw] uppercase leading-[0.92] md:text-6xl xl:text-7xl xl:whitespace-nowrap">
          {profile.name}.
        </h1>

        <div className="mt-10 grid gap-8 border-t border-ink/20 pt-8 md:grid-cols-[1fr_auto] md:items-end md:gap-12">
          <div>
            <p className="inline-flex">
              <span className="bg-accent px-5 py-3 font-display uppercase tracking-wide text-paper">
                {profile.title}
              </span>
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed md:text-xl">{profile.intro}</p>
          </div>

          <div className="flex flex-wrap gap-2 md:flex-nowrap">
            <HeroLink href={profile.linkedin} icon="↗">
              LinkedIn
            </HeroLink>
            <HeroLink href={profile.github} icon="↗">
              GitHub
            </HeroLink>
            <HeroLink href={profile.resumeDownload} icon="↓">
              Resume
            </HeroLink>
          </div>
        </div>
      </div>
    </section>
  );
}
