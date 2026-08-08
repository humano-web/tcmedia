import { useAnimate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

const Testimonial = ({ text = "", author = "", color = "" }) => {
  const [scope, animate] = useAnimate();
  const isInView = useInView(scope, { once: true });
  const quoteRef = useRef<HTMLQuoteElement | null>(null);
  const authorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isInView && scope.current && quoteRef.current && authorRef.current) {
      animate([
        [scope.current, { width: "70%" }, { delay: 0.5, duration: 0.3, ease: "easeInOut" }],
        [scope.current, { height: "24rem" }, { duration: 0.3, ease: "easeInOut" }],
        [quoteRef.current, { opacity: 1 }, { duration: 0.5, at: "+0.5" }],
        [authorRef.current, { opacity: 1 }, { duration: 0.4 }]
      ]);
    }
  }, [isInView, animate, scope]);

  return (
    <div className="relative items-center justify-center w-full min-h-screen px-4 py-8 overflow-hidden h-96 2xl:inline-flex 2xl:flex-row gap-7 snap-start snap-always">
      <div ref={scope} className={`2xl:flex w-0 -z-10 ${color && color === "green" ? `bg-tcgreen dark:bg-tcgreen-dark` : `bg-tcteal dark:bg-tcteal-dark`} rounded-2xl ${color && color === "green" ? `long-shadow-green-dark dark:long-shadow-green` : `long-shadow-teal-dark dark:long-shadow-teal`} absolute transition-all top-1/2 border-4 ${color && color === "green" ? `border-tcgreen-dark dark:border-tcgreen` : `border-tcteal-dark dark:border-tcteal`} left-1/2 -translate-x-1/2 -translate-y-1/2 h-0`}
      >
        <div className="items-start justify-center gap-1 p-6 2xl:flex-1 2xl:inline-flex 2xl:flex-col 2xl:px-16 2xl:py-8"
        >
          <q ref={quoteRef} className={`${color && color === "green" ? `text-tcgreen-dark dark:text-tcgreen` : `text-tcteal-dark dark:text-tcteal`} md:text-3xl 2xl:text-4xl text-xl font-bold font-['Montserrat'] md:leading-10 leading-5 tracking-tighter opacity-0`} dangerouslySetInnerHTML={{ __html: text || "Comment here" }}
          >
          </q>
        </div>
      </div>
      <div ref={authorRef} className={`2xl:w-1/2 w-full text-right justify-end dark:text-tc${color}-light text-tc${color}-dark 2xl:text-3xl text-xl font-extrabold font-['Montserrat'] leading-3 pt-8 absolute bottom-20 2xl:right-80 -translate-y-1/2 px-16 py-8 mix-blend-multiply dark:mix-blend-normal -z-10 opacity-0`}
      >
        — {author}
      </div>
    </div>
  );
};

export default Testimonial;
