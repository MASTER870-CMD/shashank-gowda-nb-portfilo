import React from 'react';

export default function Vision() {
  return (
    <section id="about" className="px-6 py-24 md:py-32 max-w-7xl mx-auto border-b border-[#E7DFD5]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-4xl md:text-5xl lg:text-6xl text-[#24211E] font-bold leading-tight mb-8">
            Bridging the gap between <span className="text-[#AA4B27]">raw research</span> and{' '}
            <span className="text-[#3C4A3E]">production systems.</span>
          </h2>
        </div>
        <div className="space-y-8 font-['Literata',var(--font-literata),serif] text-xl md:text-2xl text-[#24211E] leading-relaxed">
          <p>
            Strong software engineering is not just about writing code; it is about clear architecture, predictable behavior, and building systems that remain reliable in production.
          </p>
          <p>
            I focus on practical, privacy-conscious architectures — from AI-assisted payment recovery with deterministic policy guardrails to Windows desktop utilities and serverless RAG pipelines.
          </p>
          <p className="font-bold text-[#AA4B27]">
            Built to be understood, verified, and shipped.
          </p>
        </div>
      </div>
    </section>
  );
}
