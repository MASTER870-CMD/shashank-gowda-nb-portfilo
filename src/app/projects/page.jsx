import React from 'react';
import { siteConfig } from '@/config/site';
import ProjectsArchiveClient from './ProjectsArchiveClient';

export default function ProjectsPage() {
  return <ProjectsArchiveClient initialProjects={siteConfig.projects} />;
}
