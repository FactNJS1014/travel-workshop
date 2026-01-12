"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const ftbg = {
    backgroundImage: "url('/assets/footer1.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };
  return (
    <>
      <motion.footer
        style={ftbg}
        className="h-[400px] bg-black relative"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <div
          style={{
            background:
              "radial-gradient(circle, rgba(0, 0, 0, 0.1) 50%, rgba(0, 0, 0, 0.3) 70%, rgba(0, 0, 0, 0.5) 90%)",
          }}
          className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black z-10"
        ></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3">
          <p className="text-white text-center text-sm sm:text-md md:text-lg lg:text-2xl xl:text-3xl">
            © 2024 Travel Journal. All rights reserved.
          </p>
        </div>
      </motion.footer>
    </>
  );
}
