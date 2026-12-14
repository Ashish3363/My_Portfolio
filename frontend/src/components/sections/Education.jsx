import Section, { BigTitle } from '../ui/Section.jsx';
import { about } from '../../data/portfolio.js';

export default function Education() {
  return (
    <Section id="education" label="Education">
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <BigTitle>Education.</BigTitle>
        </div>
        <ul className="md:col-span-7">
          {about.education.map((e, i) => (
            <li
              key={e.degree}
              className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-1 border-t border-ink/20 py-4 first:border-t-0 first:pt-0 sm:grid-cols-[2.5rem_1fr_auto] sm:items-baseline"
            >
              <span className="label text-accent">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="block font-display text-3xl uppercase">{e.degree}</span>
                <span className="text-sm text-muted">{e.school}</span>
              </span>
              <span className="label col-start-2 text-muted sm:col-start-3">{e.years}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
