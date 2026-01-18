import React from "react";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "../animations/variants";

const items = [
  {
    title: "Pilates",
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a",
  },
  {
    title: "Outdoor",
    img: "https://images.pexels.com/photos/5034542/pexels-photo-5034542.jpeg",
  },
  {
    title: "Meditation",
    img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
  },
  {
    title: "Nutrition",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
  },
  {
    title: "Gym",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
  },
  {
    title: "Spa Treatments",
    img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef",
  },
];

export default function FitnessGrid() {
  return (
    <section className="bg-gray-100 py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
        >
          {items.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="relative h-64 rounded-xl overflow-hidden group"
            >
              {/* Background Image */}
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/55 transition" />

              {/* Title */}
              <div className="relative z-10 h-full flex items-center justify-center">
                <h3 className="text-white text-xl font-semibold tracking-wide">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
