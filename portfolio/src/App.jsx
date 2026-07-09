import { lazy, Suspense, memo } from "react";
import { LazyMotion, domAnimation, m } from "framer-motion";
import BackgroundGlow from "./components/ui/BackgroundGlow";
import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import { pageTransition } from "./utils/motion";

const About = lazy(() => import("./components/sections/About"));
const Skills = lazy(() => import("./components/sections/Skills"));
const Projects = lazy(() => import("./components/sections/Projects"));
const Statistics = lazy(() => import("./components/sections/Statistics"));
const Services = lazy(() => import("./components/sections/Services"));
const Contact = lazy(() => import("./components/sections/Contact"));
const Footer = lazy(() => import("./components/sections/Footer"));

function SectionFallback() {
  return <div className="min-h-[40vh]" aria-hidden="true" />;
}

function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-white antialiased">
        <BackgroundGlow />
        <m.div className="relative z-10" {...pageTransition}>
          <Navbar />
          <main>
            <Hero />
            <Suspense fallback={<SectionFallback />}>
              <About />
              <Skills />
              <Projects />
              <Statistics />
              <Services />
              <Contact />
            </Suspense>
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </m.div>
      </div>
    </LazyMotion>
  );
}

export default memo(App);
