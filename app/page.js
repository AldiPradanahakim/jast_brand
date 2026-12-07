import { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BrandMarquee from '@/components/BrandMarquee';
import Featured from '@/components/Featured';
import Catalog from '@/components/Catalog';
import BrandGrid from '@/components/BrandGrid';
import HowItWorks from '@/components/HowItWorks';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

function CatalogFallback() {
  return (
    <section id="katalog" className="container-x scroll-mt-24 py-16 md:py-24">
      <div className="h-4 w-24 rounded-full shimmer" />
      <div className="mt-4 h-9 w-80 max-w-full rounded-xl shimmer" />
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="aspect-[4/5] rounded-2xl border border-[#26262b] shimmer" />
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandMarquee />
        <Featured />
        <Suspense fallback={<CatalogFallback />}>
          <Catalog />
        </Suspense>
        <BrandGrid />
        <HowItWorks />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
