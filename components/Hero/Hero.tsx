"use client";

import { MdOutlineTravelExplore } from "react-icons/md";
import { motion } from "framer-motion";

export default function Page() {
  return (
    <>
      <section className="min-h-[900px] flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/30 to-transparent z-10"></div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="container relative z-20 text-center space-y-8"
        >
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1 }}
            className="text-5xl sm:text-7xl md:text-8xl font-bold
          tracking-wider text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]
  [text-shadow:_3px_3px_5px_rgba(0_0_0_/_50%)] transition-all duration-300 hover:scale-[1.02]"
          >
            The Travel Motion Framer
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.5 }}
            className="text-2xl sm:text-3xl md:text-4xl font-light text-white/90 tracking-wide drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)] 
          transition-all duration-300 hover:scale-[1.02]"
          >
            create by, FactDev.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 2 }}
            className="inline-flex justify-center items-center border-2 border-white/80 rounded-full w-12 h-12 backdrop-blur-sm bg-white/10 transition-all duration-300 hover:scale-110 hover:bg-white/20"
          >
            <MdOutlineTravelExplore className="text-3xl" />
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
