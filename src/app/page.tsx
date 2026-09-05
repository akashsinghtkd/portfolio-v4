import SiteChrome from "@/components/SiteChrome";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollSvgPath from "@/components/ScrollSvgPath";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import HorizontalScroll from "@/components/HorizontalScroll";
import Projects from "@/components/Projects";
import WhyWorkWithMe from "@/components/WhyWorkWithMe";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

function Divider() {
  return (
    <div className="max-w-6xl mx-auto px-6" aria-hidden="true">
      <div className="h-px w-full bg-[var(--border-subtle)]" />
    </div>
  );
}

/**
 * Server Component. Every section below is rendered into the initial HTML so
 * that search engines, LLM crawlers and link previews see the real content
 * without executing JavaScript.
 */
export default function Home() {
  return (
    <>
      <SiteChrome />
      <Navbar />
      <SmoothScroll>
        <main id="main" className="relative z-10">
          <ScrollSvgPath />
          <Hero />
          <Divider />
          <About />
          <Divider />
          <Skills />
          <Divider />
          <Experience />
          <HorizontalScroll />
          <Projects />
          <Divider />
          <WhyWorkWithMe />
          <Divider />
          <Contact />
          <Footer />
        </main>
      </SmoothScroll>
    </>
  );
}
