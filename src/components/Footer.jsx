import React from "react";

/* REQUIRED FOR NAVBAR SCROLL: id="footer" */
export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-gray-800 text-gray-300 py-10"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Health & Wellness. All rights reserved.
        </p>

        <p className="mt-2 text-xs text-gray-400">
          Building better habits for a healthier, balanced life.
        </p>
      </div>
    </footer>
  );
}
