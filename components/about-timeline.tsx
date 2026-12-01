"use client";

import { useRef } from "react";
import type { aboutContent } from "@/content/site-content";
import Image from "next/image";

type TimelineEvent = (typeof aboutContent.timeline)[number];

export default function AboutTimeline({ events }: { events: TimelineEvent[] }) {
  const timelineRef = useRef<HTMLDivElement>(null);

  const scrollTimeline = (direction: -1 | 1) => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    timeline.scrollBy({
      left: direction * timeline.clientWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full">
      <button
        type="button"
        aria-label="Scroll timeline left"
        onClick={() => scrollTimeline(-1)}
        className="absolute left-3 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center"
      >
        <svg className="w-64 h-64 fill-tcteal-dark dark:fill-tcteal-light cursor-pointer" width="1200pt" height="1200pt" version="1.1" viewBox="0 0 1200 1200" xmlns="http://www.w3.org/2000/svg">
          <path d="m404.81 600 39.75 41.625 264 276 86.625-83.25-224.26-234.37 224.26-234.37-86.625-83.25-264 276z" />
        </svg>
      </button>
      <div
        ref={timelineRef}
        aria-label="Timeline of TCMedia history"
        className="relative overflow-x-auto overscroll-x-contain snap-x snap-always"
      >
        <div className="relative flex w-max items-start before:absolute before:left-0 before:right-0  before:h-px">
          {events.map((event) => (
            <article
              key={`${event.date}-${event.title}`}
              style={{ backgroundImage: `url("/${event.image.replace(/^\/+/, "")}")` }}
              className="relative h-screen w-lvw snap-start px-16 bg-tcteal-light/70 dark:bg-tcteal-dark/50 bg-cover bg-center items-center content-center justify-center opacity-80"
            >
              <div className="h-36">
              <hr className="absolute h-1 mt-1.5 w-full left-0  bg-tcteal-dark dark:bg-tcteal-light" />
              <span
                aria-hidden="true"
                className="relative z-10 block size-3.75 rounded-full border-4 border-tcteal-dark dark:border-tcteal-light bg-tcteal-light dark:bg-tcteal-dark"
              />
              <h2 className="w-fit mt-5 py-2.5 px-8 rounded-full font-['Montserrat'] text-6xl font-bold tracking-[0.12em] bg-tcgreen-light text-tcteal-dark dark:text-tcteal-light border-4 border-tcteal-dark dark:border-tcteal-light">
                {event.date}
              </h2>
              <h4 className="mt-5 py-2.5 px-5 rounded-full font-['Montserrat'] text-2xl font-bold uppercase tracking-[0.12em] bg-tcgreen-light text-tcteal-dark dark:text-tcteal-light border-4 border-tcteal-dark dark:border-tcteal-light">
                {event.title}
              </h4>
              <p className="w-full py-2.5 px-5 rounded-4xl md:w-1/2 mt-3 pr-2 text-lg leading-7 bg-tcgreen-light text-tcteal-dark dark:bg-tcgreen-dark dark:text-neutral-200 border-4 border-tcteal-dark dark:border-tcteal-light">
                {event.description}
              </p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-label="Scroll timeline right"
        onClick={() => scrollTimeline(1)}
        className="absolute right-3 top-1/2 z-20 flex size-11 -translate-y-1/2 items-center justify-center cursor-pointer"
      >
        <svg className="w-64 h-64 fill-tcteal-dark dark:fill-tcteal-light cursor-pointer" width="1200pt" height="1200pt" version="1.1" viewBox="0 0 1200 1200" xmlns="http://www.w3.org/2000/svg">
          <path d="m795.19 600-39.75-41.625-264-276-86.625 83.25 224.26 234.37-224.26 234.37 86.625 83.25 264-276z"/>
        </svg>
      </button>
    </div>
  );
}
