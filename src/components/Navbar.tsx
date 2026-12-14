"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { CAFE_INFO } from "@/data/cafe";

export default function Navbar() {
  // true = latar belakang di bawah navbar gelap (Hero, Header Menu, Lokasi) -> teks pakai cream
  // false = latar belakang di bawah navbar terang (Tentang Kami, Daftar Menu) -> teks pakai espresso
  const [isOverDark, setIsOverDark] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const whatsappLink = `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Halo TanPanama Sukorejo, saya ingin tanya info reservasi / menu."
  )}`;

  useEffect(() => {
    const checkBackgroundTheme = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      // Titik pengecekan di tengah tinggi navbar (sekitar 40px dari atas viewport)
      const checkY = 40;
      const darkSections = document.querySelectorAll<HTMLElement>(
        '[data-navbar-theme="dark"]'
      );

      let overDark = false;
      darkSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= checkY && rect.bottom >= checkY) {
          overDark = true;
        }
      });

      setIsOverDark(overDark);
    };

    checkBackgroundTheme();
    window.addEventListener("scroll", checkBackgroundTheme, { passive: true });
    window.addEventListener("resize", checkBackgroundTheme);

    return () => {
      window.removeEventListener("scroll", checkBackgroundTheme);
      window.removeEventListener("resize", checkBackgroundTheme);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-all duration-300 ${
        isScrolled
          ? "bg-espresso/80 border-b border-cream/10"
          : "bg-espresso/70 border-b border-cream/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand & Logo */}
        <a
          href="#"
          className="flex items-center gap-3 font-bold text-xl tracking-tight text-cream"
        >
          <img
            src="/images/logo.png"
            alt="Logo TanPanama"
            className="w-10 h-10 rounded-full object-cover p-0.5 bg-cream ring-1 ring-cream/30"
          />
          <span>{CAFE_INFO.name}</span>
        </a>

        {/* Navigasi */}
        <nav
          className="hidden md:flex items-center gap-5 md:gap-8 text-xs md:text-sm font-semibold tracking-wider text-cream/85"
        >
          <a href="#about" className="hover:text-caramel transition-colors">
            TENTANG
          </a>
          <a href="#menu" className="hover:text-caramel transition-colors">
            MENU
          </a>
          <a href="#location" className="hover:text-caramel transition-colors">
            LOKASI
          </a>
        </nav>

        {/* Tombol Kontak */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-block bg-caramel hover:bg-caramel/90 text-cream text-xs font-bold tracking-wider uppercase px-5 py-2.5 rounded-full transition-colors duration-300"
        >
          Kontak
        </a>

        <button
          type="button"
          aria-label={isMobileMenuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
          className="md:hidden rounded-full p-2 text-cream hover:bg-cream/10 transition-colors"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" aria-hidden="true" />
          ) : (
            <Menu className="w-6 h-6" aria-hidden="true" />
          )}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Navigasi seluler"
        className={`md:hidden absolute top-full inset-x-0 px-6 py-4 border-b backdrop-blur-md transition-colors ${
          isMobileMenuOpen ? "block" : "hidden"
        } ${
          isOverDark
            ? "bg-espresso/95 text-cream border-cream/10"
            : "bg-cream/95 text-espresso border-espresso/10"
        }`}
      >
        <div className="flex flex-col gap-4 text-sm font-semibold tracking-wider">
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>
            TENTANG
          </a>
          <a href="#menu" onClick={() => setIsMobileMenuOpen(false)}>
            MENU
          </a>
          <a href="#location" onClick={() => setIsMobileMenuOpen(false)}>
            LOKASI
          </a>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`mt-1 self-start text-xs font-bold uppercase px-5 py-2.5 rounded-full ${
              isOverDark
                ? "bg-caramel text-cream"
                : "bg-espresso text-cream"
            }`}
          >
            Kontak
          </a>
        </div>
      </nav>
    </header>
  );
}