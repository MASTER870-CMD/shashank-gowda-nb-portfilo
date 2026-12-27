import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import UniversalRenderer from '@/components/UniversalRenderer';
import { siteConfig, getRelatedProjects } from '@/config/site';
import { fetchProjectBySlug } from '@/lib/projects.service';
import { getProjectDetailSchema, getBreadcrumbSchema } from '@/lib/schema';

export const revalidate = 60;

export function generateStaticParams() {
  return siteConfig.projects.map((project) => ({
    slug: project.slug,
  }));
}

function formatMetaTitle(title) {
  const short = title.split('—')[0].split('|')[0].trim();
  // Keep combined title with template ("%s | Shashank Gowda NB") ~50-60 chars when possible
  if (short.length <= 39) return short;
  return short.slice(0, 36).trim() + '...';
}

function formatMetaDescription(summary) {
  const clean = summary.replace(/\s+/g, ' ').trim();
  if (clean.length <= 160) return clean;
  return clean.slice(0, 157).trim() + '...';
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const project = await fetchProjectBySlug(resolvedParams.slug);
  if (!project) return { title: 'Project Not Found' };

  const url = `${siteConfig.siteUrl}/projects/${project.slug}`;
  const title = formatMetaTitle(project.title);
  const description = formatMetaDescription(project.summary || project.desc || '');
  const ogImage =
    project.image && !project.image.startsWith('data:')
      ? project.image
      : siteConfig.ogImage.url;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${project.title} | ${siteConfig.siteName}`,
      description,
      url,
      type: 'article',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${project.title} — ${project.category} project by ${siteConfig.person.name}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${siteConfig.siteName}`,
      description,
      images: [ogImage],
    },
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const resolvedParams = await params;
  const project = await fetchProjectBySlug(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(project.slug, 3);
  const jsonLd = [
    getProjectDetailSchema(project),
    getBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
      { name: project.title, path: `/projects/${project.slug}` },
    ]),
  ];

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#24211E] flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="main-content" className="flex-1">
        <article className="px-6 py-12 md:py-20 max-w-7xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 font-['Epilogue',var(--font-epilogue),sans-serif] text-xs uppercase tracking-widest text-[#3C4A3E]"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#AA4B27] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/projects" className="hover:text-[#AA4B27] transition-colors">
                  Projects
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-bold text-[#24211E]">
                {project.title}
              </li>
            </ol>
          </nav>

          <div className="mb-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 font-['Epilogue',var(--font-epilogue),sans-serif] text-sm font-bold uppercase tracking-widest text-[#24211E] border-2 border-[#24211E] px-6 py-3 hover:bg-[#24211E] hover:text-[#FAF6F0] transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
              Back to All Projects
            </Link>
          </div>

          <header className="pb-12 border-b border-[#E7DFD5]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
              <div className="max-w-4xl">
                <p className="font-['Epilogue',var(--font-epilogue),sans-serif] text-sm font-bold uppercase tracking-widest text-[#3C4A3E] mb-4">
                  {project.category} &bull; {project.role} &bull; Last updated: {project.dateModified}
                </p>
                <h1 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-4xl md:text-6xl font-bold tracking-tight mb-6">
                  {project.title}
                </h1>
                <p className="font-['Literata',var(--font-literata),serif] text-xl md:text-2xl text-[#3C4A3E] leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="flex flex-col gap-4 shrink-0">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#AA4B27] text-[#FAF6F0] font-['Epilogue',var(--font-epilogue),sans-serif] text-sm font-bold uppercase tracking-widest hover:bg-[#24211E] transition-colors"
                  >
                    Open Live Deployment <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border-2 border-[#24211E] text-[#24211E] font-['Epilogue',var(--font-epilogue),sans-serif] text-sm font-bold uppercase tracking-widest hover:bg-[#24211E] hover:text-[#FAF6F0] transition-colors"
                  >
                    View GitHub Repository <Github className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-[#24211E]/5 border border-[#24211E]/20 font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest"
                >
                  {tech}
                </span>
              ))}
            </div>
          </header>

          <section className="py-12">
            <div className="relative w-full h-[45vh] md:h-[60vh] border-2 border-[#24211E] bg-[#24211E]/5 flex items-center justify-center overflow-hidden">
              <Image
                src={project.image || '/images/preview.png'}
                alt={`${project.title} — ${project.category} application interface`}
                width={1200}
                height={675}
                priority
                unoptimized={Boolean(project.image?.startsWith('data:'))}
                className="w-full h-full object-contain p-4 md:p-8"
              />
            </div>
          </section>

          <section className="py-12 max-w-4xl mx-auto border-t border-[#E7DFD5] space-y-12">
            {project.problem && (
              <div>
                <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-[#AA4B27] text-sm md:text-base font-bold uppercase tracking-widest mb-4">
                  Problem
                </h2>
                <UniversalRenderer content={project.problem} />
              </div>
            )}

            {project.solution && (
              <div>
                <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-[#AA4B27] text-sm md:text-base font-bold uppercase tracking-widest mb-4">
                  What I Built
                </h2>
                <UniversalRenderer content={project.solution} />
              </div>
            )}

            {project.outcome && (
              <div>
                <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-[#AA4B27] text-sm md:text-base font-bold uppercase tracking-widest mb-4">
                  Outcome &amp; Verification
                </h2>
                <UniversalRenderer content={project.outcome} />
              </div>
            )}
          </section>

          {relatedProjects.length > 0 && (
            <section className="pt-16 mt-12 border-t-2 border-[#24211E]">
              <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-3xl font-bold mb-8 text-[#24211E]">
                Related Projects
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProjects.map((rel) => (
                  <article key={rel.slug} className="border-2 border-[#24211E] bg-white p-6 flex flex-col justify-between">
                    <div>
                      <span className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#AA4B27] block mb-2">
                        {rel.category}
                      </span>
                      <h3 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xl font-bold text-[#24211E] mb-3">
                        {rel.title}
                      </h3>
                      <p className="font-['Literata',var(--font-literata),serif] text-sm text-[#3C4A3E] line-clamp-3 mb-6">
                        {rel.summary}
                      </p>
                    </div>
                    <Link
                      href={`/projects/${rel.slug}`}
                      className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#AA4B27] hover:text-[#24211E] underline underline-offset-4"
                    >
                      Read the {rel.title.split('—')[0].trim()} case study &rarr;
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
}
