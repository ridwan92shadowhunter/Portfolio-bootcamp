"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { faqs } from "@/constants/faqs";

export default function FAQSection() {
  const [activeId, setActiveId] = useState<number>(faqs[1].id);

  const currentIndex = faqs.findIndex((f) => f.id === activeId);

  const goPrev = () => {
    const prev = currentIndex === 0 ? faqs.length - 1 : currentIndex - 1;
    setActiveId(faqs[prev].id);
  };

  const goNext = () => {
    const next = currentIndex === faqs.length - 1 ? 0 : currentIndex + 1;
    setActiveId(faqs[next].id);
  };

  return (
    <section className="custom-container bg-black text-white py-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-full mx-auto">

        {/* Header + Prev/Next */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-16">
          <div>
            <h2 className="display-2xl-bold mb-4">
              Still Got Questions?
            </h2>
            <p className="text-md-regular text-neutral-400">
              I’ve listed answers to questions I often get as a frontend developer.
            </p>
          </div>

          <div className="flex gap-4 mt-8 lg:mt-0">
            <button
              onClick={goPrev}
              className="px-6 py-3 border border-gray-700 rounded-lg text-gray-400 hover:text-white hover:border-gray-500 transition-all flex items-center gap-2"
            >
              <ChevronLeft className="w-5 h-5" /> Prev
            </button>
            <button
              onClick={goNext}
              className="px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-gray-100 transition-all flex items-center gap-2"
            >
              Next <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        
        <div className="relative">
          <div className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-1 lg:pb-0 lg:overflow-visible lg:grid lg:grid-cols-5 md:gap-2">
            {faqs.map((faq) => {
              const isActive = activeId === faq.id;

              return (
                <motion.article
                  key={faq.id}
                  layout
                  className="flex-shrink-0 snap-center w-80 lg:w-auto"
                  animate={{
                    scale: isActive ? 1.05 : 0.95,
                    opacity: isActive ? 1 : 0.6,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <div className={`relative h-96 p-4 transition-all duration-500 overflow-hidden ${
                    isActive
                      ? "bg-primary-300 text-white shadow-2xl shadow-cyan-500/40"
                      : "bg-black border border-gray-800"
                  }`}>
                    {/* Icon Pesan */}
                    <button
                      onClick={() => setActiveId(isActive ? faqs[1].id : faq.id)}
                      className="absolute -top-0 -right-1 z-10 p-2 rounded-full hover:bg-white/20 transition"
                    >
                      <MessageSquare className={`w-8 h-8 ${isActive ? "text-white" : "text-gray-500"}`} />
                    </button>

                    
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ scale: 0, y: -20 }}
                          animate={{ scale: 1, y: 0 }}
                          exit={{ scale: 0, y: -20 }}
                          className="absolute top-1 left-1/4 -translate-x-1/2"
                        >
                          <div className="relative">
                            <div className="w-12 h-12 rounded-full border border-primary-300 overflow-hidden">
                              <Image
                                src="/avatar-5.png"
                                alt="Ridwan"
                                width={120}
                                height={120}
                                className="object-cover"
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Question */}
                    <div className="mt-28 text-base">
                      <h3 className={`text-md transition-all ${
                        isActive ? "text-md-semibold items-start" : "display-sm-semibold"
                      }`}>
                        {faq.question}
                      </h3>
                    </div>

                    {/* Answer */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.4 }}
                          className="absolute inset-x-2 bottom-2"
                        >
                          <p className="text-white/90 text-md leading-relaxed">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}