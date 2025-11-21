'use client';

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const tools = [
  { name: "HTML", level: 100, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", colorFrom: "#f97316", colorTo: "#fb923c" },
  { name: "CSS", level: 90, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", colorFrom: "#0284c7", colorTo: "#0ea5e9" },
  { name: "Javascript", level: 90, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", colorFrom: "#f59e0b", colorTo: "#fef08a" },
  { name: "Typescript", level: 80, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", colorFrom: "#0ea5e9", colorTo: "#0284c7" },
  { name: "Sequelize", level: 80, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sequelize/sequelize-original.svg", colorFrom: "#6366f1", colorTo: "#a78bfa" },
  { name: "Mongo DB", level: 75, logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", colorFrom: "#10b981", colorTo: "#059669" },
];

export default function ToolsSection() {
  const listRef = useRef<HTMLDivElement | null>(null);

  const [listHeight, setListHeight] = useState(0);

  useEffect(() => {
    if (!listRef.current) return;
    const el = listRef.current;
    const update = () => setListHeight(el.clientHeight || 0);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start end", "end start"],
  });

  const amplitude = Math.max(0, listHeight * 0.2);
  const y = useTransform(scrollYProgress, [0, 1], [-amplitude, amplitude]);

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section className="custom-container flex flex-wrap overflow-hidden bg-black text-white py-24 px-6 md:px-12 lg:px-20 tools-section">
      <div className="mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* left */}
          <div className="space-y-8">
            <h2 className="display-2xl-bold text-base text-white leading-tight">Tools I Use to Build</h2>
            <p className="text-neutral-400 text-md">From code to design — here’s the tech that helps me turn ideas into real products.</p>
            <div className="mt-10">
              <Button className="bg-primary-300 hover:bg-primary-200 text-white px-8 py-4">Send Message</Button>
            </div>
          </div>

          {/* right */}
          <div className="space-y-4 relative">
            <motion.div
              className="left-vertical-line"
              style={{ y, opacity }}
              aria-hidden
            />

            {/* list */}
            <div ref={listRef} className="tools-list">
              {tools.map((tool, i) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 + 0.05, duration: 0.5 }}
                  className="skill-row"
                >
                  <div className="shrink-0 w-12 h-12">
                    <Image src={tool.logo} alt={tool.name} width={48} height={48} className="w-full h-full object-contain" unoptimized />
                  </div>

                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-lg font-medium">{tool.name}</span>
                      <span className="text-lg font-bold text-cyan-400">{tool.level}%</span>
                    </div>

                    <div className="skill-progress">
                      <motion.div
                        className="skill-progress__fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tool.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: [0.22, 0.98, 0.32, 0.99] }}
                        style={{ background: `linear-gradient(90deg, ${tool.colorFrom} 0%, ${tool.colorTo} 100%)` }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

