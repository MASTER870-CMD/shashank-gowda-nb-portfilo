import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Vision from '../components/Vision';
import WhatIDo from '../components/WhatIDo';
import ProjectGrid from '../components/ProjectGrid';
import SkillsTeaser from '../components/SkillsTeaser';
import MyApproach from '../components/MyApproach';
import ContactTeaser from '../components/ContactTeaser';
import Footer from '../components/Footer';
import { siteConfig } from '@/config/site';
import { fetchProjects } from '@/lib/projects.service';

export const revalidate = 60;

export const metadata = {
  title: {
    absolute: siteConfig.routes.home.title,
  },
  description: siteConfig.routes.home.description,
  alternates: {
    canonical: siteConfig.siteUrl,
  },
  openGraph: {
    title: siteConfig.routes.home.title,
    description: siteConfig.routes.home.description,
    url: siteConfig.siteUrl,
    type: 'website',
  },
};

export default async function Home() {
  const projects = await fetchProjects();

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#24211E] selection:bg-[#AA4B27] selection:text-[#FAF6F0]">
      <Navbar />
      <main id="main-content">
        <Hero />
        <Vision />
        <WhatIDo />
        <ProjectGrid projects={projects} />
        <SkillsTeaser />
        <MyApproach />
        <ContactTeaser />
      </main>
      <Footer />
    </div>
  );
}
