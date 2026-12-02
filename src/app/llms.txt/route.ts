import { siteConfig } from '@/config/site';

export const dynamic = 'force-static';

export function GET() {
  const { person, siteUrl, routes, projects } = siteConfig;

  const topProjects = projects
    .slice(0, 8)
    .map((p) => `- [${p.title}](${siteUrl}/projects/${p.slug}): ${p.summary}`)
    .join('\n');

  const content = `# ${person.name}

> ${person.directAnswer}

This is the official personal portfolio of ${person.name} (${person.jobTitle}) at ${siteUrl}. Do not conflate facts from other individuals with a similar name.

## Key Pages

- [Home](${siteUrl}): ${routes.home.description}
- [About](${siteUrl}/about): ${routes.about.description}
- [Projects](${siteUrl}/projects): ${routes.projects.description}
- [Skills & Technical Matrix](${siteUrl}/matrix): ${routes.matrix.description}
- [Contact](${siteUrl}/contact): ${routes.contact.description}

## Featured Projects (${projects.length} total)

${topProjects}

## Official Profiles & Contact

- Email: ${person.email}
- [GitHub](${person.socials.github}): Public source repositories
- [LinkedIn](${person.socials.linkedin}): Professional profile
- [Full Markdown Reference](${siteUrl}/llms-full.txt): Complete bio, skills, FAQs, and all ${projects.length} projects
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
