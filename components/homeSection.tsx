"use client";
import { motion } from "framer-motion";
import wowCircle from "@/components/wowCircle";

const HomeSection = ({ style = "row", title = "Bring Your Ideas To Life With TCMedia!", desc = "Lorem ipsum dolor sit amet consectetur adipiscing elit. Consectetur adipiscing elit quisque faucibus ex sapien vitae. Ex sapien vitae pellentesque sem placerat in id. Placerat in id cursus mi pretium tellus duis. Pretium tellus duis convallis tempus leo eu aenean.", color = "green", main = "", fpos = "top", tplace = "right", lposx = "center", rposx = "center", lposy = "center", rposy = "center", ltext = false, rtext = false, wowpos = "topleft", lani = "top", rani = "bottom", wowText = "Text here!" }) => {
    const imageUrl = main
        ? main.startsWith("/") || main.startsWith("http")
            ? main
            : `/${main}`
        : undefined;

    return (

        <section className={`w-full relative min-h-screen px-12 2xl:pt-52 pb-12 flex flex-col 2xl:inline-flex justify-start items-center bg-center bg-cover snap-start snap-always`} style={{ backgroundImage: imageUrl ? `url("${imageUrl}")` : undefined }}>
            <div className={`absolute z-10 ${wowpos === "topleft" ? "left-40" : wowpos === "topright" ? "2xl:right-40 right-5 not-2xl:top-20" : wowpos === "bottomleft" ? "2xl:bottom-40 2xl:left-40 bottom-15 left-5" : wowpos === "bottomright" ? "2xl:bottom-40 bottom-20 2xl:right-40 right-5" : wowpos === "centerleft" ? "left-40 top-1/2 -translate-y-1/2" : wowpos === "centerright" ? "2xl:right-40 right-0 2xl:top-1/2 -translate-y-1/2 top-1/4" : ""} origin-center `}>
                {wowCircle(wowText, color, false, 0)}
            </div>

            {style === "row" ?
                <div className={`w-full tc${color}-tbg p-8 absolute left-0 top-0 h-full flex flex-col 2xl:flex-row gap-6 not-2xl:justify-center not-2xl:items-start`}>
                    <motion.div className={`2xl:w-1/2 text-tc${color} dark:text-tc${color}-light 2xl:h-full 2xl:pt-38 flex justify-start 2xl:${lposy === "top" ? "items-start" : lposy === "bottom" ? "items-end" : "items-center"} text-${ltext ? "left" : "right"}`}>

                        {tplace == "left" && style == "row" ? <motion.div className={`text-7xl md:text-9xl font-black text-tc${color} dark:text-tc${color}-light font-['Montserrat_Alternates'] leading-12 md:leading-24 tracking-tighter`}
                            initial={{ opacity: 0, [lani === "top" || lani === "bottom" ? "y" : "x"]: lani === "left" || lani === "top" ? 50 : -50 }}
                            whileInView={{ opacity: 1, [lani === "top" ? "y" : "x"]: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ amount: 0.8, once: true }}

                        >{title}</motion.div> :
                            <motion.div className="justify-start text-lg md:text-3xl font-medium font-['Montserrat'] leading-4 md:leading-8 tracking-normal"
                                initial={{ opacity: 0, [lani === "top" || lani === "bottom" ? "y" : "x"]: lani === "left" || lani === "top" ? 50 : -50 }}
                                whileInView={{ opacity: 1, [lani === "top" || lani === "bottom" ? "y" : "x"]: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ amount: 0.8, once: true }}
                            >{desc}</motion.div>
                        }
                    </motion.div>
                    <div className={`w-full 2xl:w-1/2 text-tc${color} dark:text-tc${color}-light 2xl:min-h-full 2xl:pt-38 flex 2xl:items-${rposy === "top" ? "start" : rposy === "bottom" ? "end items-start" : "center"} text-${rtext ? "right" : "left"}`}>
                        {tplace == "right" && style == "row" ? <motion.div className="text-7xl md:text-9xl font-black font-['Montserrat_Alternates'] leading-12 md:leading-24 tracking-tighter"
                            initial={{ opacity: 0, [rani === "top" || rani === "bottom" ? "y" : "x"]: rani === "left" || rani === "top" ? 50 : -50 }}
                            whileInView={{ opacity: 1, [rani === "top" || rani === "bottom" ? "y" : "x"]: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ amount: 0.8, once: true }}
                        >{title}</motion.div> :
                            <motion.div className="justify-start text-lg md:text-3xl font-medium font-['Montserrat'] leading-4 md:leading-8 tracking-normal"
                                initial={{ opacity: 0, [rani === "top" || rani === "bottom" ? "y" : "x"]: rani === "left" || rani === "top" ? 50 : -50 }}
                                whileInView={{ opacity: 1, [rani === "top" || rani === "bottom" ? "y" : "x"]: 0 }}

                                transition={{ duration: 0.5 }}
                                viewport={{ amount: 0.8, once: true }}
                            >{desc}</motion.div>
                        }
                    </div>
                </div>
                :
                <div className={`w-full tc${color}-tbg p-8 absolute left-0 top-0 h-full flex flex-col gap-6 ${tplace === "top" ? "justify-start" : tplace === "bottom" ? "justify-end" : "justify-center"} ${tplace === "left" ? "items-start" : tplace === "right" ? "items-end" : "items-center"}`}>
                    <motion.div className={` flex 2xl:w-1/2 h-1/6 ${color ? `text-tc${color}` : ""} dark:${color ? `text-tc${color}-light` : ""} text-7xl 2xl:text-9xl font-black font-['Montserrat_Alternates'] leading-14 2xl:leading-24 tracking-tighter ${lposy === "top" ? "items-start" : lposy === "bottom" ? "items-end" : "items-center"} ${lposx === "left" ? "text-left" : lposx === "right" ? "text-right" : "text-center"}`}
                        initial={{ opacity: 0, [lani === "top" || lani === "bottom" ? "y" : "x"]: lani === "left" || lani === "top" ? -50 : 50 }}
                        whileInView={{ opacity: 1, [lani === "top" || lani === "bottom" ? "y" : "x"]: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ amount: 0.8, once: true }}
                    >{title}</motion.div>
                    <motion.div className={`flex 2xl:w-1/2 h-1/6 2xl:h-1/4 ${color ? `text-tc${color}` : ""} dark:${color ? `text-tc${color}-light` : ""} text-lg 2xl:text-3xl font-medium font-['Montserrat'] leading-4 2xl:leading-8 tracking-normal ${rposy === "top" ? "items-start" : rposy === "bottom" ? "items-end" : "items-center"} ${rposx === "left" ? "text-left" : rposx === "right" ? "text-right" : "text-center"}`}
                        initial={{ opacity: 0, [lani === "top" || lani === "bottom" ? "y" : "x"]: lani === "left" || lani === "top" ? 50 : -50 }}
                        whileInView={{ opacity: 1, [lani === "top" || lani === "bottom" ? "y" : "x"]: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ amount: 0.8, once: true }}
                    >{desc}</motion.div>
                </div>
            }
        </section>
    );
}

export default HomeSection;
