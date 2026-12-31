import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';

export default function Hero() {
  return (
    <section className="px-6 py-16 md:py-24 max-w-7xl mx-auto border-b border-[#E7DFD5]">
      <div className="flex flex-col-reverse md:flex-row gap-12 items-start">
        <div className="flex-1 space-y-8">
          <h1 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-5xl md:text-7xl lg:text-8xl text-[#24211E] font-bold leading-[1.1] tracking-tight uppercase">
            SHASHANK GOWDA NB
          </h1>
          <h2 className="text-xl md:text-3xl text-[#AA4B27] font-['Epilogue',var(--font-epilogue),sans-serif] font-bold tracking-tight">
            Technology • Engineering • Infrastructure • Innovation
          </h2>
          <p className="text-xl md:text-2xl text-[#24211E] font-['Literata',var(--font-literata),serif] leading-relaxed max-w-2xl">
            A multidisciplinary technology professional based in Bengaluru, Karnataka, India, with a background in computer technology, IT infrastructure, software engineering, cloud computing, and intelligent automation.
          </p>
          <p className="text-lg md:text-xl text-[#3C4A3E] font-['Literata',var(--font-literata),serif] leading-relaxed max-w-2xl">
            I work across disciplines to understand complex challenges, develop practical solutions, and build systems that deliver measurable value. My interests span technology, infrastructure, engineering, business systems, automation, and emerging innovations.
          </p>
          <p className="text-[#3C4A3E] italic font-['Literata',var(--font-literata),serif] text-lg md:text-xl max-w-2xl">
            Bengaluru, Karnataka, India · Technology · Engineering · Systems · Innovation
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="inline-block px-10 py-4 bg-[#AA4B27] text-[#FAF6F0] border-2 border-[#AA4B27] font-['Epilogue',var(--font-epilogue),sans-serif] uppercase tracking-wider text-base font-bold rounded-none hover:bg-transparent hover:text-[#AA4B27] transition-colors"
            >
              Explore My Work
            </Link>
            <Link
              href="/contact"
              className="inline-block px-10 py-4 bg-transparent text-[#24211E] border-2 border-[#24211E] font-['Epilogue',var(--font-epilogue),sans-serif] uppercase tracking-wider text-base font-bold rounded-none hover:bg-[#24211E] hover:text-[#FAF6F0] transition-colors"
            >
              Let&apos;s Connect
            </Link>
          </div>
        </div>
        <div className="relative w-full md:w-2/5 lg:w-1/3 shrink-0">
          <div className="aspect-[4/5] bg-[#F7F1E8] border border-[#E7DFD5] relative overflow-hidden rounded-none grayscale-[20%] sepia-[10%]">
            <Image
              src={siteConfig.person.image}
              alt={`${siteConfig.person.name}, ${siteConfig.person.jobTitle} in ${siteConfig.person.location.city}`}
              width={480}
              height={600}
              priority
              quality={75}
              className="w-full h-full object-cover rounded-none"
              sizes="(max-width: 768px) 92vw, 360px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
