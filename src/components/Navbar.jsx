import React, { useState, useEffect } from "react";

const navItems = [
  { label: "Home", id: "hero" },
  { label: "Habits", id: "habits-circles" },
  { label: "Healthy Life", id: "habits" },
  { label: "Wellness", id: "wellness" },
  { label: "Contact", id: "footer" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setOpen(false);
  };

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-white z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="font-bold text-xl text-primary">
            Health
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open Menu"
            aria-expanded={open}
            className="flex flex-col gap-1"
          >
            <span className="w-6 h-0.5 bg-black" />
            <span className="w-6 h-0.5 bg-black" />
            <span className="w-6 h-0.5 bg-black" />
          </button>
        </div>
      </header>

      {/* Overlay + Side Menu */}
      {open && (
        <div className="fixed inset-0 z-50 flex">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/70"
            onClick={() => setOpen(false)}
          />

          {/* Menu */}
          <aside className="relative bg-black text-white w-72 p-8">
            <button
              onClick={() => setOpen(false)}
              className="mb-10 text-sm uppercase tracking-wide"
            >
              ✕ Close
            </button>

            <nav className="flex flex-col gap-6 uppercase text-sm font-semibold">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleScroll(item.id)}
                  className="text-left hover:text-primary transition"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
