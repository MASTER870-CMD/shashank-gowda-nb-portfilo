import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: '404 — Page Not Found',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#24211E] flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1 flex flex-col justify-center items-center text-center px-6 py-24">
        <h1 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-8xl md:text-9xl font-bold text-[#AA4B27] mb-4">
          404
        </h1>
        <h2 className="font-['Epilogue',var(--font-epilogue),sans-serif] text-3xl md:text-4xl text-[#24211E] font-bold mb-6">
          Page Not Found
        </h2>
        <p className="font-['Literata',var(--font-literata),serif] text-xl text-[#3C4A3E] max-w-lg mb-10">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/"
            className="px-8 py-3 bg-[#AA4B27] text-[#FAF6F0] font-['Epilogue',var(--font-epilogue),sans-serif] uppercase tracking-wider text-sm font-bold transition-colors hover:bg-transparent hover:text-[#AA4B27] border-2 border-[#AA4B27]"
          >
            Return to Home
          </Link>
          <Link
            href="/projects"
            className="px-8 py-3 bg-transparent text-[#24211E] font-['Epilogue',var(--font-epilogue),sans-serif] uppercase tracking-wider text-sm font-bold transition-colors hover:bg-[#24211E] hover:text-[#FAF6F0] border-2 border-[#24211E]"
          >
            Browse Projects
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
