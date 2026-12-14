// Build step:
//  1. Put the server-rendered page HTML into dist/index.html (for SEO and link previews).
//  2. Write dist/llms.txt (and an llm.txt copy): a plain-text summary for AI assistants,
//     built from the same data as the site so the two never drift apart.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { render } from './dist-ssr/entry-server.js';
import {
  profile,
  about,
  currentWork,
  projects,
  experience,
  skills,
  achievements,
} from './src/data/portfolio.js';

const SITE = 'https://ashish-k-portfoolio.vercel.app';

// 1. Pre-render
const file = 'dist/index.html';
const template = readFileSync(file, 'utf8');
if (!template.includes('<!--app-html-->')) {
  throw new Error('Placeholder <!--app-html--> not found in dist/index.html');
}
writeFileSync(file, template.replace('<!--app-html-->', render()));
rmSync('dist-ssr', { recursive: true, force: true });

// 2. llms.txt
const jobs = [
  {
    role: currentWork.role,
    company: currentWork.title.replace(', @ ', ', '),
    period: currentWork.period,
    subtitle: currentWork.subtitle?.trim(),
    description: currentWork.description,
    points: currentWork.highlights,
    stack: currentWork.stack,
  },
  ...experience.map((e) => ({ ...e, points: e.work })),
];

const lines = [
  `# ${profile.name}`,
  '',
  `> ${profile.title}. ${profile.intro}`,
  '',
  `Website: ${SITE}/`,
  `Email: ${profile.email}`,
  `GitHub: ${profile.github}`,
  `LinkedIn: ${profile.linkedin}`,
  `Resume: ${profile.resume}`,
  '',
  '## Experience',
  '',
  ...jobs.flatMap((j) => [
    `### ${j.role}, ${j.company} (${j.period})`,
    j.subtitle ? `Project: ${j.subtitle}` : null,
    '',
    j.description,
    '',
    ...(j.points || []).map((p) => `- ${p}`),
    j.stack?.length ? `\nStack: ${j.stack.join(', ')}` : null,
    '',
  ]),
  '## Projects',
  '',
  ...projects.flatMap((p) => [
    `### ${p.title.trim()} (${p.category})`,
    '',
    p.blurb,
    '',
    ...p.bullets.map((b) => `- ${b}`),
    '',
    `Stack: ${p.stack.join(', ')}`,
    p.link ? `Code: ${p.link}` : null,
    p.demo ? `Live: ${p.demo}` : null,
    '',
  ]),
  '## Skills',
  '',
  ...skills.map((g) => `- ${g.group}: ${g.items.join(', ')}`),
  '',
  '## Certifications and courses',
  '',
  ...achievements.map((a) => `- ${a.title}, ${a.issuer}${a.link ? `: ${a.link}` : ''}`),
  '',
  '## Education',
  '',
  ...about.education.map((e) => `- ${e.degree}, ${e.school} (${e.years.replace(/\s*—\s*/, ' to ')})`),
  '',
];

const text = lines.filter((l) => l !== null).join('\n');
writeFileSync('dist/llms.txt', text);
writeFileSync('dist/llm.txt', text);

console.log('Pre-rendered dist/index.html and wrote dist/llms.txt');
