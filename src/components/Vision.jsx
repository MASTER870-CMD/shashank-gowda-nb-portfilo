import React from 'react';

export default function Vision() {
  return (
    <section id="about" className="px-6 py-20 md:py-28 max-w-7xl mx-auto border-b border-[#E7DFD5]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div>
          <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-4xl md:text-5xl lg:text-6xl text-[#24211E] font-bold leading-tight mb-6">
            Beyond Conventional <span className="text-[#AA4B27]">Boundaries</span>
          </h2>
        </div>
        <div className="space-y-6 font-['Literata',var(--font-literata),serif] text-xl md:text-2xl text-[#24211E] leading-relaxed">
          <p>
            I believe meaningful innovation happens when different disciplines come together.
          </p>
          <p>
            My approach combines technical understanding, analytical thinking, problem-solving, and practical execution to turn ideas into reliable solutions.
          </p>
          <p>
            Whether the challenge involves developing software, improving infrastructure, automating operations, integrating intelligent systems, or solving real-world business problems, I focus on understanding the bigger picture and delivering solutions that work.
          </p>
          <p className="font-bold text-[#AA4B27]">
            Think strategically. Engineer practically. Execute reliably.
          </p>
        </div>
      </div>
    </section>
  );
}
