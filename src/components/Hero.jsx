import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";

const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
      staggerChildren: 0.15,
    },
  },
};

const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-end px-6 overflow-hidden"
    >
      {/* Background Image */}
      <img
        src="https://i.poweredtemplates.com/p/dg/04/463/ppt_slide_h_1.png"
        alt="Health lifestyle background"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40 z-10" />

      {/* Glass Card */}
      <motion.div
        variants={cardVariant}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        whileHover={{ y: -6 }}
        className="
          relative z-20
          max-w-xl
          p-10
          rounded-2xl
          text-right
          bg-white/80
          backdrop-blur-xl
          shadow-2xl
          border border-white/30
          transition-all
        "
      >
        <motion.h1
          variants={itemVariant}
          className="text-4xl md:text-5xl font-montserrat text-primary mb-6"
        >
          Health & Wellness
        </motion.h1>

        <motion.p
          variants={itemVariant}
          className="text-gray-700 mb-6 leading-relaxed"
        >
          Building habits that support longevity, clarity, and balance in
          everyday life.
        </motion.p>

        <motion.div variants={itemVariant}>
          <button className="bg-primary text-white px-8 py-3 rounded-full hover:bg-black transition">
            Learn More
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
