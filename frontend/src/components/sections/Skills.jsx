import Section, { BigTitle } from '../ui/Section.jsx';
import { skills } from '../../data/portfolio.js';

export default function Skills() {
  return (
    <Section id="skills" label="Skills">
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <BigTitle>Tech stack.</BigTitle>
        </div>
        <ul className="md:col-span-7">
          {skills.map((g, i) => (
            <li
              key={g.group}
              className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-1 border-t border-ink/20 py-4 sm:grid-cols-[2.5rem_12rem_1fr]"
            >
              <span className="label text-accent">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-display text-2xl uppercase">{g.group}</span>
              <span className="col-start-2 text-sm text-muted sm:col-start-3">{g.items.join(', ')}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
