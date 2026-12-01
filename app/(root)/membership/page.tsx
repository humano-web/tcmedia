import type { Metadata } from "next";
import Title from "@/components/title";
import { getMembershipContent } from "@/content/site-content";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Membership",
  keywords: ["membership", "plans", "perks", "join"],
  description: (await getMembershipContent()).intro,
};

export default async function MembershipPage() {
  const membershipContent = await getMembershipContent();
  const membershipSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["WebPage", "CollectionPage"],
        "@id": "https://tcmedia.org/membership",
        url: "https://tcmedia.org/membership",
        name: membershipContent.title,
        description: membershipContent.intro,
        isPartOf: { "@id": "https://tcmedia.org/#website" },
        about: { "@id": "https://tcmedia.org/#organization" },
        mainEntity: { "@id": "https://tcmedia.org/membership#service" },
      },
      {
        "@type": "WebSite",
        "@id": "https://tcmedia.org/#website",
        url: "https://tcmedia.org",
        name: "TCMedia",
        publisher: { "@id": "https://tcmedia.org/#organization" },
      },
      {
        "@type": "Organization",
        "@id": "https://tcmedia.org/#organization",
        name: "TCMedia",
        url: "https://tcmedia.org",
      },
      {
        "@type": "Service",
        "@id": "https://tcmedia.org/membership#service",
        name: "TCMedia membership",
        description: membershipContent.intro,
        provider: { "@id": "https://tcmedia.org/#organization" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Membership plans",
          itemListElement: membershipContent.plans.map((plan) => ({
            "@type": "Offer",
            name: plan.title,
            description: plan.description,
            priceSpecification: plan.title === "Media Maker"
              ? [
                  { "@type": "UnitPriceSpecification", price: 25, priceCurrency: "USD", unitText: "MONTH" },
                  { "@type": "UnitPriceSpecification", price: 275, priceCurrency: "USD", unitText: "YEAR" },
                ]
              : plan.title === "Non-Profit Organizations"
                ? [
                    { "@type": "UnitPriceSpecification", price: 50, priceCurrency: "USD", unitText: "MONTH" },
                    { "@type": "UnitPriceSpecification", price: 550, priceCurrency: "USD", unitText: "YEAR" },
                  ]
                : [
                    { "@type": "UnitPriceSpecification", price: 75, priceCurrency: "USD", unitText: "MONTH" },
                    { "@type": "UnitPriceSpecification", price: 825, priceCurrency: "USD", unitText: "YEAR" },
                  ],
            seller: { "@id": "https://tcmedia.org/#organization" },
          })),
        },
      },
    ],
  };

  return (
    <div className="h-entry">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(membershipSchema) }} />
      <span className="p-name sr-only">{membershipContent.title}</span>
      <span className="p-summary sr-only">{membershipContent.intro}</span>
      <div className="p-author h-card sr-only">
        <span className="p-name">TCMedia</span>
        <a className="u-url" href="https://tcmedia.org">https://tcmedia.org</a>
      </div>
      <Title name={membershipContent.title} description={membershipContent.intro} />
      <div className="bg-tcgreen-light min-h-screen  text-tcgreen-dark snap-start snap-always">
        <div className="">
          <div className="grid lg:grid-cols-4">
            <div className="p-6 text-lg flex flex-col justify-center">
              {membershipContent.note}
            </div>
            {membershipContent.plans.map((plan) => (
              <article key={plan.title} className="h-product group relative min-h-screen w-full [perspective:1000px]">
                <div
                  className="relative min-h-screen w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div
                    className="absolute inset-0 flex min-h-screen flex-col justify-center bg-tcgreen-dark/50 bg-[url('/6e18cc_56c1f5d2a08c465ba2d51a7d019deb8a~mv2.jpg')] bg-cover bg-center bg-blend-multiply px-4 text-tcgreen-light"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <h2 className="p-name text-6xl tracking-tighter font-black wrap-anywhere">{plan.title}</h2>
                  </div>

                  <div
                    className="absolute inset-0 flex min-h-screen flex-col justify-center bg-tcgreen px-6 text-tcgreen-dark [transform:rotateY(180deg)]"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <p className="text-sm uppercase tracking-[0.2em]">Membership perks</p>
                    <h3 className="mt-3 text-2xl font-black">{plan.title}</h3>
                    <p className="p-description sr-only">{plan.description}</p>
                    <p className="mt-2 text-lg font-bold">
                      {plan.price}
                      <span className="p-price sr-only">{plan.price.match(/\$(\d+)\/month/)?.[1]}</span>
                      <span className="p-price sr-only">{plan.price.match(/\$(\d+) annually/)?.[1]}</span>
                    </p>
                    <ul className="mt-5 list-disc space-y-2 pl-5 text-base">
                      {plan.details.map((detail) => (
                        <li key={`${plan.title}-${detail}`}>{detail}</li>
                      ))}
                    </ul>
                    <button className="mt-8 inline-flex w-fit items-center justify-center rounded-full bg-tcgreen-light px-5 py-2 text-sm font-bold uppercase tracking-wide text-tcgreen-dark transition-colors hover:bg-white">
                      Join now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
