"use client";
import React, { useState, useEffect } from "react";
import ButtonPrimary from "./ButtonPrimary";
import Link from "next/link";

const links = ["Templates", "Features", "Pricing", "AI Tips"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 flex flex-row justify-between items-center px-10 py-4 max-sm:px-5 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-transparent"
      }`}
    >
      <Link href={"/"}>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-smartcv-primary to-smartcv-secondary bg-clip-text text-transparent tracking-tight cursor-pointer">
          SmartCV
        </h1>
      </Link>

      <div className="flex items-center gap-8 max-md:hidden">
        {links.map((link) => (
          <a
            key={link}
            href=""
            className="relative text-sm font-semibold text-gray-500 hover:text-smartcv-accent-deep transition-colors duration-200 group"
          >
            {link}
            <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-gradient-to-r from-smartcv-primary to-smartcv-secondary rounded-full transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <ButtonPrimary content="Get Started" />
      </div>
    </nav>
  );
}
