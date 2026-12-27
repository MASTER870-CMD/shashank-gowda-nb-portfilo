'use client';
import React, { useState, useMemo, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, Github, ArrowLeft, Search, X, BookOpen, ChevronDown, ChevronUp, Filter } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

function normalizeCategory(raw = '') {
  const lower = raw.toLowerCase().trim();
  if (lower === 'ai') return 'AI';
  if (lower === 'web') return 'Web';
  if (lower === 'tools') return 'Tools';
  if (lower.includes('fintech') || lower.includes('payment')) return 'FinTech';
  if (lower.includes('devops') || lower.includes('cloud')) return 'DevOps';
  if (lower.includes('streaming') || lower.includes('high-performance')) return 'Streaming';
  if (lower.includes('ai') || lower.includes('machine learning') || lower.includes('vision') || lower.includes('generative')) return 'AI';
  if (lower.includes('web') || lower.includes('full-stack') || lower.includes('frontend')) return 'Web';
  if (lower.includes('tool') || lower.includes('security') || lower.includes('utility') || lower.includes('desktop')) return 'Tools';
  if (lower.includes('kernel') || lower.includes('system') || lower.includes('distributed') || lower.includes('backend')) return 'Systems';
  return 'Other';
}

const PRIMARY_CATEGORIES = ['All', 'AI', 'Web', 'Tools'];

