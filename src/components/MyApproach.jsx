import React from 'react';

const APPROACH_STEPS = [
  'Understand the problem before choosing the solution.',
  'Evaluate the available technologies and approaches.',
  'Design solutions with reliability and scalability in mind.',
  'Build, test, and continuously improve.',
  'Focus on practical outcomes and long-term value.',
];

export default function MyApproach() {
  return (
    <section id="approach" className="px-6 py-20 md:py-28 max-w-7xl mx-auto border-b border-[#E7DFD5]">
      <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-4xl md:text-5xl text-[#24211E] font-bold mb-12">
        My Approach
      </h2>
      <ol className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {APPROACH_STEPS.map((step, index) => (
          <li
            key={step}
            className="border border-[#E7DFD5] bg-white p-6 flex flex-col gap-4"
          >
            <span className="font-['Epilogue',var(--font-epilogue),sans-serif] text-sm font-bold uppercase tracking-widest text-[#AA4B27]">
              0{index + 1}
            </span>
            <p className="font-['Literata',var(--font-literata),serif] text-lg text-[#24211E] leading-relaxed">
              {step}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
