import React from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CircleCards from "./components/CircleCards";
import Habits from "./components/Habits";
import FitnessGrid from "./components/FitnessGrid";
import Wellness from "./components/Wellness";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Circular Habit Cards */}
      <CircleCards />

      {/* Habits with Images */}
      <Habits />

      {/* Fitness Image Grid */}
      <FitnessGrid />

      {/* Wellness Content Section */}
      <Wellness />

     

      {/* Footer */}
      <Footer />
    </>
  );
}
