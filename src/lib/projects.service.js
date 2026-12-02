import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from './firebase';
import { siteConfig, getProjectBySlug } from '@/config/site';

export function slugify(title = '') {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Returns canonical projects from siteConfig, formatted for UI & API consumers.
 * Also optionally merges any brand-new Firestore entries not yet in siteConfig.
 */
export function getCanonicalProjects() {
  return siteConfig.projects.map((p) => ({
    ...p,
    desc: p.summary,
    tech: p.stack,
    built: p.solution,
    learned: p.outcome,
    live: p.liveUrl || '#',
    code: p.repoUrl || '#',
    date: p.datePublished,
  }));
}

export async function fetchProjects() {
  const canonical = getCanonicalProjects();
  const knownSlugs = new Set(canonical.map((p) => p.slug));
  const knownIds = new Set(canonical.map((p) => p.id));

  try {
    if (!process.env.FIREBASE_PROJECT_ID) {
      return canonical;
    }
    const projectsRef = collection(db, 'projects');
    const q = query(projectsRef, orderBy('date', 'desc'));
    const querySnapshot = await getDocs(q);

    const extra = [];
    querySnapshot.forEach((d) => {
      const data = d.data();
      const title = (data.title || '').trim();
      const slug = slugify(title || d.id);
      if (!knownIds.has(d.id) && !knownSlugs.has(slug) && title) {
        const dateIso = (data.date || new Date().toISOString()).split('T')[0];
        extra.push({
          id: d.id,
          slug,
          title,
          summary: data.desc || '',
          desc: data.desc || '',
          category: data.category || 'Engineering',
          image: data.image || '/images/preview.png',
          liveUrl: data.live && data.live !== '#' ? data.live : null,
          repoUrl: data.code && data.code !== '#' ? data.code : null,
          live: data.live || '#',
          code: data.code || '#',
          date: dateIso,
          datePublished: dateIso,
          dateModified: dateIso,
          role: 'Developer',
          year: dateIso.slice(0, 4),
          stack: Array.isArray(data.tech) ? data.tech : [],
          tech: Array.isArray(data.tech) ? data.tech : [],
          problem: data.problem || '',
          solution: data.built || '',
          built: data.built || '',
          outcome: data.learned || '',
          learned: data.learned || '',
        });
      }
    });

    return [...extra, ...canonical];
  } catch {
    return canonical;
  }
}

export async function fetchProjectBySlug(slug) {
  const canonical = getProjectBySlug(slug);
  if (canonical) {
    return {
      ...canonical,
      desc: canonical.summary,
      tech: canonical.stack,
      built: canonical.solution,
      learned: canonical.outcome,
      live: canonical.liveUrl || '#',
      code: canonical.repoUrl || '#',
      date: canonical.datePublished,
    };
  }
  const all = await fetchProjects();
  return all.find((p) => p.slug === slug || p.id === slug) || null;
}
