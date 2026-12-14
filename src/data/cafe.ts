export interface MenuItem {
  name: string;
  description: string;
  price: string;
  badge?: string;
  thumbnail?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  bannerImage: string;
  items: MenuItem[];
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
}


export const CAFE_INFO = {
  name: "TanPanama",
  tagline: "Good Food • Good Coffee • Good Friends di sudut Sukorejo.",
  locationName: "TanPanama Cafe",
  address: "Kauman, Sukorejo, Kec. Sukorejo, Kabupaten Kendal, Jawa Tengah 51363",
  hours: [
    { days: "Setiap Hari (Senin – Minggu)", time: "16.00 – 23.00 WIB" },
  ],
  instagramUrl: "https://www.instagram.com/tanpanamasukorejo/",
  whatsappNumber: "6283194003310",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=TanPanama+Cafe+Kauman+Sukorejo+Kendal&output=embed",
  mapsDirectUrl: "https://maps.app.goo.gl/TdTFJVbXheUQ4yYj8",
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "signature-coffee",
    title: "Signature & Coffee",
    subtitle: "Racikan espresso dan kopi susu pilihan harian",
    bannerImage: "/assets/coffe.jpg",
    items: [
      {
        name: "Kopi Susu TanPanama",
        description: "Espresso house blend, susu segar creamy, dan gula aren organik.",
        price: "18K",
        badge: "Best Seller",
      },
      {
        name: "Caramel Macchiato",
        description: "Espresso dengan steamed milk lembut dan saus karamel rumahan.",
        price: "22K",
      },
      {
        name: "Americano",
        description: "Ekstraksi double shot espresso disajikan panas atau dingin.",
        price: "12K",
        thumbnail: "/assets/menu/americano-ice.jpg",
      },
      {
        name: "Long Black",
        description: "Ekstraksi double shot espresso disajikan panas atau dingin.",
        price: "15K",
      },
      {
        name: "Cafe Latte",
        description: "Perpaduan seimbang espresso klasik dan microfoam susu halus.",
        price: "20K",
      },
      {
        name: "V60 Manual Brew",
        description: "Seduhan manual biji kopi single origin Nusantara pilihan barista.",
        price: "22K",
      },
      {
        name: "Mocha Espresso",
        description: "Cokelat pekat berpadu dengan espresso dan susu dingin.",
        price: "22K",
      },
    ],
  },
  {
    id: "non-coffee",
    title: "Non-Coffee & Refreshers",
    subtitle: "Pilihan manis, creamy, dan menyegarkan tanpa kafein",
    bannerImage: "/assets/noncoffe.jpg",
    items: [
      {
        name: "Pure Matcha Latte",
        description: "Bubuk matcha autentik dengan susu segar dingin.",
        price: "22K",
        badge: "Favorit",
      },
      {
        name: "Signature Dark Chocolate",
        description: "Minuman cokelat pekat dengan tekstur lembut dan tidak terlalu manis.",
        price: "20K",
      },
      {
        name: "Lychee Tea",
        description: "Teh melati dingin dengan buah leci utuh yang menyegarkan.",
        price: "16K",
      },
      {
        name: "Lemonade Berry",
        description: "Perasan lemon segar berpadu sirup berry dan soda ringan.",
        price: "18K",
      },
    ],
  },
  {
    id: "snacks-meals",
    title: "Snacks & Meals",
    subtitle: "Teman ngobrol santai hingga pengganjal lapar",
    bannerImage: "/assets/frenchfries.jpg",
    items: [
      {
        name: "Mix Platter TanPanama",
        description: "Kentang goreng, sosis panggang, dan nugget dengan saus cocolan.",
        price: "24K",
        badge: "Sharing",
      },
      {
        name: "Tahu Tek TanPanama",
        description: "Tahu goreng dan lontong disajikan dengan saus kacang khas.",
        price: "18K",
        thumbnail: "/assets/menu/tahu-tek-tanpanama.jpg",
      },
      {
        name: "Nasi Goreng TanPanama",
        description: "Nasi goreng dengan racikan bumbu gurih khas TanPanama.",
        price: "17K",
        thumbnail: "/assets/menu/nasigoreng-tanpanama.jpg",
      },
      {
        name: "Mie Dokdok",
        description: "Mie dengan racikan bumbu gurih khas dokdok.",
        price: "13K",
        thumbnail: "/assets/menu/mie-dokdok.jpg",
      },
      {
        name: "Croffle Caramel",
        description: "Croissant waffle renyah dengan taburan gula karamel.",
        price: "18K",
      },
      {
        name: "Rice Bowl Chicken Sambal Matah",
        description: "Nasi hangat dengan ayam krispi dan sambal matah segar.",
        price: "25K",
      },
      {
        name: "Pisang Bakar Cokelat Keju",
        description: "Pisang kepok panggang mentega dengan topping cokelat dan keju parut.",
        price: "16K",
      },
    ],
  },
];

export const ABOUT_GALLERY: GalleryPhoto[] = [
  {
    src: "/assets/foto1.webp",
    alt: "Area duduk outdoor TanPanama Cafe pada malam hari",
    caption: "Area outdoor yang nyaman untuk menikmati suasana malam",
  },
  {
    src: "/assets/foto2.jpg",
    alt: "Coffee bar dan area duduk interior TanPanama",
    caption: "Coffee bar dan ruang interior untuk bersantai",
  },
  {
    src: "/assets/foto3.jpg",
    alt: "Area makan indoor TanPanama dengan meja dan kursi kayu",
    caption: "Area makan indoor yang hangat dan nyaman",
  },
];