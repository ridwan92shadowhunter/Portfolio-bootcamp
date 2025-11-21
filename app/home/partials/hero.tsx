'use client'

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-black text-white flex items-center justify-center overflow-hidden"
    >
      {/* Background Grid + Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-300/70 via-black to-black" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)`,
          backgroundSize: '31px 31px',
          mixBlendMode: 'soft-light',
        }}
      />

      <div className="custom-container relative z-10 px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 xl:gap-20">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 text-center lg:text-left space-y-6 order-2 lg:order-1"
          >
            <p className="text-white text-sm sm:text-base tracking-wider">
              Hi, I&apos;m Ridwan Shadowhunter
            </p>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight">
              FRONT
              <span className="text-white font-Charm">END</span>
              <br />
              DEVELOPER
            </h1>

            <p className="text-neutral-400 text-base md:text-lg max-w-full mx-auto lg:mx-0 leading-relaxed">
              Passionate about frontend development, I focus on crafting digital products that are
              visually polished, performance-optimized, and deliver a consistent experience across
              all platforms.
            </p>

            <div className="pt-8">
              <Button
                asChild
                size="default"
                className="bg-primary-300 hover:bg-primary-200 text-white font-bold px-12 py-8 text-lg shadow-xl hover:shadow-cyan-500/50"
              >
                <Link href="#contact">Hire Me</Link>
              </Button>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2 flex justify-center order-1 lg:order-2"
          >
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 lg:w-[520px] lg:h-[620px]">
              <Image
                src="/Hero.png"
                alt="R Shadowhunter - Frontend Developer"
                fill
                priority
                className="object-contain drop-shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}