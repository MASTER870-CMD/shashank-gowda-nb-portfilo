'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { siteConfig } from '@/config/site';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
              Contact
            </li>
          </ol>
        </nav>

        <h1 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-5xl md:text-7xl font-bold mb-6">
          Initiate Contact
        </h1>
        <p className="font-['Literata',var(--font-literata),serif] text-xl md:text-2xl mb-16 text-[#3C4A3E]">
          Looking to build AI applications, cloud automation systems, desktop utilities, or full-stack websites? Reach out below.
        </p>

        {submitted && (
          <div role="status" className="mb-10 p-6 border-2 border-[#24211E] bg-white font-['Literata',var(--font-literata),serif] text-lg text-[#24211E]">
            Thank you. For the fastest response, you can also email{' '}
            <a href={`mailto:${siteConfig.person.email}`} className="text-[#AA4B27] font-bold underline">
              {siteConfig.person.email}
            </a>{' '}
            directly.
          </div>
        )}

        <form className="space-y-12" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex flex-col gap-3">
              <label
                htmlFor="contact-name"
                className="font-['Epilogue',var(--font-epilogue),sans-serif] text-sm font-bold uppercase tracking-widest text-[#AA4B27]"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                className="w-full bg-transparent border-b-2 border-[#24211E]/30 py-3 focus:outline-none focus:border-[#AA4B27] transition-colors font-['Literata',var(--font-literata),serif] text-xl text-[#24211E]"
                placeholder="Jane Doe"
                required
              />
            </div>
            <div className="flex flex-col gap-3">
              <label
                htmlFor="contact-email"
                className="font-['Epilogue',var(--font-epilogue),sans-serif] text-sm font-bold uppercase tracking-widest text-[#AA4B27]"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                className="w-full bg-transparent border-b-2 border-[#24211E]/30 py-3 focus:outline-none focus:border-[#AA4B27] transition-colors font-['Literata',var(--font-literata),serif] text-xl text-[#24211E]"
                placeholder="jane@company.com"
                required
              />
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <label
              htmlFor="contact-message"
              className="font-['Epilogue',var(--font-epilogue),sans-serif] text-sm font-bold uppercase tracking-widest text-[#AA4B27]"
            >
              Project Details &amp; Requirements
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              className="w-full bg-transparent border-b-2 border-[#24211E]/30 py-3 focus:outline-none focus:border-[#AA4B27] transition-colors font-['Literata',var(--font-literata),serif] text-xl text-[#24211E] resize-none"
              placeholder="Tell me about the architecture or solution you need built..."
              required
            />
          </div>
          <button
            type="submit"
            className="px-12 py-5 bg-[#AA4B27] text-[#FAF6F0] border-2 border-[#AA4B27] font-['Epilogue',var(--font-epilogue),sans-serif] uppercase tracking-widest text-sm font-bold rounded-none hover:bg-transparent hover:text-[#AA4B27] transition-colors w-full md:w-auto"
          >
            Transmit Signal
          </button>
        </form>

        <div className="mt-20 pt-8 border-t border-[#E7DFD5]">
          <p className="font-['Literata',var(--font-literata),serif] text-lg text-[#3C4A3E]">
            Direct email communication: <br className="md:hidden" />
            <a
              href={`mailto:${siteConfig.person.email}`}
              className="text-[#24211E] font-bold hover:text-[#AA4B27] hover:underline underline-offset-4 transition-colors"
            >
              {siteConfig.person.email}
            </a>
          </p>
        </div>

        <section className="mt-16 pt-12 border-t border-[#E7DFD5]">
          <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-3xl font-bold mb-8 text-[#24211E]">
            Common Questions
          </h2>
          <div className="space-y-6">
            {siteConfig.faqs.map((faq) => (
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
      </main>
      <Footer />
    </div>
  );
}
