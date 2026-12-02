import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { siteConfig } from '@/config/site';

export default function MatrixPage() {
  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#24211E] selection:bg-[#AA4B27] selection:text-[#FAF6F0]">
      <Navbar />
      <main id="main-content" className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 font-['Epilogue',var(--font-epilogue),sans-serif] text-xs uppercase tracking-widest text-[#3C4A3E]"
        >
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[#AA4B27] transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-bold text-[#24211E]">
              Skills &amp; Toolkit
            </li>
          </ol>
        </nav>

        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-['Epilogue',var(--font-epilogue),sans-serif] text-sm font-bold uppercase tracking-widest text-[#24211E] border-b-2 border-transparent hover:border-[#AA4B27] hover:text-[#AA4B27] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Home
          </Link>
        </div>

        <div className="mb-16 max-w-2xl">
          <p className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#AA4B27] mb-4">
            Skills &amp; Tools &bull; Last updated: {siteConfig.routes.matrix.dateModified}
          </p>
          <h1 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-5xl md:text-6xl font-bold tracking-tight text-[#24211E] leading-tight mb-6">
            Skills &amp; Technical Matrix
          </h1>
          <p className="font-['Literata',var(--font-literata),serif] text-xl text-[#3C4A3E] leading-relaxed">
            Technologies used across {siteConfig.person.name}&apos;s shipped AI, cloud, desktop, and full-stack web projects.
          </p>
        </div>

        <div className="space-y-0 divide-y divide-[#E7DFD5]">
          {siteConfig.skills.map((section) => (
            <section key={section.id} className="py-12">
              <div className="mb-8">
                <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-2xl md:text-3xl font-bold text-[#24211E] mb-2">
                  {section.area}
                </h2>
                <p className="font-['Literata',var(--font-literata),serif] text-base italic text-[#3C4A3E]">
                  {section.note}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {section.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-start gap-3 p-4 border border-[#E7DFD5] bg-white hover:border-[#AA4B27]/50 hover:bg-[#FAF6F0] transition-colors"
                  >
                    <span className="mt-0.5 flex-shrink-0">
                      <Check className="w-4 h-4 text-[#AA4B27]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-['Epilogue',var(--font-epilogue),sans-serif] font-bold text-[#24211E] text-sm">
                        {tool.name}
                      </p>
                      <p className="font-['Literata',var(--font-literata),serif] text-sm text-[#3C4A3E] mt-0.5 leading-snug">
                        {tool.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16 pt-12 border-t-2 border-[#24211E]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-2xl font-bold text-[#24211E] mb-2">
                Want to work together?
              </h2>
              <p className="font-['Literata',var(--font-literata),serif] text-[#3C4A3E] text-lg">
                {siteConfig.person.availability}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-[#24211E] text-[#FAF6F0] font-['Epilogue',var(--font-epilogue),sans-serif] uppercase tracking-widest text-sm font-bold hover:bg-[#AA4B27] transition-colors whitespace-nowrap"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
