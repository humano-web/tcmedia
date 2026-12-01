"use client";
import wowCircle from "@/components/wowCircle";
import Testimonial from "@/components/testimonial";
import HomeSection from "@/components/homeSection";
import { motion } from "framer-motion";
import Footer from "@/components/footer";
import Sponsors from "@/components/sponsors";


export default function Home() {

  const introText =
    "A Creative Media Production Studio In the South Sound".split("");

  return (
    <>
      {/* Donation hero section */}
      <div
        className="w-full min-h-screen px-7 2xl:pt-52 pb-12 flex flex-col 2xl:inline-flex justify-start items-center gap-0 relative bg-center bg-cover snap-start snap-always"
        style={{ backgroundImage: "url('/IMG_2539.webp')" }}
      >
        <div className="absolute top-0 left-0 flex flex-col-reverse items-center justify-center h-full p-8 bg-tcgreen-dark/60 dark:bg-tcgreen-dark/80 2xl:flex-row">
          <motion.div
            className="items-center justify-center hidden h-full gap-2 2xl:w-1/4 2xl:flex 2xl:flex-col"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div className="self-stretch justify-start text-white 2xl:text-4xl font-medium font-['Montserrat'] leading-8">
              <span>Help TCMedia with your donation</span>
            </motion.div>
            <div className="items-start self-stretch justify-start gap-6 p-8 bg-tcteal-light rounded-2xl 2xl:flex 2xl:flex-col">
              <div className="items-center self-stretch justify-start gap-2 h-7 2xl:inline-flex">
                <div className="items-center justify-center px-1 rounded-full size-6 bg-tcgreen 2xl:flex">
                  <div data-svg-wrapper className="relative">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M13.3333 4L6 11.3333L2.66666 8"
                        stroke="#FEFCFD"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
                <div className="items-start justify-start h-7 2xl:flex">
                  <div className="justify-start text-tcgreen-dark 2xl:text-xl font-semibold font-['Montserrat'] leading-7">
                    Choose amount
                  </div>
                </div>
              </div>
              <div className="items-start self-stretch justify-start gap-2 pr-0 h-9 2xl:inline-flex">
                <div className="items-center justify-center gap-2 px-4 py-2 border-2 rounded-lg 2xl:flex-1 h-9 bg-tcgreen-light border-tcgreen-dark 2xl:flex">
                  <div className="text-center justify-start text-tcgreen-dark 2xl:text-sm font-medium font-['Montserrat'] leading-5">
                    One-time
                  </div>
                </div>
                <div className="items-center justify-center gap-2 px-4 py-2 border-2 rounded-lg 2xl:flex-1 h-9 bg-tcgreen-light border-tcgreen-dark 2xl:flex">
                  <div className="text-center justify-start text-tcgreen-dark 2xl:text-sm font-medium font-['Montserrat'] leading-5">
                    Monthly
                  </div>
                </div>
                <div className="items-center justify-center gap-2 px-4 py-2 border-2 rounded-lg 2xl:flex-1 h-9 bg-tcgreen-light border-tcgreen-dark 2xl:flex">
                  <div className="text-center justify-start text-tcgreen-dark 2xl:text-sm font-medium font-['Montserrat'] leading-5">
                    Yearly
                  </div>
                </div>
              </div>
              <div className="relative self-stretch h-32 gap-4 2xl:grid 2xl:grid-cols-2">
                <div className="top-0 left-0 items-center content-center justify-center w-auto gap-2 px-4 py-2 border-2 rounded-lg h-14 bg-tcgreen-light border-tcgreen-dark 2xl:inline-flex">
                  <div className="text-center justify-start text-tcgreen-dark 2xl:text-lg font-semibold font-['Montserrat'] leading-7">
                    $1000
                  </div>
                </div>
                <div className="top-0 items-center justify-center w-auto gap-2 px-4 py-2 border-2 rounded-lg h-14 bg-tcgreen-light border-tcgreen-dark 2xl:inline-flex">
                  <div className="text-center justify-start text-tcgreen-dark 2xl:text-lg font-semibold font-['Montserrat'] leading-7">
                    $500
                  </div>
                </div>
                <div className="left-0 items-center justify-center w-auto gap-2 px-4 py-2 border-2 rounded-lg h-14 bg-tcgreen-light border-tcgreen-dark 2xl:inline-flex">
                  <div className="text-center justify-start text-tcgreen-dark 2xl:text-lg font-semibold font-['Montserrat'] leading-7">
                    $250
                  </div>
                </div>
                <div className="items-center justify-center w-auto gap-2 px-4 py-2 border-2 rounded-lg h-14 bg-tcgreen-light border-tcgreen-dark 2xl:inline-flex">
                  <div className="text-center justify-start text-tcgreen-dark 2xl:text-lg font-semibold font-['Montserrat'] leading-7">
                    $100
                  </div>
                </div>
              </div>
              <div className="self-stretch h-12 px-4 bg-tcgreen-light border-2 border-tcgreen-dark rounded-[10px] 2xl:inline-flex justify-start items-center gap-2">
                <div className="relative w-2 h-6">
                  <div className="absolute justify-start text-tcgreen-dark 2xl:text-base font-normal font-['Montserrat'] leading-6">
                    $
                  </div>
                </div>
                <div className="items-center justify-start h-6 overflow-hidden 2xl:flex-1 2xl:flex">
                  <input
                    type="number"
                    placeholder="Other"
                    className="justify-center text-black/50 2xl:text-base font-normal font-['Montserrat']"
                  />
                </div>
                <div className="relative w-8 h-6">
                  <div className="left-0 absolute justify-start text-gray-500 2xl:text-base font-normal font-['Montserrat'] leading-6">
                    USD
                  </div>
                </div>
              </div>
              <div className="items-start self-stretch justify-start h-12 gap-3 2xl:flex 2xl:flex-col">
                <div className="items-center self-stretch justify-start h-5 gap-3 2xl:inline-flex">
                  <div className="items-start justify-start h-5 gap-2 2xl:flex">
                    <input type="checkbox" className="w-5 h-5" />
                    <div className="justify-start text-tcgreen-dark 2xl:text-sm font-medium font-['Montserrat'] leading-5">
                      Add note/comment
                    </div>
                  </div>
                </div>
                <div className="items-center self-stretch justify-start h-5 gap-3 2xl:inline-flex">
                  <div className="items-start justify-start h-5 gap-2 2xl:flex">
                    <input type="checkbox" className="w-5 h-5" />
                    <div className="justify-start text-tcgreen-dark 2xl:text-sm font-medium font-['Montserrat'] leading-5">
                      Give in honor/memory
                    </div>
                  </div>
                </div>
              </div>
              <button className="relative self-stretch h-12 rounded-lg bg-tcteal-dark">
                <div className="text-center justify-start text-tcteal-light 2xl:text-xl font-semibold font-['Montserrat'] leading-5">
                  Continue
                </div>
              </button>
            </div>
          </motion.div>
          <motion.div
            className="gap-8 2xl:flex-1 2xl:w-3/4 2xl:h-full 2xl:inline-flex 2xl:flex-col 2xl:justify-center 2xl:items-end"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-row gap-2 pb-6 2xl:w-3/4 2xl:flex-col 2xl:justify-center 2xl:items-end 2xl:pb-0">
              <div className="text-right 2xl:justify-center 2xl:items-center text-tcgreen 2xl:text-8xl text-6xl font-black font-['Montserrat_Alternates'] 2xl:leading-16 leading-10 tracking-tighter">
                {introText.map((word, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.1, delay: index * 0.05 }}
                  >
                    {word}
                    {""}
                  </motion.span>
                ))}
              </div>
            </div>
            <div className="items-center justify-center gap-2 2xl:w-1/2 2xl:flex">
              <div className="2xl:flex-1 text-right justify-start text-white 2xl:text-2xl font-semibold font-['Montserrat'] 2xl:leading-7 leading-4">
                Professional studios, equipment, and media education — open to
                everyone in our community.
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Practical media learning section */}

      <HomeSection style="row" title="Practical Media Learning" desc="Media training benefits youth in Olympia in several important ways: Practicing Effective Communication, Confidence Building, Preparation and Practice for Real World Scenarios, Relationship Strengthening, Experience Handling Unexpected Situations" color="teal" main="IMG_5214.webp" tplace="left" lposy="top" rposy="bottom" ltext={false} rtext={false} wowpos="bottomleft" lani="left" rani="right" wowText="Learn Today!" />

      {/* Bring your ideas section */}

      <HomeSection style="col" title="Bring Your Ideas To US!" desc="Whether you need studio space rental, video training, or professional editing, our team is here to help. We make the process easy, friendly, and budget-friendly so you can focus on creating. Fill out the form below to get started today!" color="green" main="/bigfoot.webp" tplace="left" lposy="bottom" rposy="top" ltext={false} rtext={true} wowpos="topright" lani="top" rani="bottom" wowText="Inquire Now!" />

      {/* Volunteer callout section */}

      <HomeSection style="row" title="Be a Volunteer!" desc="Whether you need studio space rental, video training, or professional editing, our team is here to help. We make the process easy, friendly, and budget-friendly so you can focus on creating. Fill out the form below to get started today!" color="teal" main="/2017_-_Talk_Time_Day_1.webp" fpos="top" tplace="left" lposy="center" rposy="top" lposx="center" rposx="left" ltext={true} rtext={false} wowpos="bottomright" lani="top" rani="bottom" wowText="We want you!" />

      <Testimonial
        text="I can't wait to learn more and dedicate myself to the art of voiceover and performance with you all as a guide! You know what you're talking about and the TCMedia team sincerely wants to help me — that's like, the best combination ever!"
        author="Nicole Sharkody"
        color="teal"
      />

      {/* Facilities highlight section */}

      <HomeSection style="col" title="Our Facilities!" desc="Our largest studio, perfect for video production, photography, and live broadcasts." color="green" main="/467844118_1022005279939292_5373027106376561908_n.webp"
        fpos="top" tplace="center" lposy="bottom" rposy="top" lposx="left" rposx="right" ltext={true} rtext={false} wowpos="bottomleft" lani="top" rani="bottom" wowText="Visit!" />

      {/* Membership promotion section */}

      <HomeSection style="col" title="Be a Member!" desc="Gain exclusive access to our state-of-the-art production facilities, professional equipment, and hands-on training to bring your projects to life. Whether you're a seasoned creator or just starting out, TCMedia is here to support your media journey." color="teal" main="/Screenshot_2024-02-24_at_3_12_23_PM.webp" tplace="left" lposy="center" rposy="top" lposx="left" rposx="left" ltext={true} rtext={false} wowpos="centerright" lani="left" rani="bottom" wowText="Join!" />

      {/* Testimonial section */}
      <Testimonial
        text="I can't wait to learn more and dedicate myself to the art of voiceover and performance with you all as a guide! You know what you're talking about and the TCMedia team sincerely wants to help me — that's like, the best combination ever!"
        author="Nicole Sharkody"
        color="green"
      />
      <Sponsors />
      <Footer />
    </>
  );
}
