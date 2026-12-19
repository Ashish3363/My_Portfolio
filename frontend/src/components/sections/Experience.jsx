import Section from '../ui/Section.jsx';
import { currentWork, experience } from '../../data/portfolio.js';

function Job({ role, company, period, subtitle, description, points, stack, link }) {
  // "ARTPARK, IISc Bangalore" shows as a big name with the place on a smaller line below.
  const [name, ...rest] = company.split(', ');
  const place = rest.join(', ');

  return (
    <li className="grid gap-6 border-t border-ink/20 py-10 first:border-t-0 first:pt-0 md:grid-cols-12 md:gap-12">
      <div className="md:col-span-4">
        <p className="label text-accent">{period}</p>
        <h3 className="mt-2 font-display text-4xl uppercase leading-[0.95]">{name}</h3>
        {place && <p className="mt-1 font-display text-xl uppercase text-ink/70">{place}</p>}
        <p className="mt-2 text-sm text-muted">{role}</p>
      </div>
      <div className="md:col-span-8">
        {subtitle && <p className="font-medium">{subtitle}</p>}
        {description && <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>}
        {points?.length > 0 && (
          <ul className="mt-6 grid gap-y-2.5 text-sm leading-relaxed">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" />
                {p}
              </li>
            ))}
          </ul>
        )}
        {stack?.length > 0 && <p className="label mt-6 text-muted">{stack.join(' · ')}</p>}
        {link && (
          <a href={link} target="_blank" rel="noreferrer" className="label link mt-4 inline-flex min-h-[44px] items-center">
            Certificate ↗
          </a>
        )}
      </div>
    </li>
  );
}

export default function Experience() {
  return (
    <Section id="experience" label="Experience">
      <ul>
        <Job
          role={currentWork.role}
          company={currentWork.title}
          period={currentWork.period}
          subtitle={currentWork.subtitle}
          description={currentWork.description}
          points={currentWork.highlights}
          stack={currentWork.stack}
        />
        {experience.map((e) => (
          <Job
            key={e.company}
            role={e.role}
            company={e.company}
            period={e.period}
            description={e.description}
            points={e.work}
            link={e.link}
          />
        ))}
      </ul>
    </Section>
  );
}
