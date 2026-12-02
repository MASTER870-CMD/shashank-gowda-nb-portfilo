import React from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site';

export default function ContactTeaser() {
  return (
    <section id="contact" className="px-6 py-32 md:py-48 max-w-7xl mx-auto flex flex-col items-center text-center">
      <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-5xl md:text-7xl lg:text-8xl text-[#24211E] font-bold mb-8 tracking-tight">
        Let&apos;s build it.
      </h2>
      <p className="font-['Literata',var(--font-literata),serif] text-xl md:text-3xl text-[#24211E] max-w-3xl mb-16 leading-relaxed">
        Whether you need an AI-powered application, a cloud automation pipeline, or a full-stack web system — let&apos;s build it cleanly.
      </p>

      <div className="flex flex-col items-center gap-10 w-full">
        <a
          href={`mailto:${siteConfig.person.email}`}
          className="font-['Epilogue',var(--font-epilogue),sans-serif] text-2xl md:text-4xl lg:text-5xl text-[#24211E] hover:text-[#AA4B27] underline decoration-[#AA4B27]/40 hover:decoration-[#AA4B27] underline-offset-8 transition-colors break-all font-bold"
        >
          {siteConfig.person.email}
        </a>

        <div className="flex gap-10 font-['Literata',var(--font-literata),serif] text-[#24211E] text-xl">
          <a
            href={siteConfig.person.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#AA4B27] underline decoration-transparent hover:decoration-[#AA4B27] underline-offset-4 transition-colors"
          >
            GitHub
          </a>
          <a
            href={siteConfig.person.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#AA4B27] underline decoration-transparent hover:decoration-[#AA4B27] underline-offset-4 transition-colors"
          >
            LinkedIn
          </a>
        </div>

        <div className="pt-8">
          <Link
            href="/contact"
            className="inline-block px-12 py-5 bg-[#AA4B27] text-[#FAF6F0] border-2 border-[#AA4B27] font-['Epilogue',var(--font-epilogue),sans-serif] uppercase tracking-widest text-base font-bold rounded-none hover:bg-transparent hover:text-[#AA4B27] transition-colors"
          >
            Initiate Project
          </Link>
        </div>
      </div>
    </section>
  );
}
