"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import Image from "next/image";
import type { MenuCategory } from "@/data/cafe";

interface MenuSectionProps {
  categories: MenuCategory[];
}

export default function MenuSection({ categories }: MenuSectionProps) {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredCategories = categories
    .filter((cat) => activeTab === "all" || cat.id === activeTab)
    .map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <section id="menu" className="pb-16">
      {/* Header Section Menu */}
      <div className="bg-espresso text-cream py-14 px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Menu</h2>
        <p className="mt-2 text-cream/75 text-sm md:text-base">
          Pilihan hidangan hangat, camilan, dan seduhan kopi di TanPanama
        </p>

        {/* Tab Filter & Search Bar */}
        <div className="max-w-3xl mx-auto mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Tombol Tab Kategori */}
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === "all"
                  ? "bg-caramel text-cream"
                  : "bg-cream/10 text-cream/80 hover:bg-cream/20"
              }`}
            >
              Semua
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === cat.id
                    ? "bg-caramel text-cream"
                    : "bg-cream/10 text-cream/80 hover:bg-cream/20"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          {/* Input Pencarian Menu */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-cream/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari menu..."
              className="w-full bg-cream/10 border border-cream/15 focus:border-caramel rounded-full pl-9 pr-4 py-2 text-sm text-cream placeholder:text-cream/50 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Daftar Menu Hasil Filter */}
      <div className="max-w-6xl mx-auto px-6 space-y-20 mt-14">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-12 text-mocha">
            <p className="text-base font-medium">
              Menu &ldquo;{searchQuery}&rdquo; tidak ditemukan.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab("all");
                setSearchQuery("");
              }}
              className="mt-3 text-sm font-bold text-caramel underline cursor-pointer"
            >
              Tampilkan semua menu
            </button>
          </div>
        ) : (
          filteredCategories.map((category, catIndex) => (
            <div key={category.id}>
              <div className="text-center mb-10">
                <h3 className="text-2xl md:text-3xl font-extrabold text-espresso">
                  {category.title}
                </h3>
                <p className="text-sm text-mocha mt-1">{category.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-7">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="border-b border-espresso/15 pb-4 flex flex-col justify-between"
                  >
                    <div className="flex items-start gap-4">
                      {item.thumbnail && (
                        <Image
                          src={item.thumbnail}
                          alt=""
                          width={64}
                          height={64}
                          sizes="64px"
                          className="w-16 h-16 shrink-0 rounded-xl object-cover"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-4">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-bold text-base md:text-lg text-caramel">
                              {item.name}
                            </h4>
                            {item.badge && (
                              <span className="text-[10px] font-bold uppercase tracking-wider bg-latte text-espresso px-2 py-0.5 rounded-full">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <span className="font-bold text-base text-espresso shrink-0">
                            {item.price}
                          </span>
                        </div>
                        <p className="text-sm text-mocha mt-1.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Banner pemisah hanya muncul di sela antar kategori */}
              {catIndex < filteredCategories.length - 1 && (
                <div className="mt-12 h-48 md:h-64 rounded-2xl overflow-hidden bg-latte">
                  <img
                    src={category.bannerImage}
                    alt={category.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </section>
  );
}