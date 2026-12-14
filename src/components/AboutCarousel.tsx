"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryPhoto } from "@/data/cafe";

interface AboutCarouselProps {
  photos: GalleryPhoto[];
}

export default function AboutCarousel({ photos }: AboutCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  // Auto-slide setiap 4.5 detik, berhenti sementara saat kursor diarahkan ke foto
  useEffect(() => {
    if (isPaused || photos.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused, photos.length]);

  if (!photos.length) return null;

  return (
    <div
      className="relative mt-12 w-full max-w-4xl mx-auto rounded-2xl overflow-hidden bg-latte shadow-md border border-espresso/10 group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Container Track Gambar */}
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {photos.map((photo, index) => (
          <div
            key={photo.src + index}
            className="w-full shrink-0 relative aspect-[16/10] sm:aspect-[16/9] bg-espresso/10"
          >
            <img
              src={photo.src}
              alt={photo.alt}
              className="w-full h-full object-cover"
            />
            {/* Gradasi gelap halus di bawah agar caption terbaca jelas */}
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/15 to-transparent" />
            <p className="absolute bottom-5 left-6 right-6 text-left text-cream text-sm sm:text-base font-medium">
              {photo.caption}
            </p>
          </div>
        ))}
      </div>

      {/* Tombol Navigasi Kiri */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Foto sebelumnya"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-espresso/75 hover:bg-espresso text-cream flex items-center justify-center backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Tombol Navigasi Kanan */}
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Foto berikutnya"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-espresso/75 hover:bg-espresso text-cream flex items-center justify-center backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Indikator Titik (Dots) */}
      <div className="absolute bottom-5 right-6 flex items-center gap-2">
        {photos.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Pilih foto ${idx + 1}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              currentIndex === idx
                ? "w-6 bg-caramel"
                : "w-2 bg-cream/50 hover:bg-cream"
            }`}
          />
        ))}
      </div>
    </div>
  );
}