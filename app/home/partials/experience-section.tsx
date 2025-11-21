"use client";

import { motion, useMotionValue, useTransform, useScroll } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { experiences } from "@/constants/experiences";

export default function ExperienceSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({ container: scrollRef });

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -400, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 400, behavior: "smooth" });
  };

  return (
    <section className=" custom-container bg-black text-white py-24 px-6 md:px-12 lg:px-20">
      <div className="max-wfull mx-auto">
        
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="display-2xl-bold mb-4">
            My Journey in Tech
          </h2>
          <p className="text-gray-400 text-lg max-w-full mx-auto">
            From small gigs to real-world challenges — each experience helped me grow as a builder and problem-solver.
          </p>
        </motion.div>

        
        <div className="relative">
          
          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {experiences.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex-shrink-0 w-full sm:w-[420px] lg:w-[500px] snap-center"
              >
                <div className="relative bg-gradient-to-br from-gray-900/80 to-black border border-gray-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-500 group">
                  
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-500 rounded-l-2xl" />

                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold">{exp.role}</h3>
                      <p className="text-cyan-400 text-sm mt-1">{exp.period}</p>
                    </div>
                    <div className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center">
                    <img src="/symbol.svg" alt="symbol"className="cursor-pointer bg-black" />
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-10">
                    {exp.description}
                  </p>

                  
                  <div className="flex items-center gap-4">
                    <Image
                      src={exp.logo}
                      alt={exp.company}
                      width={120}
                      height={40}
                      className="object-contain brightness-0 invert group-hover:invert-0 group-hover:brightness-100 transition-all duration-500"
                    />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          
          <div className="mt-12 flex justify-center">
            <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white rounded-full"
                style={{ width: useTransform(scrollXProgress, [0, 1], ["0%", "100%"]) }}
              />
            
            
          <div className="absolute -bottom-20 left-6 flex gap-6">
            <button
              onClick={scrollLeft}
              className="flex items-center gap-2 px-6 py-3 bg-gray-900/70 hover:bg-gray-800 border border-gray-700 text-neutral-25 hover:text-primary-300 transition-all duration-300 backdrop-blur-sm"
            >
              <ChevronLeft className="w-5 h-5" />
              Prev
            </button>

            <button
              onClick={scrollRight}
              className="flex items-center gap-2 px-6 py-3 bg-gray-900/70 hover:bg-gray-800 border border-gray-700 text-neutral-25 hover:text-primary-300 transition-all duration-300 backdrop-blur-sm font-medium"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}