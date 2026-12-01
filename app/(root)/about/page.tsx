import type { Metadata } from "next";
import Title from "@/components/title";
import AboutTimeline from "@/components/about-timeline";
import { aboutContent } from "@/content/site-content";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <Title name={aboutContent.title} description="Our story, mission, and community access work."  />
      <div aria-label="TCMedia history" className="w-full min-h-screen snap-start snap-always">
        <div className="h-screen flex items-center justify-center relative">
          <h1 className="font-['Montserrat'] text-8xl font-bold uppercase tracking-[0.16em] text-tcteal-dark dark:text-tcteal-light w-full absolute xl:top-50 left-10 z-50" style={{ textShadow: "2px 2px 0px rgba(0, 0, 0, 1)" }}>
            Our story
          </h1>
          <AboutTimeline events={aboutContent.timeline} />
        </div>
      </div>
      <Footer />
    </>
  );
}
