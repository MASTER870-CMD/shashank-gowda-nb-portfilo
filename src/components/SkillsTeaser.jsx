import React from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site';

export default function SkillsTeaser() {
  return (
    <section id="toolkit" className="px-6 py-16 md:py-28 max-w-7xl mx-auto border-b border-[#E7DFD5]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
        <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-4xl md:text-5xl text-[#24211E] font-bold">
          Skills &amp; Capabilities
        </h2>
        <Link
          href="/matrix"
          className="font-['Epilogue',var(--font-epilogue),sans-serif] text-sm font-bold uppercase tracking-widest text-[#AA4B27] hover:text-[#24211E] transition-colors"
        >
          View Full Skills Matrix &rarr;
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {siteConfig.homeSkillColumns.map((col) => (
          <div key={col.title}>
            <h3
              className={`font-['Epilogue',var(--font-epilogue),sans-serif] text-sm font-bold uppercase tracking-wider mb-6 ${
                col.accent ? 'text-[#AA4B27]' : 'text-[#3C4A3E]'
              }`}
            >
              {col.title}
            </h3>
            <ul className="space-y-3 font-['Literata',var(--font-literata),serif] text-[#24211E] text-base">
              {col.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
