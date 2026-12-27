import { siteConfig, ProjectItem, FAQItem } from '@/config/site';

const abs = (pathOrUrl: string): string => {
  if (!pathOrUrl) return siteConfig.siteUrl;
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const clean = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${siteConfig.siteUrl}${clean}`;
};

export function getPersonSchema() {
  const { person, siteUrl } = siteConfig;
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': person.id,
    name: person.name,
    alternateName: person.alternateName,
    url: siteUrl,
    image: {
      '@type': 'ImageObject',
      url: abs(person.image),
      caption: person.name,
    },
    jobTitle: person.jobTitle,
    description: person.directAnswer,
    email: `mailto:${person.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: person.location.city,
      addressRegion: person.location.region,
      addressCountry: person.location.countryCode,
    },
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: person.education.institution,
    },
    knowsAbout: person.knowsAbout,
    sameAs: person.sameAs,
  };
}

export function getWebSiteSchema() {
  const { siteUrl, siteName, person, routes, language } = siteConfig;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: siteName,
    url: siteUrl,
    description: routes.home.description,
    inLanguage: language,
    author: { '@id': person.id },
    publisher: { '@id': person.id },
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function getProfilePageSchema() {
  const { siteUrl, person, routes } = siteConfig;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${siteUrl}/about#profilepage`,
    url: `${siteUrl}/about`,
    name: routes.about.title,
    description: routes.about.description,
    dateModified: routes.about.dateModified,
    mainEntity: { '@id': person.id },
  };
}

export function getFAQSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getProjectsCollectionSchema(projects: ProjectItem[]) {
  const { siteUrl, person, routes } = siteConfig;
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteUrl}/projects#collection`,
    name: routes.projects.title,
    description: routes.projects.description,
    url: `${siteUrl}/projects`,
    author: { '@id': person.id },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${siteUrl}/projects/${project.slug}`,
        name: project.title,
      })),
    },
  };
}

export function getProjectDetailSchema(project: ProjectItem) {
  const { siteUrl, person } = siteConfig;
  const url = `${siteUrl}/projects/${project.slug}`;
  const safeImage =
    project.image && !project.image.startsWith('data:')
      ? abs(project.image)
      : abs(siteConfig.ogImage.url);

  const base: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': project.repoUrl ? 'SoftwareSourceCode' : 'CreativeWork',
    '@id': `${url}#work`,
    name: project.title,
    headline: project.title,
    description: project.summary,
    url,
    image: safeImage,
    author: { '@id': person.id },
    creator: { '@id': person.id },
    datePublished: project.datePublished,
    dateModified: project.dateModified,
    keywords: project.stack.join(', '),
    inLanguage: siteConfig.language,
  };

  if (project.repoUrl) {
    base.codeRepository = project.repoUrl;
    base.programmingLanguage = project.stack;
  }
  if (project.liveUrl) {
    base.sameAs = [project.liveUrl];
  }

  return base;
}

export function getMatrixPageSchema() {
  const { siteUrl, person, routes } = siteConfig;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${siteUrl}/matrix#webpage`,
    name: routes.matrix.title,
    description: routes.matrix.description,
    url: `${siteUrl}/matrix`,
    dateModified: routes.matrix.dateModified,
    about: { '@id': person.id },
  };
}

export function getContactPageSchema() {
  const { siteUrl, person, routes } = siteConfig;
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${siteUrl}/contact#contactpage`,
    name: routes.contact.title,
    description: routes.contact.description,
    url: `${siteUrl}/contact`,
    dateModified: routes.contact.dateModified,
    mainEntity: { '@id': person.id },
  };
}
