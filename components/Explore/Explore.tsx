"use client";

import { motion } from "framer-motion";
import { SlideUp } from "@/utility/animetion";
import { div } from "framer-motion/client";
import Image from "next/image";

export default function Explore() {
  const Img1 = "/assets/1.jpg";
  const Img2 = "/assets/2.jpg";
  const Img3 = "/assets/3.jpg";

  interface ExploreData {
    id: number;
    image: string;
    title: string;
    place: string;
    url: string;
    delay: number;
  }

  const exploreData: ExploreData[] = [
    {
      id: 1,
      image: Img1,
      title: "Sea of Krabi",
      place: "Krabi",
      url: "#",
      delay: 0.2,
    },
    {
      id: 2,
      image: Img2,
      title: "Canyon Of Ubon",
      place: "Ubonratchathani",
      url: "#",
      delay: 0.3,
    },
    {
      id: 3,
      image: Img3,
      title: "Lakes of Phuket",
      place: "Phuket",
      url: "#",
      delay: 0.4,
    },
  ];

  return (
    <>
      <section className="container py-8" id="explore">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center md:max-w-[650px] mx-auto space-y-4"
        >
          <p className="text-2xl md:text-4xl">Explore the world</p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea magni
            sed quam dolorum dolores? Debitis quasi quae odit quam vitae itaque,
            voluptatibus eveniet deleniti officiis ducimus rem sapiente nihil
            fugiat!
          </p>
        </motion.div>
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 place-items-center gap-6 xl:px-14">
          {exploreData.map((item) => (
            <motion.div
              variants={SlideUp(item.delay)}
              initial="hidden"
              animate="visible"
              whileHover={{
                scale: 1.1,
                transition: {
                  duration: 0.5,
                  ease: "easeInOut",
                },
              }}
              key={item.id}
              className="relative "
            >
              <Image
                src={item.image}
                alt={item.title}
                width={400}
                height={400}
                className="object-cover h-[550px] w-[380px]"
              />
              <div className="absolute w-full bottom-0 inset-0 bg-black/15">
                <div className="h-full space-y-1 flex flex-col justify-end items-center">
                  <div className="flex flex-col items-center bg-black/50 p-4 backdrop-blur-sm w-full">
                    <h3 className="text-2xl tracking-wider">{item.title}</h3>
                    <h3 className="uppercase tracking-wider">{item.place}</h3>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 2 }}
          className="block mx-auto mt-6 uppercase font-cold"
        >
          see more
        </motion.button>
      </section>
    </>
  );
}
