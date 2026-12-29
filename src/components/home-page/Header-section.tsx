"use client";
import { useEffect, useState } from "react";
import MainHeader from "./Main-Header";

const HeaderSection = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 0);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 px-4 border-primary/40 border-b transition-colors duration-300 ${
        isScrolled
          ? "shadow-xl bg-[var(--brand-dark)]/85 backdrop-blur-lg backdrop-saturate-150"
          : "shadow-lg bg-[var(--brand-dark)]"
      }`}
    >
      <div className="py-0">
        <MainHeader />
      </div>
    </header>
  );
};

export default HeaderSection;
