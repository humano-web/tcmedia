"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Rental from "./rental";
import type { FacilitySpace } from "@/content/site-content";
import { facilitiesContent } from "@/content/site-content";
import ScrollCue from "@/components/scroll-cue";

const facilityImages = [
    "/6e18cc_f48b0f323c4d438694b27b3b4066a0cc~mv2.jpg",
    "/Controlroom.jpg",
    "/11062b_1c981f2b105f45f0b1af4c785a8fa074~mv2.jpg",
    "/classes.jpg",
    "/membership.jpg",
];

type FacilityHeroItem = FacilitySpace & {
    index: number;
    image: string;
};

const FacilityHero = ({ item, hasNext }: { item: FacilityHeroItem; hasNext: boolean }) => {
    const [expanded, setExpanded] = useState(false);
    const [footerVisible, setFooterVisible] = useState(false);
    const layoutId = `facility-hero-${item.index}`;

    useEffect(() => {
        if (!expanded) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setExpanded(false);
        };
        document.addEventListener("keydown", onKeyDown);
        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = originalOverflow;
        };
    }, [expanded]);

    useEffect(() => {
        const footer = document.getElementById("site-footer");
        const scrollContainer = document.querySelector("main");
        if (!footer || !scrollContainer) return;

        const observer = new IntersectionObserver(
            ([entry]) => setFooterVisible(entry.isIntersecting),
            { root: scrollContainer, threshold: 0.05 },
        );
        observer.observe(footer);
        return () => observer.disconnect();
    }, []);

    return (
        <section id={`facility-space-${item.index}`} className="relative z-0 flex min-h-screen w-full items-center justify-start snap-start snap-always overflow-hidden">
            <motion.div
                className="absolute inset-0 hidden bg-cover bg-center opacity-40 md:block"
                style={{ backgroundImage: `url(${item.image})`, backgroundAttachment: "fixed" }}
            />

            {expanded && (
                <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    aria-label="Close details"
                    className="fixed right-6 top-12 z-60 flex h-10 w-10 items-center justify-center rounded-full bg-tcgreen text-2xl font-bold text-tcgreen-dark short-shadow-green-dark hover:opacity-80 md:right-16 md:top-64 sha"
                >
                    &times;
                </button>
            )}

            <motion.button
                type="button"
                layoutId={layoutId}
                initial={{ opacity: 0, y: -50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ amount: 0.5, once: true }}
                onClick={expanded ? undefined : () => setExpanded(true)}
                className="z-10 flex h-full w-full cursor-pointer flex-col overflow-hidden text-left md:w-3/4 md:flex-row"
                aria-label={`View ${item.title} details`}
            >
                <div className="flex flex-1 flex-col items-start justify-center gap-8 px-8 py-10 md:px-12">
                    <div className="flex flex-col items-start gap-2">
                        <h2 className={`transition-all duration-500 text-4xl font-black leading-tight text-tcgreen-dark md:${!expanded ? 'text-9xl' : 'text-5xl'} tracking-tighter long-shadow-green-text `}>{item.title}</h2>                                <AnimatePresence>
                            {!expanded ? (
                                <div
                                    className="text-base leading-6 text-tcgreen-dark md:text-lg border-4 border-tcgreen-dark p-4 bg-tcgreen rounded-4xl long-shadow-dark-green"
                                >
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        {item.description}
                                    </motion.p>
                                </div>
                            ) : (
                                <Rental rental={item.rental} />
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </motion.button>

            <ScrollCue
                visible={!expanded && !footerVisible}
                targetId={hasNext ? `facility-space-${item.index + 1}` : "site-footer"}
                label={hasNext ? "Continue to the next facility" : "Continue to the footer"}
            />
        </section>
    );
};

const Hero = () => (
    <div className="w-full">
        {facilitiesContent.spaces.map((space, index) => (
            <FacilityHero
                key={space.title}
                item={{ ...space, index, image: facilityImages[index] ?? facilityImages[0] }}
                hasNext={index < facilitiesContent.spaces.length - 1}
            />
        ))}
    </div>
);

export default Hero;
