"use client";
import { useState } from "react";
import Link from "next/link";
import { Button } from "./button";
import { Elbow } from "../icons/elbow";
import EarningHeaderButtons from "./earning-header-buttons";
import { Menu, X } from "lucide-react";
import { routes } from "../sidebar";
import { Linkedin } from "lucide-react";
import { Telegram } from "../icons/telegram";
import { X as XIcon } from "../icons/x";

export function EarningHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="flex items-center mx-auto justify-between container py-4 lg:py-7 relative">
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-3 lg:gap-6 ms-auto mr-4">
        <Link target="_blank" href="http://try.getcultd.com/form" prefetch>
          <Button
            className="text-white truncate min-h-10 lg:min-h-11 text-sm lg:text-base font-semibold py-2 lg:py-3 px-4 lg:px-8 rounded-full border border-[#FFFFFF52]"
            variant={"outline"}
          >
            Launch GrindFi
            <Elbow />
          </Button>
        </Link>
      </div>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden absolute right-5 text-white p-2 focus:outline-none rounded-lg hover:bg-white/10 transition-colors duration-200"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Logo or Title (can be added if needed) */}
      <Link href="/" onClick={() => setIsMenuOpen(false)}>
        <div className="md:hidden flex-1 ms-5 text-white font-bold text-xl">
          Get<span className="text-[#9844fc]">CULTD</span>
        </div>
      </Link>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="absolute top-full items-center right-0 bg-black/95 backdrop-blur-md border border-white/10 rounded-2xl flex flex-col w-full shadow-2xl md:hidden z-50 overflow-hidden">
          {/* Navigation Links */}
          <div className="w-full p-6 space-y-4">
            {routes.map((route) => (
              <Link
                key={route.href}
                prefetch
                href={route.href}
                className="block w-full"
                onClick={() => setIsMenuOpen(false)}
              >
                <Button
                  className="w-full text-white text-base font-medium py-3 px-6 rounded-xl border border-white/20 hover:border-white/40 transition-all duration-200 bg-white/5 hover:bg-white/10"
                  variant="ghost"
                >
                  {route.label}
                </Button>
              </Link>
            ))}

            {/* Launch GrindFi */}
            <Link
              prefetch
              target="_blank"
              href="http://try.getcultd.com/form"
              className="block w-full"
            >
              <Button
                className="w-full text-white text-base font-medium py-3 px-6 rounded-xl border border-white/20 hover:border-white/40 transition-all duration-200 bg-white/5 hover:bg-white/10"
                variant="ghost"
              >
                <span>Launch GrindFi</span>
                <Elbow />
              </Button>
            </Link>

            <Link prefetch href="/docs" className="block w-full">
              <Button
                className="w-full text-white text-base font-medium py-3 px-6 rounded-xl border border-white/20 hover:border-white/40 transition-all duration-200 bg-white/5 hover:bg-white/10"
                variant="ghost"
              >
                <span>Docs</span>
                <Elbow />
              </Button>
            </Link>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* Social Links Section */}
          <div className="w-full p-6">
            <p className="text-gray-400 text-sm font-medium mb-4 text-center">
              Follow Us
            </p>
            <div className="flex items-center justify-center gap-6">
              <Link
                href="https://www.linkedin.com/company/getcultd"
                target="_blank"
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200 hover:scale-110"
              >
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link
                href="https://t.me/getcultd"
                target="_blank"
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200 hover:scale-110"
              >
                <Telegram />
              </Link>
              <Link
                href="https://twitter.com/getcultd"
                target="_blank"
                className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200 hover:scale-110"
              >
                <XIcon />
              </Link>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          {/* Mobile EarningHeaderButtons */}
          <div className="w-full p-6">
            <EarningHeaderButtons toggleMenu={toggleMenu} />
          </div>
        </div>
      )}
    </header>
  );
}
