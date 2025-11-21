"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";
import { testimonials } from "@/constants/testimonials";

export default function TestimonialsSection() {
  return (
    <section className="custom-container bg-black text-white py-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-full mx-auto">
        {/* Judul */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="display-2xl-bold mb-4">
            Trusted Voices
          </h2>
          <p className="text-neutral-400 text-md-regular max-w-full mx-auto">
            Here&apos;s what people say about working with me — across projects, teams, and timelines.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid md:grid-cols-2">
          {/* KIRI */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative w-[448px] h-[751px] bg-gradient-to-br from-primary-300/70 via-black to-black border border-gray-800 p-6 overflow-hidden"
          >
            <div className="relative z-10">
              <h3 className="display-lg-bold font-black text-white mb-2">8X</h3>
              <p className="display-xs-bold mb-6">
                More users converted after redesign
              </p>
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-7 h-7 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-md-regular leading-relaxed text-neutral-400 max-w-full">
                Working with Edwin has been a fantastic experience. His attention to detail and commitment to quality are evident in every project. He consistently delivers results that exceed expectations, making him a valuable asset to any team.
              </p>
            </div>
            
            <div className="absolute bottom-8 left-8 lg:left-10 items-center gap-5">
              <Image
                src="/avatar-1.png"
                alt="Pablo Stanley"
                width={80}
                height={80}
                className="rounded-full border-4 border-gray-800"
              />
              <div>
                <p className="font-bold text-lg">Pablo Stanley</p>
                <p className="text-gray-400">Product Manager at Finovate</p>
              </div>
            </div>
          </motion.div>

          {/* KANAN */}
          <div className="space-y-8">
            
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="w-[732px] h-[367px] bg-gradient-to-r from-gray-900/90 to-gray-950 border border-gray-800 p-6"
            >
              <h3 className="display-lg-bold font-black text-white mb-2">3X</h3>
              <p className="text-lg-semibold text-white mb-4">
                Improved user engagement and sign-ups
              </p>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-neutral-400 leading-relaxed mb-6">
                Edwin&apos;s expertise in frontend development is remarkable. He brings creativity and innovation to the table, ensuring that every project is not only functional but also visually appealing.
              </p>
              <div className="items-center gap-4">
                <Image
                  src="/avatar-2.png"
                  alt="Pablo Stanley"
                  width={56}
                  height={56}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold">Pablo Stanley</p>
                  <p className="text-sm text-gray-400">Product Manager at Finovate</p>
                </div>
              </div>
            </motion.div>

            {/* 2 Testimonial Kecil */}
            <div className="grid sm:grid-cols-2 gap-6">
              {testimonials.slice(2, 4).map((t, i) => (
                <motion.article
                  key={t.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className=" bg-gray-900/70 border border-gray-800 p-4 hover:border-cyan-500/40 transition-all duration-500 group"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-neutral-400 text-md-regular leading-relaxed mb-6">
                    {t.content}
                  </p>
                  <div className="items-center gap-4">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      width={48}
                      height={48}
                      className="rounded-full"
                    />
                    <div>
                      <p className="font-semibold text-sm lg:text-base">{t.name}</p>
                      <p className="text-xs lg:text-sm text-gray-400">
                        {t.role} at {t.company}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}