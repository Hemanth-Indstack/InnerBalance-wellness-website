import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../animations/variants";

const cards = [
  {
    title: "Plan Your Meals",
    img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Go Offline",
    img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Be Mindful",
    img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Sleep Well",
    img: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80",
  },
];

export default function CircleCards() {
  return (
    <section
      id="habits-circles"
      className="bg-primary py-24"
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 px-6"
      >
        {cards.map((card, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            className="bg-white p-6 rounded-full text-center shadow-lg"
          >
            {/* FIXED WRAPPER (prevents layout issues) */}
            <div className="w-40 h-40 mx-auto rounded-full border-8 border-white overflow-hidden">
              {/* ROTATING IMAGE (inside only) */}
              <motion.img
                src={card.img}
                alt={card.title}
                className="w-full h-full object-cover rounded-full"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </div>

            <h4 className="mt-6 font-semibold text-gray-800">
              {card.title}
            </h4>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
