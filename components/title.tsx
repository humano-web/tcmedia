"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const Title = ({ name = "Default", description = "" }) => {
  return (
    <>
      <div className="w-full flex items-center justify-center">
        <div className="min-h-screen snap-start snap-always gap-6 px-4 pb-12 pt-72 text-tcgreen-dark dark:text-tcgreen-light sm:pb-16 sm:pt-40 md:pt-50 grid-rows-4 md:grid-cols-2 lg:grid-cols-3 lg:pb-20 lg:pt-80 2xl:justify-center 2xl:items-center 2xl:gap-10 2xl:px-4 2xl:pb-12 2xl:pt-72 md:text-6xl xl:text-8xl 2xl:text-9xl 2xl:font-extrabold 2xl:-tracking-widest">
          <h1 className="text-6xl md:text-9xl tracking-tighter font-black text-tcgreen-dark dark:text-tcgreen-light break-after-avoid flex">
            {name.split("").map((letter, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </h1>
          <div className="text-tcgreen-dark md:col-start-3 md:col-end-4 dark:text-tcgreen-light text-lg md:text-2xl font-medium font-['Montserrat'] text-end leading-4 tracking-normal md:leading-6">
          {description && (
            <motion.h2
            className="md:w-1/2 ms-auto md:ms-auto"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            >
              {description}
            </motion.h2>
          )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Title;
