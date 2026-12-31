'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/config/site';

export default function Footer() {
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      setIstTime(
        new Date().toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 60000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAF6F0] border-t border-[#E7DFD5] py-12 px-6">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 pb-12 border-b border-[#E7DFD5]">
        <div className="flex-1 space-y-4">
          <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-[#24211E] font-bold text-lg uppercase">
            {siteConfig.person.name}
          </h2>
          <p className="font-['Literata',var(--font-literata),serif] text-[#24211E] text-sm max-w-sm">
            Multidisciplinary Technology &amp; Engineering Professional
          </p>
          <p className="font-['Literata',var(--font-literata),serif] text-[#3C4A3E] text-sm max-w-sm">
            {siteConfig.person.location.label}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-col space-y-3 font-['Literata',var(--font-literata),serif] text-[#24211E] text-sm">
          <Link href="/" className="hover:text-[#AA4B27] transition-colors">Home</Link>
          <Link href="/about" className="hover:text-[#AA4B27] transition-colors">About {siteConfig.person.name}</Link>
          <Link href="/projects" className="hover:text-[#AA4B27] transition-colors">Projects &amp; Work</Link>
          <Link href="/matrix" className="hover:text-[#AA4B27] transition-colors">Skills &amp; Toolkit</Link>
          <Link href="/contact" className="hover:text-[#AA4B27] transition-colors">Contact</Link>
        </nav>

        <div className="flex flex-col space-y-3 font-['Literata',var(--font-literata),serif] text-[#24211E] text-sm">
          <a href={`mailto:${siteConfig.person.email}`} className="hover:text-[#AA4B27] transition-colors">
            Email ({siteConfig.person.email})
          </a>
          <a
            href={siteConfig.person.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#AA4B27] transition-colors"
          >
            GitHub
          </a>
          <a
            href={siteConfig.person.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#AA4B27] transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="max-w-4xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-['Epilogue',var(--font-epilogue),sans-serif] text-xs text-[#3C4A3E]">
        <div className="flex items-center gap-4">
          <span>&copy; 2026 {siteConfig.person.name}</span>
          <span>Bengaluru / IST{istTime ? ` — ${istTime}` : ''}</span>
        </div>
        <button
          type="button"
          onClick={scrollToTop}
          className="hover:text-[#AA4B27] transition-colors uppercase tracking-wider font-semibold"
        >
          Back to top &uarr;
        </button>
      </div>
    </footer>
  );
}
