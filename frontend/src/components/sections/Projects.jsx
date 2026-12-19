import Section from '../ui/Section.jsx';
import Corners from '../ui/Corners.jsx';
import { projects } from '../../data/portfolio.js';

const num = (i) => String(i + 1).padStart(2, '0');

// A typographic "cover" so each project has a visual, even without screenshots.
function Cover({ p, i, className = '' }) {
  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden min-[420px]:aspect-[16/9] ${className}`}
      style={{ background: p.cover.bg, color: p.cover.fg }}
    >
      <Corners />
      <span className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[8rem] leading-none opacity-15">
        {num(i)}
      </span>
      <p className="label absolute left-6 top-6 leading-snug sm:left-7 sm:top-7">
        Project {num(i)}
        <br />
        {p.category}
      </p>
      <p
        aria-hidden="true"
        className="absolute bottom-7 left-6 right-6 font-display text-2xl uppercase leading-[0.95] sm:bottom-10 sm:left-7 sm:right-7 sm:text-3xl md:text-2xl lg:text-3xl xl:text-4xl"
      >
        {p.title.trim()}
      </p>
    </div>
  );
}

function Head({ p, i }) {
  return (
    <>
      <p className="label">
        <span className="text-accent">{num(i)}</span>
        <span className="ml-3 text-muted">{p.category}</span>
      </p>
      <h3 className="mt-2 font-display text-3xl uppercase leading-none md:text-2xl lg:text-3xl">
        {p.title.trim()}
      </h3>
    </>
  );
}

function Body({ p, noLine = '' }) {
  return (
    <div className={`mt-4 flex flex-1 flex-col border-b border-ink/20 pb-6 ${noLine}`}>
      {/* The description grows, so the links and the line below them line up in every card. */}
      <p className="max-w-md flex-1 text-sm leading-relaxed text-muted">{p.blurb}</p>
      <div className="mt-5">
        <p className="label text-muted">{p.stack.join(' · ')}</p>
        <div className="label mt-2 flex flex-wrap gap-x-6 gap-y-1">
          {p.link && (
            <a href={p.link} target="_blank" rel="noreferrer" className="link inline-flex min-h-[44px] items-center">
              GitHub ↗
            </a>
          )}
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer" className="link inline-flex min-h-[44px] items-center">
              Live site ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  // On wide screens the last row has 1 or 2 cards; those skip the bottom line,
  // since the next section already starts with its own line.
  const lastRowStart = projects.length - (projects.length % 2 || 2);

  return (
    <Section id="work" label="Projects">
      <ul className="grid gap-16 md:grid-cols-2 md:gap-x-12 md:gap-y-20">
        {projects.map((p, i) => (
          <li key={p.id} className="flex flex-col">
            <Cover p={p} i={i} />
            <div className="mt-6 flex flex-1 flex-col">
              <Head p={p} i={i} />
              <Body
                p={p}
                noLine={
                  i === projects.length - 1
                    ? 'border-b-0'
                    : i >= lastRowStart
                      ? 'md:border-b-0'
                      : ''
                }
              />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
