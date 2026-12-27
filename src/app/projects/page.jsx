import React from 'react';
import { fetchProjects } from '@/lib/projects.service';
import ProjectsArchiveClient from './ProjectsArchiveClient';

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await fetchProjects();
  return <ProjectsArchiveClient initialProjects={projects} />;
}
