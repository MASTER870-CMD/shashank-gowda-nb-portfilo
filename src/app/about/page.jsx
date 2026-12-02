import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { siteConfig } from '@/config/site';

export default function AboutPage() {
  const { person, faqs, routes } = siteConfig;

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#24211E] selection:bg-[#AA4B27] selection:text-[#FAF6F0] flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1 w-full max-w-4xl mx-auto px-6 py-16 md:py-24">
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
              About
            </li>
          </ol>
        </nav>

        <h1 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-5xl md:text-7xl font-bold mb-4">
          About {person.name}
        </h1>
        <p className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#3C4A3E] mb-12">
          Last updated: {routes.about.dateModified}
        </p>

        <div className="space-y-12">
          {/* Quick Facts Block for AEO */}
          <aside
            aria-label="Quick facts about Shashank Gowda NB"
            className="border-2 border-[#24211E] bg-white p-6 md:p-8"
          >
            <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xl font-bold mb-4 text-[#AA4B27] uppercase tracking-wider">
              Quick Facts
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-['Literata',var(--font-literata),serif] text-base">
              <div>
                <dt className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#3C4A3E]">Name</dt>
                <dd className="font-bold text-[#24211E]">{person.name}</dd>
              </div>
              <div>
                <dt className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#3C4A3E]">Role</dt>
                <dd className="font-bold text-[#24211E]">{person.jobTitle}</dd>
              </div>
              <div>
                <dt className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#3C4A3E]">Location</dt>
                <dd className="text-[#24211E]">{person.location.label}</dd>
              </div>
              <div>
                <dt className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#3C4A3E]">Education</dt>
                <dd className="text-[#24211E]">{person.education.program}, {person.education.institution}</dd>
              </div>
              <div>
                <dt className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#3C4A3E]">Email</dt>
                <dd>
                  <a href={`mailto:${person.email}`} className="text-[#AA4B27] font-bold hover:underline">
                    {person.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xs font-bold uppercase tracking-widest text-[#3C4A3E]">Availability</dt>
                <dd className="text-[#24211E]">Full-time, freelance &amp; consulting</dd>
              </div>
            </dl>
          </aside>

          {/* 40-60 word direct answer */}
          <section>
            <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-3xl font-bold mb-4 text-[#AA4B27]">
              Who is {person.name}?
            </h2>
            <p className="font-['Literata',var(--font-literata),serif] text-xl leading-relaxed text-[#24211E]">
              {person.directAnswer}
            </p>
          </section>

          <section>
            <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-3xl font-bold mb-4 text-[#AA4B27]">
              What does he build?
            </h2>
            <p className="font-['Literata',var(--font-literata),serif] text-xl leading-relaxed text-[#3C4A3E] mb-6">
              His engineering work spans AI applications, cloud automation, custom Linux systems, and full-stack web software.
            </p>
            <div className="overflow-x-auto border-2 border-[#24211E] bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#24211E] bg-[#FAF6F0] font-['Epilogue',var(--font-epilogue),sans-serif] text-xs uppercase tracking-widest text-[#24211E]">
                    <th className="p-4">Domain</th>
                    <th className="p-4">Core Stack</th>
                    <th className="p-4">Representative Project</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E7DFD5] font-['Literata',var(--font-literata),serif] text-base">
                  <tr>
                    <td className="p-4 font-bold">AI &amp; FinTech Guardrails</td>
                    <td className="p-4 text-[#3C4A3E]">Python, FastAPI, Gemini, Next.js, Razorpay API</td>
                    <td className="p-4">
                      <Link href="/projects/razorrecover-ai-ai-powered-payment-failure-recovery-revenue-risk-platform" className="text-[#AA4B27] font-bold hover:underline">
                        RazorRecover AI
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold">Cloud &amp; DevOps Automation</td>
                    <td className="p-4 text-[#3C4A3E]">AWS, Kubernetes, Terraform, Docker, GitHub Actions</td>
                    <td className="p-4">
                      <Link href="/projects/cloudforge-ai-powered-devops-cloud-automation-platform" className="text-[#AA4B27] font-bold hover:underline">
                        CloudForge
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold">Systems &amp; Desktop Software</td>
                    <td className="p-4 text-[#3C4A3E]">Linux (Xubuntu), Bash/Zsh, Python, CustomTkinter, FFmpeg</td>
                    <td className="p-4">
                      <Link href="/projects/voktra-os" className="text-[#AA4B27] font-bold hover:underline">
                        Voktra OS
                      </Link>
                      {' / '}
                      <Link href="/projects/easy-video-converter-free-windows-vob-to-mp4-batch-converter" className="text-[#AA4B27] font-bold hover:underline">
                        Easy Video Converter
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold">Full-Stack Web &amp; RAG</td>
                    <td className="p-4 text-[#3C4A3E]">React, Next.js, Firebase Firestore, PDF.js, Gemini API</td>
                    <td className="p-4">
                      <Link href="/projects/docuchat-ai-pdf-analyzer" className="text-[#AA4B27] font-bold hover:underline">
                        DocuChat AI
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-3xl font-bold mb-4 text-[#AA4B27]">
              Explore Work &amp; Technical Stack
            </h2>
            <p className="font-['Literata',var(--font-literata),serif] text-xl leading-relaxed text-[#3C4A3E] mb-6">
              Browse the full project archive with problem, architecture, and outcome notes, or review the complete technical matrix.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-block px-8 py-4 bg-[#24211E] text-[#FAF6F0] font-['Epilogue',var(--font-epilogue),sans-serif] uppercase tracking-widest text-sm font-bold hover:bg-[#AA4B27] transition-colors"
              >
                Explore All {siteConfig.projects.length} Projects
              </Link>
              <Link
                href="/matrix"
                className="inline-block px-8 py-4 bg-transparent border-2 border-[#24211E] text-[#24211E] font-['Epilogue',var(--font-epilogue),sans-serif] uppercase tracking-widest text-sm font-bold hover:border-[#AA4B27] hover:text-[#AA4B27] transition-colors"
              >
                View Skills &amp; Toolkit
              </Link>
            </div>
          </section>

          {/* Visible FAQ Section matching FAQPage JSON-LD */}
          <section className="pt-12 border-t border-[#E7DFD5]">
            <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-3xl font-bold mb-8 text-[#24211E]">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.question} className="border border-[#E7DFD5] bg-white p-6">
                  <h3 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-lg font-bold text-[#24211E] mb-2">
                    {faq.question}
                  </h3>
                  <p className="font-['Literata',var(--font-literata),serif] text-base text-[#3C4A3E] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="pt-12 mt-12 border-t border-[#E7DFD5]">
            <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-3xl font-bold mb-6 text-[#24211E]">
              Official Profiles &amp; Contact
            </h2>
            <div className="flex flex-wrap gap-4 items-center">
              <a
                href={person.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-['Epilogue',var(--font-epilogue),sans-serif] uppercase tracking-widest text-sm font-bold border-b-2 border-transparent hover:border-[#AA4B27] hover:text-[#AA4B27] transition-colors"
              >
                GitHub (MASTER870-CMD)
              </a>
              <span className="text-[#3C4A3E]" aria-hidden="true">&mdash;</span>
              <a
                href={person.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-['Epilogue',var(--font-epilogue),sans-serif] uppercase tracking-widest text-sm font-bold border-b-2 border-transparent hover:border-[#AA4B27] hover:text-[#AA4B27] transition-colors"
              >
                LinkedIn Profile
              </a>
              <span className="text-[#3C4A3E]" aria-hidden="true">&mdash;</span>
              <Link
                href="/contact"
                className="font-['Epilogue',var(--font-epilogue),sans-serif] uppercase tracking-widest text-sm font-bold border-b-2 border-transparent hover:border-[#AA4B27] hover:text-[#AA4B27] transition-colors"
              >
                Contact Form &amp; Email
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
