import type { Metadata } from "next";
import Title from "@/components/title";
import Upcoming from './upcoming';
import Footer from "@/components/footer";
import { classPageContent } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Classes",
};

const ClassesPage = () => {
  return (
    <>
      <Title name={classPageContent.title} description={classPageContent.intro} />
      {/* <section className="bg-tcgreen-light px-6 pb-12 text-tcgreen-dark md:px-16">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-lg font-semibold">Media training benefits youth in Olympia in several important ways:</p>
          <ul className="grid gap-3 md:grid-cols-2">
            {classPageContent.benefits.map((benefit) => <li key={benefit} className="rounded-lg border-2 border-tcgreen-dark bg-white/40 px-4 py-3">{benefit}</li>)}
          </ul>
        </div>
      </section> */}
      <div className="bg-tcgreen-light self-stretch 2xl:inline-flex justify-start items-start gap-2.5">
        <Upcoming />
      </div>
      <Footer />

    </>
  );
};

export default ClassesPage;
