'use client'

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { projects } from "@/constants/projects";

const Article = motion.article;

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 60 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" }
  },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

export default function ProjectsSection() {
  return (
    <section className="custom-container bg-black text-white py-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-full mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="display-2xl-bold text-base text-white mb-4">
            Bridging Design and Development
          </h2>
          <p className="text-neutral-400 text-md max-w-full mx-auto">
            These are real projects where I implemented frontend interfaces with precision and attention to detail.
          </p>
        </motion.div>

        {/* Grid Project */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
        >
          {projects.map((project) => (
            <Article
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -12 }}
              className="group relative"
            >
              
                <div className="aspect-[4/5] relative overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <div className="text-left translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="display-xl-semibold md:text-xl mb-2">
                    {project.title}
                  </h3>
                  <p className="text-neutral-400 text-md">
                    {project.year}
                  </p>
                </div>
              
            </Article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}