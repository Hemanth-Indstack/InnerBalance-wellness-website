import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";

/* REQUIRED FOR NAVBAR SCROLL: id="wellness" */
export default function Wellness() {
  return (
    <section
      id="wellness"
      className="bg-white py-28"
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT: IMAGE WITH SOFT MOTION */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative h-[420px] rounded-2xl overflow-hidden shadow-xl"
        >
          <img
            src="https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=1200&q=80"
            alt="Healthy lifestyle"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>

        {/* RIGHT: TEXT CONTENT */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-montserrat text-gray-900 mb-6 leading-tight">
            Wellness Is a Daily Practice
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed">
            True wellness goes beyond diet plans and fitness routines. It’s
            about building awareness, creating balance, and making intentional
            choices that support both mental and physical health.
          </p>

          <p className="text-gray-600 mb-8 leading-relaxed">
            When you focus on consistency instead of perfection, small actions
            compound into long-term wellbeing — more energy, better focus, and
            a calmer mind.
          </p>

          <button className="bg-primary text-white px-8 py-3 rounded-full hover:bg-black transition">
            Explore Wellness
          </button>
        </motion.div>
      </div>
    </section>
  );
}
