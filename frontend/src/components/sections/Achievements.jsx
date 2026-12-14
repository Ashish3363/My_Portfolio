import Section, { BigTitle } from '../ui/Section.jsx';
import { achievements } from '../../data/portfolio.js';

export default function Achievements() {
  return (
    <Section id="achievements" label="Certifications">
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="min-w-0 md:col-span-5">
          <BigTitle>
            Certifications <br />
            &amp; courses.
          </BigTitle>
        </div>
        <ul className="md:col-span-7">
          {achievements.map((a, i) => (
            <li key={a.title} className="border-t border-ink/20">
              <a
                href={a.link}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-4"
              >
                <span className="label text-accent">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="block font-display text-2xl uppercase transition-colors group-hover:text-accent">
                    {a.title}
                  </span>
                  <span className="label text-muted">{a.issuer}</span>
                </span>
                <span className="text-xl text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