export default function ProjectsArchiveClient({ initialProjects = [] }) {
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [showAllFilters, setShowAllFilters] = useState(false);

  const { normalizedProjects, allCategories, categoryCounts } = useMemo(() => {
    const mapped = initialProjects.map((p) => ({
      ...p,
      _normalizedCategory: normalizeCategory(p.category),
    }));

    const counts = {};
    mapped.forEach((p) => {
      counts[p._normalizedCategory] = (counts[p._normalizedCategory] || 0) + 1;
    });

    const allCats = [...new Set(mapped.map((p) => p._normalizedCategory))];
    const primarySet = new Set(PRIMARY_CATEGORIES);
    const secondary = allCats.filter((c) => !primarySet.has(c) && c !== 'All').sort();
    const ordered = [...PRIMARY_CATEGORIES.filter((c) => c === 'All' || allCats.includes(c)), ...secondary];

    return {
      normalizedProjects: mapped,
      allCategories: ordered,
      categoryCounts: { All: mapped.length, ...counts },
    };
  }, [initialProjects]);

  const primaryFilters = allCategories.filter((c) => PRIMARY_CATEGORIES.includes(c));
  const secondaryFilters = allCategories.filter((c) => !PRIMARY_CATEGORIES.includes(c));

  const filteredProjects = useMemo(() => {
    let result = filter === 'All'
      ? normalizedProjects
      : normalizedProjects.filter((p) => p._normalizedCategory === filter);

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.stack.some((t) => t.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q) ||
          p._normalizedCategory.toLowerCase().includes(q)
      );
    }
    return result;
  }, [normalizedProjects, filter, search]);

  const handleFilterClick = useCallback((cat) => {
    setFilter(cat);
    setSearch('');
  }, []);

  const FilterButton = ({ cat, isActive }) => (
    <button
      type="button"
      onClick={() => handleFilterClick(cat)}
      className={`inline-flex items-center gap-2 px-5 py-2.5 font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest border-2 transition-all duration-300 ${
        isActive
          ? 'bg-[#24211E] text-[#FAF6F0] border-[#24211E] shadow-md'
          : 'bg-transparent text-[#24211E] border-[#24211E] hover:bg-[#24211E]/10'
      }`}
    >
      {cat}
      <span
        className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full transition-colors duration-300 ${
          isActive ? 'bg-[#AA4B27] text-[#FAF6F0]' : 'bg-[#24211E]/15 text-[#24211E]'
        }`}
      >
        {categoryCounts[cat] || 0}
      </span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#24211E] flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="px-6 py-16 md:py-24 max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-10 font-['Epilogue',var(--font-epilogue),sans-serif] text-xs uppercase tracking-widest text-[#3C4A3E]">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-[#AA4B27] transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-bold text-[#24211E]">Projects</li>
            </ol>
          </nav>

          <div className="mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-3 font-['Epilogue',var(--font-epilogue),sans-serif] text-sm font-bold uppercase tracking-widest text-[#24211E] border-2 border-[#24211E] px-6 py-3 hover:bg-[#24211E] hover:text-[#FAF6F0] transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
              Back to Home
            </Link>
          </div>

          <div className="mb-16">
            <h1 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-5xl md:text-7xl font-bold tracking-tight mb-6">
              Projects Archive
            </h1>
            <p className="font-['Literata',var(--font-literata),serif] text-xl md:text-2xl text-[#3C4A3E] max-w-2xl leading-relaxed">
              {initialProjects.length} software engineering, AI, cloud automation, and web projects built by Shashank Gowda NB.
            </p>
          </div>

          <div className="mb-12">
            <div className="relative w-full md:max-w-md mb-6">
              <label htmlFor="project-search" className="sr-only">
                Search projects by name, technology, or category
              </label>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#24211E]/60" aria-hidden="true" />
              <input
                id="project-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, tech, category..."
                className="w-full pl-11 pr-10 py-3 border-2 border-[#24211E] bg-white text-[#24211E] font-['Epilogue',var(--font-epilogue),sans-serif] text-sm focus:outline-none focus:ring-2 focus:ring-[#AA4B27]/30 focus:border-[#AA4B27] placeholder:text-[#3C4A3E]/70 transition-all duration-200"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear project search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#24211E]/60 hover:text-[#AA4B27] hover:bg-[#AA4B27]/10 transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {primaryFilters.map((cat) => (
                <FilterButton key={cat} cat={cat} isActive={filter === cat} />
              ))}

              {showAllFilters &&
                secondaryFilters.map((cat) => (
                  <FilterButton key={cat} cat={cat} isActive={filter === cat} />
                ))}

              {secondaryFilters.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAllFilters((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#AA4B27] border-2 border-dashed border-[#AA4B27]/60 hover:border-[#AA4B27] hover:bg-[#AA4B27]/5 transition-all duration-300"
                >
                  <Filter className="w-3.5 h-3.5" aria-hidden="true" />
                  {showAllFilters ? 'Less' : `+${secondaryFilters.length} More`}
                  {showAllFilters ? (
                    <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>
          </div>

          {(search || filter !== 'All') && (
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <p className="font-['Epilogue',var(--font-epilogue),sans-serif] text-sm font-bold uppercase tracking-widest text-[#AA4B27]">
                {filteredProjects.length} result{filteredProjects.length !== 1 ? 's' : ''}
                {search ? ` for "${search}"` : ''}
                {filter !== 'All' ? ` in ${filter}` : ''}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setFilter('All');
                }}
                className="text-xs font-['Epilogue',var(--font-epilogue),sans-serif] font-bold uppercase tracking-widest text-[#3C4A3E] hover:text-[#AA4B27] underline underline-offset-2 transition-colors"
              >
                Clear All
              </button>
            </div>
          )}

          {filteredProjects.length === 0 ? (
            <div className="text-center py-20 border-2 border-dashed border-[#24211E]/30">
              <Search className="w-10 h-10 mx-auto mb-4 text-[#3C4A3E]" aria-hidden="true" />
              <p className="font-['Literata',var(--font-literata),serif] text-xl text-[#24211E] mb-2">
                No projects found.
              </p>
              <p className="font-['Epilogue',var(--font-epilogue),sans-serif] text-sm text-[#3C4A3E]">
                Try adjusting your search or filter criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setFilter('All');
                }}
                className="mt-6 px-5 py-2.5 font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest border-2 border-[#AA4B27] text-[#AA4B27] hover:bg-[#AA4B27] hover:text-[#FAF6F0] transition-colors"
              >
                Show All Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <article
                  key={project.slug}
                  className="group border-2 border-[#24211E] bg-[#FAF6F0] hover:bg-[#24211E] transition-colors duration-300 flex flex-col"
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Read the ${project.title} case study`}
                    className="relative w-full h-52 overflow-hidden border-b-2 border-[#24211E] group-hover:border-[#FAF6F0]/20 transition-colors bg-[#24211E]/5 flex items-center justify-center"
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

                  <div className="p-6 md:p-8 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4 gap-2">
                      <span className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#AA4B27] group-hover:text-[#FAF6F0]">
                        {project._normalizedCategory}
                      </span>
                      <span className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xs uppercase tracking-widest text-[#3C4A3E] group-hover:text-[#FAF6F0]/80 transition-colors">
                        {project.year}
                      </span>
                    </div>

                    <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-2xl font-bold mb-3 text-[#24211E] group-hover:text-[#FAF6F0] transition-colors">
                      <Link href={`/projects/${project.slug}`} className="hover:underline underline-offset-4">
                        {project.title}
                      </Link>
                    </h2>

                    <p className="font-['Literata',var(--font-literata),serif] text-base text-[#3C4A3E] group-hover:text-[#FAF6F0]/85 mb-6 line-clamp-3 leading-relaxed transition-colors flex-1">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-auto mb-6">
                      {project.stack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-1 border border-[#24211E]/30 group-hover:border-[#FAF6F0]/30 text-[10px] font-['Epilogue',var(--font-epilogue),sans-serif] uppercase font-bold tracking-widest text-[#24211E] group-hover:text-[#FAF6F0] transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                      {project.stack.length > 4 && (
                        <span className="px-2 py-1 text-[10px] font-['Epilogue',var(--font-epilogue),sans-serif] uppercase font-bold tracking-widest text-[#3C4A3E] group-hover:text-[#FAF6F0]/75">
                          +{project.stack.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="border-t-2 border-[#24211E] group-hover:border-[#FAF6F0]/20 transition-colors flex flex-wrap">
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
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
