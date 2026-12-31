import React from 'react';

const CAPABILITIES = [
  {
    title: 'Technology & Software',
    description:
      'Developing digital applications, software solutions, platforms, and technology-driven products.',
  },
  {
    title: 'Cloud & Infrastructure',
    description:
      'Working with cloud environments, IT infrastructure, networking, Linux systems, deployment, and operational reliability.',
  },
  {
    title: 'Artificial Intelligence & Automation',
    description:
      'Exploring intelligent systems, AI integration, process automation, and solutions that improve efficiency.',
  },
  {
    title: 'Systems & Engineering',
    description:
      'Understanding complex systems, identifying technical challenges, designing practical approaches, and improving performance.',
  },
  {
    title: 'Business & Digital Solutions',
    description:
      'Applying technology to operational challenges, business processes, digital transformation, and productivity.',
  },
  {
    title: 'Research & Innovation',
    description:
      'Exploring emerging technologies, evaluating possibilities, and transforming promising ideas into practical implementations.',
  },
];

export default function WhatIDo() {
  return (
    <section id="what-i-do" className="px-6 py-20 md:py-28 max-w-7xl mx-auto border-b border-[#E7DFD5]">
      <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-4xl md:text-5xl text-[#24211E] font-bold mb-14">
        What I Do
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CAPABILITIES.map((item) => (
          <div
            key={item.title}
            className="border-2 border-[#24211E] bg-[#FAF6F0] p-8 flex flex-col justify-between"
          >
            <h3 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-xl font-bold text-[#AA4B27] mb-4">
              {item.title}
            </h3>
            <p className="font-['Literata',var(--font-literata),serif] text-lg text-[#24211E] leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
