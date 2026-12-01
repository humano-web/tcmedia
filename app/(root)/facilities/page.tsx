import type { Metadata } from "next";
import Title from "@/components/title";
import Hero from "./hero";
import Footer from "@/components/footer";
import { facilitiesContent } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Facilities",
};

const Facilities = () => {
  return (
    <>
      <Title name={facilitiesContent.title} description={facilitiesContent.intro} />
      <Hero />
      {/* <div className="bg-tcgreen/50 self-stretch 2xl:inline-flex justify-start items-start gap-2.5 min-h-screen snap-start snap-always pt-20">
      </div> */}
      <Footer />
    </>
  );
};

export default Facilities;
