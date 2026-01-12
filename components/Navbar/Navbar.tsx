"use client";

import Link from "next/link";
import Image from "next/image";
import { SlideBottom } from "@/utility/animetion";
import { motion } from "framer-motion";

export default function Navbar() {
  const logo = "/assets/logo.png";

  const MotionLink = motion(Link);
  return (
    <>
      <nav
        className=" h-20 sm:h-24 w-screen flex items-center 
      justify-between relative z-20 bg-gray-950/5 backdrop-blur-xs"
      >
        <div className="flex justify-around items-center container w-full h-full md:text-lg lg:text-xl">
          <MotionLink
            variants={SlideBottom(0)}
            initial="hidden"
            animate="visible"
            href="#"
            whileHover={{
              scale: 1.1,
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            }}
          >
            เกี่ยวกับ
          </MotionLink>
          <MotionLink
            variants={SlideBottom(0.2)}
            initial="hidden"
            animate="visible"
            href="#"
            whileHover={{
              scale: 1.1,
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            }}
          >
            สำรวจ
          </MotionLink>
          <MotionLink
            variants={SlideBottom(0.4)}
            initial="hidden"
            animate="visible"
            href="#"
            whileHover={{
              scale: 1.1,
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            }}
          >
            <Image
              src={logo}
              alt="Logo"
              width={100}
              height={100}
              className="w-[60px] sm:w-[70px] md:w-[75px] lg:w-[85px] hover:scale-110 hover:underline transition-all duration-300 ease-in-out"
            />
          </MotionLink>
          <MotionLink
            variants={SlideBottom(0.6)}
            initial="hidden"
            animate="visible"
            href="#"
            whileHover={{
              scale: 1.1,
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            }}
          >
            ท่องเที่ยว
          </MotionLink>
          <MotionLink
            variants={SlideBottom(0.8)}
            initial="hidden"
            animate="visible"
            href="#"
            whileHover={{
              scale: 1.1,
              transition: {
                duration: 0.3,
                ease: "easeInOut",
              },
            }}
          >
            ค้นหา
          </MotionLink>
        </div>
      </nav>
    </>
  );
}
