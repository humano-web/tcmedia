import type { Metadata } from "next";
import Title from "@/components/title";
import { getVolunteerContent } from "@/content/site-content";
import Footer from "@/components/footer";
export const metadata: Metadata = {
    title: "Volunteer",
};
const Volunteer = async () => {
    const volunteerContent = await getVolunteerContent();

    return (

        <>
            <div>
                <Title name={volunteerContent.title} description={volunteerContent.intro} />
                <div className="w-full min-h-screen snap-start snap-always">
                    <div className="pt-48 mx-20">
                        <h2 className="w-1/2 text-7xl font-black mb-4 text-tcgreen-dark text-shadow-[-2px_2px_0_rgba(255,255,255,1),2px_2px_0_rgba(255,255,255,1),2px_-2px_0_rgba(255,255,255,1),-2px_-2px_0_rgba(255,255,255,1)] tracking-tight leading-15">{volunteerContent.subtitle}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {volunteerContent.opportunities.map((opportunity) => (
                                <div className="h-full bg-tcgreen border-4 border-tcgreen-dark p-4 rounded-2xl long-shadow-dark-green" key={opportunity.title}>
                                    <h3 className="text-4xl font-extrabold mb-2 tracking-tighter text-tcgreen-dark">{opportunity.title}</h3>
                                    <p className="text-xl mb-2 font-medium leading-tight">{opportunity.description}</p>
                                    <ul className="list-none ">
                                        {opportunity.details.map((detail, index) => (
                                            <li className="py-2 px-6 rounded-full bg-tcgreen-dark text-tcgreen-light mb-1" key={index}>{detail}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="py-8 text-center">
                        <h3 className="text-4xl font-extrabold mb-4 tracking-tighter text-tcgreen-dark">Steps to Volunteer</h3>
                        <ol className="list-decimal list-inside text-xl font-medium leading-tight">
                            {volunteerContent.steps.map((step, index) => (
                                <li key={index}>{step}</li>
                            ))}
                        </ol>
                    </div>
                </div>

                <Footer />
            </div>
        </>

    );
}

export default Volunteer;