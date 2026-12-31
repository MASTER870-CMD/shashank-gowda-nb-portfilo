import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, ArrowRight, Github, BookOpen } from 'lucide-react';

export default function ProjectGrid({ projects = [] }) {
  const featured = projects.slice(0, 4);

  return (
    <section id="work" className="py-20 md:py-32 bg-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-5xl md:text-7xl font-bold tracking-tight text-[#24211E] mb-6">
              Selected Work &amp; Projects
            </h2>
            <p className="font-['Literata',var(--font-literata),serif] text-xl md:text-2xl text-[#3C4A3E]">
              A collection of projects, technical implementations, experiments, and solutions demonstrating my approach to problem-solving, engineering, and innovation.
            </p>
          </div>
          <Link
            href="/projects"
            className="group flex items-center gap-4 text-[#AA4B27] font-['Epilogue',var(--font-epilogue),sans-serif] font-bold tracking-widest uppercase text-sm hover:text-[#24211E] transition-colors"
          >
            Explore All Projects <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {featured.map((project) => (
            <article
              key={project.slug}
              className="group border-2 border-[#24211E] bg-[#FAF6F0] hover:bg-[#24211E] transition-colors duration-300 flex flex-col justify-between"
            >
              <Link
                href={`/projects/${project.slug}`}
                aria-label={`Read the ${project.title} case study`}
                className="block relative w-full h-56 md:h-64 overflow-hidden border-b-2 border-[#24211E] group-hover:border-[#FAF6F0]/20 transition-colors bg-[#24211E]/5"
              >
                <Image
                  src={project.image || '/images/preview.png'}
                  alt={`${project.title} — ${project.category} project by Shashank Gowda NB`}
                  width={640}
                  height={360}
                  loading="lazy"
                  unoptimized={Boolean(project.image?.startsWith('data:'))}
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105 p-4"
                />
              </Link>

              <div className="p-8 lg:p-10 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6 gap-4">
                  <span className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#AA4B27] group-hover:text-[#FAF6F0]">
                    {project.category}
                  </span>
                  <span className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xs uppercase tracking-widest text-[#3C4A3E] group-hover:text-[#FAF6F0]/80 transition-colors shrink-0">
                    {project.year}
                  </span>
                </div>

                <Link href={`/projects/${project.slug}`}>
                  <h3 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-2xl lg:text-3xl font-bold mb-4 text-[#24211E] group-hover:text-[#FAF6F0] transition-colors cursor-pointer hover:underline decoration-2 underline-offset-4">
                    {project.title}
                  </h3>
                </Link>

                <p className="font-['Literata',var(--font-literata),serif] text-lg text-[#3C4A3E] group-hover:text-[#FAF6F0]/85 mb-10 line-clamp-3 leading-relaxed transition-colors">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.stack.slice(0, 6).map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 border border-[#24211E]/30 group-hover:border-[#FAF6F0]/30 text-xs font-['Epilogue',var(--font-epilogue),sans-serif] uppercase font-bold tracking-widest text-[#24211E] group-hover:text-[#FAF6F0] transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t-2 border-[#24211E] group-hover:border-[#FAF6F0]/20 flex flex-wrap transition-colors">
                <Link
                  href={`/projects/${project.slug}`}
                  className="flex-1 min-w-0 p-4 flex items-center justify-center gap-2 font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#24211E] group-hover:text-[#FAF6F0] border-r border-[#24211E]/20 group-hover:border-[#FAF6F0]/20 hover:bg-[#AA4B27] hover:!text-[#FAF6F0] transition-colors last:border-r-0"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">Read {project.title.split('—')[0].trim()} Case Study</span>
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-0 p-4 flex items-center justify-center gap-2 font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#24211E] group-hover:text-[#FAF6F0] border-r border-[#24211E]/20 group-hover:border-[#FAF6F0]/20 hover:bg-[#AA4B27] hover:!text-[#FAF6F0] transition-colors last:border-r-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">Live Demo<span className="sr-only"> for {project.title}</span></span>
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-0 p-4 flex items-center justify-center gap-2 font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#24211E] group-hover:text-[#FAF6F0] hover:bg-[#AA4B27] hover:!text-[#FAF6F0] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">Source Repo<span className="sr-only"> for {project.title}</span></span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
