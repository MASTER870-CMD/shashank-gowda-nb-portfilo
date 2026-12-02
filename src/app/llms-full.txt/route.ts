import { siteConfig } from '@/config/site';

export const dynamic = 'force-static';

export function GET() {
  const { person, siteUrl, skills, faqs, projects } = siteConfig;

  const skillsSection = skills
    .map(
      (s) =>
        `### ${s.area}\n\n${s.note}\n\n${s.tools
          .map((t) => `- **${t.name}**: ${t.detail}`)
          .join('\n')}`
    )
    .join('\n\n');

  const faqSection = faqs
    .map((f) => `### ${f.question}\n\n${f.answer}`)
    .join('\n\n');

  const projectsSection = projects
    .map((p) => {
      const links = [
        `- Case Study: ${siteUrl}/projects/${p.slug}`,
        p.repoUrl ? `- Repository: ${p.repoUrl}` : null,
        p.liveUrl ? `- Live URL: ${p.liveUrl}` : null,
      ]
        .filter(Boolean)
        .join('\n');

      return `### ${p.title}

- Category: ${p.category}
- Role: ${p.role}
- Date Modified: ${p.dateModified}
- Tech Stack: ${p.stack.join(', ')}
${links}

${p.summary}

${p.problem ? `**Problem:** ${p.problem}\n` : ''}
${p.solution ? `**What I Built:** ${p.solution}\n` : ''}
${p.outcome ? `**Outcome:** ${p.outcome}\n` : ''}`.trim();
    })
    .join('\n\n---\n\n');

  const content = `# ${person.name} — Complete Portfolio Reference

Last updated: ${siteConfig.lastUpdated}
Canonical Site: ${siteUrl}
Email: ${person.email}
Location: ${person.location.label}
Education: ${person.education.program}, ${person.education.institution}
GitHub: ${person.socials.github}
LinkedIn: ${person.socials.linkedin}

## Summary

${person.directAnswer}

${person.availability}

## Skills & Technical Stack

${skillsSection}

## Frequently Asked Questions

${faqSection}

## All Projects (${projects.length})

${projectsSection}
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
