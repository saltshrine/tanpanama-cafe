import { MapPin, Clock, ExternalLink, ArrowUpRight, Coffee } from "lucide-react";
import Image from "next/image";
import { CAFE_INFO, MENU_CATEGORIES, ABOUT_GALLERY } from "@/data/cafe";
import AboutCarousel from "@/components/AboutCarousel";
import MenuSection from "@/components/MenuSection";
import Navbar from "@/components/Navbar";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* HERO SECTION (Split Layout seperti Template) */}
      <section data-navbar-theme="dark" className="grid grid-cols-1 lg:grid-cols-2 min-h-[78vh] bg-espresso text-cream">
        <div className="flex flex-col justify-between p-8 md:p-14 lg:p-16">
          <div className="max-w-md mt-6 lg:mt-12">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-caramel font-semibold mb-4">
              Enjoy • Good Food • Good Coffee • Good Friends
            </span>
            <p className="text-cream/85 text-base md:text-lg leading-relaxed">
              Ruang singgah nyaman di Sukorejo untuk menikmati seduhan kopi Nusantara, hidangan hangat, dan obrolan santai bersama teman.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#menu"
                className="bg-cream text-espresso hover:bg-latte font-semibold text-sm px-6 py-3 rounded-full transition-colors"
              >
                Lihat Daftar Menu
              </a>
              <a
                href="#location"
                className="border border-cream/30 hover:border-caramel text-cream font-semibold text-sm px-6 py-3 rounded-full transition-colors"
              >
                Petunjuk Arah
              </a>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-cream/10 flex items-end justify-between gap-4">
            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-cream leading-none">
              TanPanama
            </h1>
            <Coffee className="w-12 h-12 text-caramel shrink-0 hidden sm:block" />
          </div>
        </div>

        {/* Foto Suasana Kafe */}
        <div className="relative min-h-[360px] lg:min-h-full bg-mocha/30">
          <img
            src="/assets/unnamed.webp"
            alt="Suasana Kafe TanPanama Sukorejo"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent lg:hidden" />
        </div>
      </section>

      {/* RUNNING / HIGHLIGHT BAR (Slogan Resmi Kartu Menu) */}
      <div className="bg-latte border-y border-espresso/10 py-4 overflow-hidden select-none">
        <div className="animate-marquee gap-10 text-sm font-bold tracking-widest uppercase text-espresso">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-10 shrink-0 pr-10">
              <span>★ ENJOY</span>
              <span>•</span>
              <span>GOOD FOOD</span>
              <span>•</span>
              <span>GOOD COFFEE</span>
              <span>•</span>
              <span>GOOD FRIENDS</span>
              <span>•</span>
              <span>TANPANAMA SUKOREJO</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT / BEST MOMENTS */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-20 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-caramel">
          Tentang Kami
        </span>
        <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight text-espresso">
          Ruang Tanpa Sekat untuk Cerita &amp; Kopi
        </h2>
        <p className="mt-5 text-mocha text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Berangkat dari semangat menghadirkan tempat ngopi yang hangat di Sukorejo, TanPanama menyajikan racikan kopi harian dan menu pendamping yang bersahabat untuk semua suasana.
        </p>

        {/* Carousel Foto Suasana Kafe */}
        <AboutCarousel photos={ABOUT_GALLERY} />
      </section>

      {/* MENU SECTION (Layout Editorial 2 Kolom seperti Template) */}
      <section id="menu">
        <div data-navbar-theme="dark" className="bg-espresso text-cream py-14 px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Menu</h2>
          <p className="mt-2 text-cream/75 text-sm md:text-base">
            Pilihan kopi, minuman segar, dan sajian favorit di TanPanama
          </p>
        </div>

        <div className="mt-16 space-y-20">
          {MENU_CATEGORIES.map((category) => (
            <div key={category.id}>
              <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-10">
                  <h3 className="text-2xl md:text-3xl font-extrabold text-espresso">
                    {category.title}
                  </h3>
                  <p className="text-sm text-mocha mt-1">{category.subtitle}</p>
                </div>

                {/* Grid Menu 2 Kolom */}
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
                            <div className="flex items-center gap-2">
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
              </div>

              <div className="mt-12 h-48 md:h-64 overflow-hidden bg-latte">
                <img
                  src={category.bannerImage}
                  alt={category.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LOCATION SECTION (Gaya Dark Espresso seperti Halaman Locations Template) */}
      <section id="location" data-navbar-theme="dark" className="bg-espresso text-cream py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Lokasi Kami
            </h2>
            <p className="mt-2 text-cream/75 text-sm md:text-base">
              Mampir dan nikmati suasana langsung di Sukorejo
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-caramel">
                  {CAFE_INFO.locationName}
                </h3>
                <p className="mt-2 text-cream/85 flex items-start gap-2.5 text-sm md:text-base">
                  <MapPin className="w-5 h-5 text-caramel shrink-0 mt-0.5" />
                  <span>{CAFE_INFO.address}</span>
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-bold uppercase tracking-wider text-cream/70 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-caramel" />
                  Jam Operasional
                </p>
                {CAFE_INFO.hours.map((schedule) => (
                  <div
                    key={schedule.days}
                    className="flex justify-between max-w-sm text-sm text-cream/85 border-b border-cream/10 pb-1.5"
                  >
                    <span>{schedule.days}</span>
                    <span className="font-semibold">{schedule.time}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href={CAFE_INFO.mapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-caramel hover:bg-caramel/90 text-cream text-sm font-semibold px-5 py-3 rounded-full transition-colors"
                >
                  Buka Google Maps
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={CAFE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-cream/25 hover:border-cream text-cream text-sm font-semibold px-5 py-3 rounded-full transition-colors"
                >
                  <InstagramIcon className="w-4 h-4"/>
                  @tanpanamasukorejo
                </a>
              </div>
            </div>

            {/* Embed Peta */}
            <div className="w-full h-80 md:h-96 rounded-2xl overflow-hidden border border-cream/15 bg-mocha/20">
              <iframe
                src={CAFE_INFO.mapsEmbedUrl}
                title="Peta Lokasi TanPanama Sukorejo"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer data-navbar-theme="dark" className="bg-espresso text-cream border-t border-cream/10 pt-14 pb-8 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-sm text-cream/70">
          <div>
            <p className="font-bold text-cream text-base">{CAFE_INFO.name}</p>
            <p className="mt-1">Sukorejo, Kendal — Jawa Tengah</p>
          </div>
          <div className="flex gap-6">
            <a href="#about" className="hover:text-caramel transition-colors">
              Tentang
            </a>
            <a href="#menu" className="hover:text-caramel transition-colors">
              Menu
            </a>
            <a href="#location" className="hover:text-caramel transition-colors">
              Lokasi
            </a>
            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-caramel transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        {/* Display Wordmark Besar di Bagian Bawah seperti Template */}
        <div className="max-w-7xl mx-auto mt-10 select-none">
          <p className="text-[14vw] leading-none font-extrabold tracking-tighter text-cream/10 text-center">
            TanPanama
          </p>
        </div>
      </footer>
    </div>
  );
}

