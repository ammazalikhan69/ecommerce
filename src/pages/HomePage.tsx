import { lazy, Suspense } from "react";
import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import HorizontalMarketplace from "../components/HorizontalMarketplace";

const About = lazy(() => import("../components/About"));
const WhyUs = lazy(() => import("../components/WhyUs"));
const Process = lazy(() => import("../components/Process"));
const Stats = lazy(() => import("../components/Stats"));
const Testimonials = lazy(() => import("../components/Testimonials"));
const FAQ = lazy(() => import("../components/FAQ"));
const FinalCTA = lazy(() => import("../components/FinalCTA"));

function SectionSkeleton() {
  return <div className="w-full py-24 bg-background" aria-hidden="true" />;
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <HorizontalMarketplace />
      <Suspense fallback={<SectionSkeleton />}>
        <About />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <WhyUs />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <Process />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <Stats />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <Testimonials />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <FAQ />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <FinalCTA />
      </Suspense>
    </main>
  );
}
