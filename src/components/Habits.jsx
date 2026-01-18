import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";

/* REQUIRED FOR NAVBAR SCROLL: id="habits" */
const habits = [
  {
    title: "Hydrate",
    img: "https://tse1.mm.bing.net/th/id/OIP.xT2Y5KCVozr-bBU37ma0UwHaFL?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "Move Daily",
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Eat Lean Protein",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Choose Natural Foods",
    img: "https://www.bedrockanalytics.com/wp-content/uploads/2019/03/Healthy-Sustainable-Organic-blog-1.jpg",
  },
  {
    title: "Sleep Well",
    img: "https://healthylifeguide.co.uk/wp-content/uploads/2019/06/main-pic.jpg",
  },
  {
    title: "Find an Outlet",
    img: "https://th.bing.com/th/id/OIP.3U6LVJikuPksfeExnoAW1wHaE7?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
];

export default function Habits() {
  return (
    <section
      id="habits"
      className="bg-primary py-24 text-white"
    >
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl mb-12">
          Habits of Super-Healthy People
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {habits.map((habit, i) => (
            <motion.div
              key={habit.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="relative h-72 rounded-xl overflow-hidden group"
            >
              <img
                src={habit.img}
                alt={habit.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/55 group-hover:bg-black/65 transition" />

              <div className="relative z-10 p-6 h-full flex flex-col justify-end">
                <span className="text-3xl font-bold mb-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="text-xl font-semibold mb-2">
                  {habit.title}
                </h4>
                <p className="text-sm text-white/85">
                  Small daily actions that build long-term health and balance.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
