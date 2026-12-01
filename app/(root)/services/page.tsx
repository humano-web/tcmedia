import type { Metadata } from "next";
import Title from "@/components/title";
import { servicesContent } from "@/content/site-content";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Services",
  description: servicesContent.intro,
  keywords: ["services", "pricing", "hours", "booking"],
};

export default function ServicesPage() {
  return (
    <>
      <Title name={servicesContent.title} description={servicesContent.intro} />
      <div className="w-full min-h-screen bg-tcgreen-light/75 px-6 pt-48 text-tcgreen-dark md:px-16 snap-start snap-always">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-3">
            {servicesContent.items.map((item) => (
              <article key={item.title} className="rounded-2xl border-4 border-tcgreen-dark bg-tcgreen p-6 shadow-[6px_6px_0px_0px_rgba(17,39,0,1)]">
                <h2 className="text-2xl font-black">{item.title}</h2>
                <p className="mt-2 text-xl font-bold">{item.price}</p>
                <p className="mt-4">{item.description}</p>
                {item.details && <ul className="mt-4 list-disc space-y-1 pl-5">{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
              </article>
            ))}
          </div>
          <section aria-labelledby="booking-information" className="my-6 rounded-2xl bg-tcgreen-dark/50 p-6">
            <div className="grid grid-cols-2 gap-4 text-base md:grid-cols-4">
              {servicesContent.hours.map((hour) => <p className="p-4 bg-tcgreen-dark text-tcgreen-light rounded-xl leading-snug" key={hour}>{hour}</p>)}
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
