'use client'

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const skills = [
  { name: "React Expert",             me: true },
  { name: "Pixel Perfect",            me: true },
  { name: "TypeScript Proficiency",   me: true },
  { name: "Clean, Maintainable Code", me: true },
  { name: "Performance Optimization", me: true },
  { name: "Responsive Website",       me: true },
  { name: "UI Design Proficiency (Figma)", me: true },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function ComparisonSection() {
  return (
    <section className="flex flex-wrap bg-linear-to-tr from-primary-300 via-black to-black opacity-80 text-white py-24 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-full mx-auto">
        {/* Judul */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="display-2xl-bold mb-4">
            Not Your Typical Frontend Developer
          </h2>
          <p className="text-neutral-400 text-md max-w-full mx-auto">
            I care about how it looks, how it works, and how it feels — all at once
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="shadow-2xl border border-gray-800"
        >

          <div className="grid grid-cols-3">
            <div className="py-6 pl-8 display-md-bold">Skill</div>
            <div className="py-6 text-center display-md-bold">With Me</div>
            <div className="py-6 text-center display-md-bold">Other</div>
          </div>

          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={item}
              className={`grid grid-cols-3 border-t border-gray-800 ${
                index % 2 === 0 ? "bg-gray-950/40" : "bg-black"
              }`}
            >

              <div className="py-7 pl-8 flex items-center">
                <span className="text-lg">{skill.name}</span>
              </div>
 
              <div
                className={`py-7 px-4 flex justify-start items-center ${
                  skill.me
                    ? "bg-primary-400"
                    : ""
                }`}
              >
                {skill.me ? (
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                    <Check className="w-6 h-6 text-black" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
                    <X className="w-5 h-5 text-gray-500" />
                  </div>
                )}
              </div>

              <div className="py-7 px-4 flex justify-start items-center">
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center">
                  <X className="w-5 h-5 text-gray-500" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}