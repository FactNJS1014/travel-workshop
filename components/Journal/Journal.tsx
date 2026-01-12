"use client";

import { motion } from "framer-motion";
import { div } from "framer-motion/m";
import Image from "next/image";

export default function Journal() {
  const img4 = "/assets/4.jpg";
  const img5 = "/assets/5.jpg";
  const img6 = "/assets/6.jpg";

  interface JournalData {
    id: number;
    image: string;
    title: string;
    about: string;
    place: string;
    url: string;
    delay: number;
    date: string;
  }

  const journalData: JournalData[] = [
    {
      id: 1,
      image: img4,
      title: "Sea of Krabi",
      about: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      place: "Krabi",
      url: "#",
      delay: 0.2,
      date: "2022-01-01",
    },
    {
      id: 2,
      image: img5,
      title: "Canyon Of Ubon",
      about: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      place: "Ubonratchathani",
      url: "#",
      delay: 0.3,
      date: "2022-01-01",
    },
  ];
  return (
    <>
      <section
        className="mx-auto 
        max-w-7xl px-4 sm:px-6 lg:px-8 mt-24 py-20"
        id="journal"
      >
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center md:max-w-[650px] mx-auto space-y-4"
        >
          <p className="text-2xl md:text-4xl">บันทึกการเดินทาง</p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
            expedita et nam voluptatibus nisi quasi consequatur, quos quis
            similique velit ullam deleniti soluta consequuntur officiis vitae
            molestias. Natus, repellendus omnis.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 mt-20">
          {journalData.map((item) => (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: item.delay }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 30px rgba(0,108,212,0.5)",
              }}
              key={item.id}
              className="group w-[300px] h-[430px] md:w-[360px] md:h-[440px] lg:w-[460px] lg:h-[460px] xl:w-[540px] xl:h-[400px] overflow-hidden bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="overflow-hidden relative">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={500}
                  height={500}
                  className="object-cover h-[250px] w-full group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 text-center space-y-2">
                <p className="text-sm uppercase text-gray-500">{item.date}</p>
                <p className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                  {item.title}
                </p>
                <p className="text-gray-600">{item.about}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 2 }}
          className="block mx-auto mt-10 uppercase font-bold"
        >
          all post
        </motion.button>
      </section>
    </>
  );
}
