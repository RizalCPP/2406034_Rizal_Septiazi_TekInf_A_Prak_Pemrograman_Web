// File: src/app/page.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  MapPin,
  Clock,
  Compass,
  X,
  Navigation,
  Route,
  Car,
  ExternalLink,
  AlertTriangle,
  Utensils,
  ShoppingBag,
  Landmark,
  ArrowUpRight,
} from "lucide-react";

type GarutDestination = {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  category: "DESTINASI" | "WISATA ALAM" | "KULINER & BUDAYA";
  location: string;
  elevation: string;
  bestTime: string;
  price: string;
  distanceFromCity: string;
  travelTime: string;
  routeFromCity: string;
  routeFromBandung: string;
  roadCondition: string;
  mapsUrl: string;
  description: string;
  image: string;
};

type CulinaryItem = {
  name: string;
  type: "Hidangan Utama" | "Jajanan & Camilan" | "Oleh-Oleh Legendaris";
  origin: string;
  priceRange: string;
  description: string;
  recommendedSpot: string;
};

const garutDestinations: GarutDestination[] = [
  {
    id: "talaga-bodas",
    title: "TALAGA BODAS",
    subtitle: "Kawah vulkanik berair toska di lereng Pangatikan",
    tag: "#Pangatikan",
    category: "WISATA ALAM",
    location: "Sukamenak, Kec. Wanaraja, Garut",
    elevation: "1.512 mdpl",
    bestTime: "06.00 – 10.00 WIB",
    price: "Rp 15.000",
    distanceFromCity: "28 km dari Garut Kota",
    travelTime: "± 1 jam 10 menit",
    routeFromCity:
      "Alun-Alun Garut → Jl. Ahmad Yani → Karangpawitan → Jl. Raya Wanaraja → Pasar Wanaraja → belok kanan ke Jl. Talaga Bodas (Desa Sukamenak) menuju pos gerbang TWA.",
    routeFromBandung:
      "Tol Cileunyi / Cisumdawu → Nagreg → Kadungora → Leles → Tarogong → Garut Kota → lanjut arah Wanaraja.",
    roadCondition:
      "Aspal mulus hingga Wanaraja; 6 km terakhir berupa tanjakan curam dan jalan beton/berbatu sempit, pastikan rem dan mesin prima.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Kawah+Talaga+Bodas+Garut",
    description:
      "Danau kawah aktif dengan gradasi air putih kehijauan yang dikelilingi hutan pegunungan sejuk dan kolam pemandian air panas belerang alami.",
    image: "/images/talaga-bodas.jpg",
  },
  {
    id: "gunung-papandayan",
    title: "PAPANDAYAN",
    subtitle: "Hutan mati & padang edelweiss di atas awan",
    tag: "#Cisurupan",
    category: "DESTINASI",
    location: "Sirnajaya, Kec. Cisurupan, Garut",
    elevation: "2.665 mdpl",
    bestTime: "05.00 – 09.00 WIB",
    price: "Rp 30.000",
    distanceFromCity: "24 km dari Garut Kota",
    travelTime: "± 55 menit",
    routeFromCity:
      "Alun-Alun Garut → Jl. Cimanuk → Simpang Lima → Bayongbong → Jl. Raya Cisurupan → Alun-Alun Cisurupan → belok kanan ke Jl. Kawah Papandayan hingga area parkir Camp David.",
    routeFromBandung:
      "Tol Cileunyi → Nagreg → Leles → Tarogong → Jl. Otista → Bayongbong → Cisurupan → naik langsung ke gerbang TWA Gunung Papandayan.",
    roadCondition:
      "Jalan beraspal baik sampai area parkir utama Camp David (±1.800 mdpl) dengan tanjakan panjang berkelok di 7 km terakhir.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=TWA+Gunung+Papandayan+Garut",
    description:
      "Lanskap kawah belerang aktif yang berpadu dengan siluet pohon cantigi kering di Hutan Mati serta hamparan bunga abadi di Tegal Alun.",
    image: "/images/papandayan.jpg",
  },
  {
    id: "pantai-santolo",
    title: "PANTAI SANTOLO",
    subtitle: "Muara pertemuan laut selatan & dermaga tua",
    tag: "#Pameungpeuk",
    category: "DESTINASI",
    location: "Pamaliyan, Kec. Cikelet, Garut Selatan",
    elevation: "4 mdpl",
    bestTime: "15.30 – 18.00 WIB",
    price: "Rp 10.000",
    distanceFromCity: "88 km dari Garut Kota",
    travelTime: "± 2 jam 45 menit",
    routeFromCity:
      "Garut Kota → Bayongbong → Cisurupan → Cikajang → Jl. Raya Bungbulang / Pameungpeuk (via Cisompet) → Alun-Alun Pameungpeuk → arah Cikelet menuju gerbang Santolo.",
    routeFromBandung:
      "Alternatif 1: Nagreg – Garut Kota – Cikajang – Pameungpeuk. Alternatif 2: Ciwidey – Naringgul – Cidaun – menyusuri jalur Pansela (Rancabuaya – Santolo).",
    roadCondition:
      "Jalur berkelok tajam dan berkabut di kawasan hutan Cikajang–Cisompet; jalan relatif lebar dan mulus setelah memasuki Jalur Lintas Selatan.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Pantai+Santolo+Garut",
    description:
      "Garis pesisir selatan Garut dengan pulau karang kecil, jembatan gantung peninggalan kolonial, dan dermaga perahu nelayan tradisional.",
    image: "/images/santolo.jpg",
  },
  {
    id: "situ-bagendit",
    title: "SITU BAGENDIT",
    subtitle: "Danau legendaris berlatar siluet Gunung Cikuray",
    tag: "#Banyuresmi",
    category: "WISATA ALAM",
    location: "Sukamukti, Kec. Banyuresmi, Garut",
    elevation: "715 mdpl",
    bestTime: "06.30 – 09.30 WIB",
    price: "Rp 10.000",
    distanceFromCity: "11 km dari Garut Kota",
    travelTime: "± 25 menit",
    routeFromCity:
      "Alun-Alun Garut → Jl. Ahmad Yani → Bunderan Suci → Jl. Jenderal Sudirman → Jl. Raya Banyuresmi → gerbang utama Situ Bagendit di sisi kiri jalan.",
    routeFromBandung:
      "Tol Cileunyi → Nagreg → Kadungora → Leles → belok kiri di Simpang Tutugan Leles menuju Jl. Raya Banyuresmi (jalur pintas tanpa melewati kemacetan Tarogong).",
    roadCondition:
      "Jalan provinsi beraspal mulus, datar, dan sangat mudah diakses oleh kendaraan roda dua, mobil keluarga, maupun bus pariwisata.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Situ+Bagendit+Garut",
    description:
      "Perairan tenang dengan rakit bambu tradisional, jembatan terapung modern, dan pemandangan langsung menuju puncak kerucut Gunung Cikuray.",
    image: "/images/situ-bagendit.jpg",
  },
  {
    id: "candi-cangkuang",
    title: "CANGKUANG",
    subtitle: "Jejak peradaban Hindu kuno & Kampung Pulo",
    tag: "#Leles",
    category: "KULINER & BUDAYA",
    location: "Cangkuang, Kec. Leles, Garut",
    elevation: "705 mdpl",
    bestTime: "08.00 – 11.00 WIB",
    price: "Rp 15.000",
    distanceFromCity: "17 km dari Garut Kota",
    travelTime: "± 35 menit",
    routeFromCity:
      "Alun-Alun Garut → Jl. Otista (Tarogong) → Jl. Raya Leles → Alun-Alun Leles → belok kanan ke Jl. Cangkuang (±3 km) hingga area parkir dermaga rakit.",
    routeFromBandung:
      "Tol Cileunyi → Nagreg → Kadungora → Jl. Raya Leles → sebelum Alun-Alun Leles belok kiri ke Jl. Cangkuang.",
    roadCondition:
      "Aspal mulus hingga dermaga utama, dilanjutkan penyeberangan melintasi Situ Cangkuang menggunakan rakit bambu selama ±5 menit.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Candi+Cangkuang+Garut",
    description:
      "Candi abad ke-8 yang berdiri di pulau tengah danau, berdampingan dengan pemukiman adat Kampung Pulo yang menjaga tradisi leluhur.",
    image: "/images/cangkuang.jpg",
  },
];

const garutCulinaryList: CulinaryItem[] = [
  {
    name: "Dodol Garut (Picnic & Besto)",
    type: "Oleh-Oleh Legendaris",
    origin: "Garut Kota & Tarogong",
    priceRange: "Rp 20.000 – Rp 65.000",
    description:
      "Ikon oleh-oleh khas Garut bertekstur legit dari ketan, santan, dan gula merah dengan variasi rasa ketan hitam, wijen, durian, hingga cokelat.",
    recommendedSpot: "Sentra Oleh-Oleh Jl. Otista & Jl. Ahmad Yani",
  },
  {
    name: "Chocodot (Cokelat Isi Dodol)",
    type: "Oleh-Oleh Legendaris",
    origin: "Tarogong Kaler, Garut",
    priceRange: "Rp 15.000 – Rp 45.000",
    description:
      "Inovasi cokelat premium berpadu dengan potongan dodol Garut di bagian dalam, hadir dengan kemasan bertema budaya Sunda.",
    recommendedSpot: "Galeri Chocodot Jl. Otista No. 2",
  },
  {
    name: "Dorokdok (Kerupuk Kulit Sapi)",
    type: "Oleh-Oleh Legendaris",
    origin: "Sukaregang, Garut Kota",
    priceRange: "Rp 25.000 – Rp 85.000",
    description:
      "Kerupuk kulit sapi asli dari sentra penyamakan kulit Sukaregang yang digoreng renyah gurih, cocok disantap langsung atau bersama makanan berkuah.",
    recommendedSpot: "Sentra Kulit Sukaregang & Jl. Ciledug",
  },
  {
    name: "Ladu Malangbong",
    type: "Oleh-Oleh Legendaris",
    origin: "Kec. Malangbong, Garut",
    priceRange: "Rp 15.000 – Rp 30.000",
    description:
      "Camilan tradisional khas Garut utara berbahan ketan sangrai tumbuk, kelapa parut, dan gula aren dengan tekstur sedikit kasar namun manis gurih.",
    recommendedSpot: "Pasar Malangbong & Jalur Limbangan",
  },
  {
    name: "Emplod (Endog Lewo)",
    type: "Oleh-Oleh Legendaris",
    origin: "Lewo, Malangbong",
    priceRange: "Rp 12.000 – Rp 25.000",
    description:
      "Camilan bulat kecil seukuran kelereng berbahan singkong parut berbumbu yang digoreng garing dengan cita rasa asin gurih.",
    recommendedSpot: "Sentra Camilan Lewo & Toko Oleh-Oleh Tarogong",
  },
  {
    name: "Burayot",
    type: "Jajanan & Camilan",
    origin: "Leles & Wanaraja",
    priceRange: "Rp 15.000 – Rp 25.000 / besek",
    description:
      "Kue tradisional berbentuk bulat keriput dari tepung beras merah dan gula aren; renyah di bagian luar dan lembut legit di bagian dalam.",
    recommendedSpot: "Kawasan Wisata Cangkuang & Pasar Leles",
  },
  {
    name: "Baso Aci (Boci)",
    type: "Jajanan & Camilan",
    origin: "Garut Kota",
    priceRange: "Rp 15.000 – Rp 28.000",
    description:
      "Bakso kenyal berbahan tepung tapioka dengan isian lemak sapi (jando), disajikan dengan kuah kaldu gurih, cuanki lidah, sukro cikur, dan jeruk limau.",
    recommendedSpot: "Jl. Cimanuk & Kawasan Simpang Lima",
  },
  {
    name: "Soto Garut",
    type: "Hidangan Utama",
    origin: "Garut Kota",
    priceRange: "Rp 22.000 – Rp 35.000",
    description:
      "Soto bersantan kuning gurih dengan isian daging sapi, jeroan, dan potongan lobak, lalu ditaburi kacang kedelai goreng yang renyah.",
    recommendedSpot: "Soto Ahri Jl. Mandalagiri (sejak 1943)",
  },
];

const navTabs = [
  "DESTINASI",
  "WISATA ALAM",
  "KULINER & BUDAYA",
  "INFO RUTE",
] as const;

export default function GarutVoyageCatalog() {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const [activeNav, setActiveNav] = useState<string>("DESTINASI");
  const [culinaryFilter, setCulinaryFilter] = useState<string>("Semua");
  const [selectedDetail, setSelectedDetail] = useState<GarutDestination | null>(
    null
  );

  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const total = garutDestinations.length;
  const currentItem = garutDestinations[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelectNav = (tab: string) => {
    setActiveNav(tab);
    if (tab === "WISATA ALAM") {
      setActiveIndex(0);
    } else if (tab === "DESTINASI") {
      setActiveIndex(1);
    }
  };

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
    } else {
      setSearchQuery("");
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
        return;
      }

      if (e.key === "Escape") {
        if (isSearchOpen) {
          setIsSearchOpen(false);
          return;
        }
        if (selectedDetail) {
          setSelectedDetail(null);
          return;
        }
      }

      if (isSearchOpen || selectedDetail) return;

      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        setIsSearchOpen(true);
        return;
      }

      if (activeNav !== "INFO RUTE" && activeNav !== "KULINER & BUDAYA") {
        if (e.key === "ArrowLeft") handlePrev();
        if (e.key === "ArrowRight") handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedDetail, activeNav, isSearchOpen]);

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;
    return diff;
  };

  const filteredCulinary =
    culinaryFilter === "Semua"
      ? garutCulinaryList
      : garutCulinaryList.filter((item) => item.type === culinaryFilter);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchedDestinations = normalizedQuery
    ? garutDestinations.filter(
        (d) =>
          d.title.toLowerCase().includes(normalizedQuery) ||
          d.subtitle.toLowerCase().includes(normalizedQuery) ||
          d.location.toLowerCase().includes(normalizedQuery) ||
          d.tag.toLowerCase().includes(normalizedQuery) ||
          d.description.toLowerCase().includes(normalizedQuery)
      )
    : garutDestinations;

  const matchedCulinary = normalizedQuery
    ? garutCulinaryList.filter(
        (c) =>
          c.name.toLowerCase().includes(normalizedQuery) ||
          c.type.toLowerCase().includes(normalizedQuery) ||
          c.origin.toLowerCase().includes(normalizedQuery) ||
          c.description.toLowerCase().includes(normalizedQuery) ||
          c.recommendedSpot.toLowerCase().includes(normalizedQuery)
      )
    : garutCulinaryList.slice(0, 4);

  const handleSelectSearchedDestination = (dest: GarutDestination) => {
    const idx = garutDestinations.findIndex((item) => item.id === dest.id);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
    setActiveNav("DESTINASI");
    setIsSearchOpen(false);
    setSelectedDetail(dest);
  };

  const handleSelectSearchedCulinary = (item: CulinaryItem) => {
    setCulinaryFilter(item.type);
    setActiveNav("KULINER & BUDAYA");
    setIsSearchOpen(false);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-neutral-950 text-white select-none flex flex-col justify-between">
      {/* Latar Belakang Dinamis */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentItem.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 0.35, scale: 1.02 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="pointer-events-none fixed inset-0 bg-cover bg-center blur-md"
          style={{ backgroundImage: `url(${currentItem.image})` }}
        />
      </AnimatePresence>

      {/* Overlay Vignette Gelap */}
      <div className="pointer-events-none fixed inset-0 bg-linear-to-b from-black/80 via-black/55 to-black/95" />

      {/* Navbar Atas */}
      <header className="relative z-30 border-b border-white/10 bg-black/30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          <button
            onClick={() => setActiveNav("DESTINASI")}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="text-xl font-bold tracking-tight text-white">
              Garut<span className="text-amber-500">.</span>Atlas
            </span>
          </button>

          {/* Menu Tengah */}
          <nav className="hidden md:flex items-center gap-8 h-full">
            {navTabs.map((tab) => {
              const isActive = activeNav === tab;
              return (
                <button
                  key={tab}
                  onClick={() => handleSelectNav(tab)}
                  className={`relative h-full flex items-center text-[11px] font-semibold tracking-[0.18em] transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  {tab}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-white"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Aksi Kanan */}
          <div className="flex items-center gap-3">
            <button
              aria-label="Cari Destinasi & Kuliner"
              onClick={() => setIsSearchOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-neutral-300 hover:text-white hover:border-white/30 transition-colors text-xs"
            >
              <Search className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline text-[11px] text-neutral-400">
                Cari...
              </span>
              <kbd className="hidden lg:inline-block text-[10px] font-mono px-1.5 py-0.5 bg-black/50 border border-white/10 text-neutral-400 rounded">
                Ctrl K
              </kbd>
            </button>
            <Button
              onClick={() =>
                setActiveNav(
                  activeNav === "INFO RUTE" ? "DESTINASI" : "INFO RUTE"
                )
              }
              className="rounded-full bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-[11px] tracking-[0.15em] px-5 h-9 uppercase"
            >
              {activeNav === "INFO RUTE" ? "KEMBALI KE GALERI" : "INFO RUTE"}
            </Button>
          </div>
        </div>

        {/* Navigasi Mobile */}
        <div className="flex md:hidden items-center justify-around border-t border-white/10 px-2 py-2.5 overflow-x-auto gap-2">
          {navTabs.map((tab) => {
            const isActive = activeNav === tab;
            return (
              <button
                key={tab}
                onClick={() => handleSelectNav(tab)}
                className={`text-[10px] font-semibold tracking-widest px-2.5 py-1 rounded ${
                  isActive
                    ? "bg-white text-neutral-950"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </header>

      {/* TAMPILAN 1: HALAMAN INFO RUTE */}
      {activeNav === "INFO RUTE" ? (
        <main className="relative z-20 flex-1 max-w-6xl w-full mx-auto px-6 md:px-12 py-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="text-[11px] font-mono tracking-[0.2em] text-amber-400 uppercase">
                  PANDUAN AKSES & JALUR PERJALANAN
                </span>
                <h1 className="text-2xl md:text-4xl font-bold tracking-wide text-white mt-1">
                  Info Rute Destinasi Wisata Garut
                </h1>
              </div>
              <p className="text-xs text-neutral-300 max-w-md leading-relaxed">
                Estimasi jarak dan waktu tempuh diukur dari titik pusat{" "}
                <strong className="text-white">Alun-Alun Garut Kota</strong>{" "}
                dalam kondisi lalu lintas normal.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {garutDestinations.map((dest) => (
                <div
                  key={dest.id}
                  className="bg-neutral-900/80 backdrop-blur-md border border-white/10 p-6 flex flex-col justify-between space-y-5 hover:border-amber-500/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                      <span className="text-[11px] font-mono tracking-widest text-amber-400">
                        {dest.tag} • {dest.distanceFromCity}
                      </span>
                      <h2 className="text-xl font-bold tracking-wider text-white mt-0.5">
                        {dest.title}
                      </h2>
                      <p className="text-xs text-neutral-400 flex items-center gap-1.5 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        {dest.location}
                      </p>
                    </div>
                    <div className="text-right shrink-0 bg-neutral-950 border border-white/10 px-3 py-2">
                      <span className="text-[10px] text-neutral-500 block uppercase">
                        Waktu Tempuh
                      </span>
                      <span className="text-xs font-bold text-amber-400">
                        {dest.travelTime}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3.5 text-xs leading-relaxed">
                    <div className="space-y-1">
                      <span className="font-semibold text-white flex items-center gap-1.5">
                        <Navigation className="w-3.5 h-3.5 text-amber-500" />
                        Dari Alun-Alun Garut Kota:
                      </span>
                      <p className="text-neutral-300 pl-5">
                        {dest.routeFromCity}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="font-semibold text-white flex items-center gap-1.5">
                        <Car className="w-3.5 h-3.5 text-amber-500" />
                        Dari Arah Bandung / Tol Cileunyi:
                      </span>
                      <p className="text-neutral-300 pl-5">
                        {dest.routeFromBandung}
                      </p>
                    </div>

                    <div className="p-3 bg-neutral-950/90 border border-white/10 flex items-start gap-2.5 text-neutral-300">
                      <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Kondisi Medan:</strong>{" "}
                        {dest.roadCondition}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedDetail(dest)}
                      className="border-white/15 bg-transparent text-neutral-200 hover:bg-white/10 hover:text-white text-xs"
                    >
                      Lihat Tiket & Detail
                    </Button>
                    <a
                      href={dest.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-semibold text-xs transition-colors"
                    >
                      Buka Google Maps
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </main>
      ) : activeNav === "KULINER & BUDAYA" ? (
        /* TAMPILAN 2: HALAMAN KULINER, OLEH-OLEH & BUDAYA GARUT */
        <main className="relative z-20 flex-1 max-w-6xl w-full mx-auto px-6 md:px-12 py-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="text-[11px] font-mono tracking-[0.2em] text-amber-400 uppercase">
                  WARISAN TRADISI & GASTRONOMI PRIANGAN
                </span>
                <h1 className="text-2xl md:text-4xl font-bold tracking-wide text-white mt-1">
                  Kuliner, Oleh-Oleh & Budaya Garut
                </h1>
              </div>
              <p className="text-xs text-neutral-300 max-w-md leading-relaxed">
                Ragam sajian khas, camilan tradisional, hingga buah tangan
                legendaris yang wajib dicoba saat berkunjung ke Kabupaten Garut.
              </p>
            </div>

            <div className="bg-neutral-900/80 backdrop-blur-md border border-white/10 p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono tracking-widest text-amber-400 uppercase">
                  <Landmark className="w-3.5 h-3.5" />
                  SITUS CAGAR BUDAYA • #Leles
                </div>
                <h2 className="text-xl font-bold tracking-wider text-white">
                  Candi Cangkuang & Kampung Adat Pulo
                </h2>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {garutDestinations[4].description}
                </p>
              </div>
              <Button
                onClick={() => setSelectedDetail(garutDestinations[4])}
                className="shrink-0 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-semibold text-xs px-5"
              >
                Lihat Rute ke Cangkuang
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                "Semua",
                "Oleh-Oleh Legendaris",
                "Jajanan & Camilan",
                "Hidangan Utama",
              ].map((cat) => {
                const isSelected = culinaryFilter === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setCulinaryFilter(cat)}
                    className={`px-3.5 py-1.5 text-xs font-medium transition-colors border ${
                      isSelected
                        ? "bg-amber-500 text-neutral-950 border-amber-500 font-semibold"
                        : "bg-neutral-900/70 text-neutral-300 border-white/10 hover:border-white/30"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredCulinary.map((item) => (
                <div
                  key={item.name}
                  className="bg-neutral-900/80 backdrop-blur-md border border-white/10 p-5 flex flex-col justify-between space-y-4 hover:border-amber-500/40 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-wider uppercase px-2.5 py-0.5 bg-amber-500/15 text-amber-400 border border-amber-500/30">
                        {item.type === "Oleh-Oleh Legendaris" ? (
                          <ShoppingBag className="w-3 h-3" />
                        ) : (
                          <Utensils className="w-3 h-3" />
                        )}
                        {item.type}
                      </span>
                      <span className="text-xs font-mono font-semibold text-amber-400">
                        {item.priceRange}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold tracking-wide text-white">
                      {item.name}
                    </h3>

                    <p className="text-xs text-neutral-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-neutral-400">
                    <span>Asal: {item.origin}</span>
                    <span className="text-neutral-200 font-medium">
                      Lokasi: {item.recommendedSpot}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </main>
      ) : (
        /* TAMPILAN 3: 3D PERSPECTIVE CAROUSEL */
        <main className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 py-8">
          <div
            className="relative w-full max-w-6xl h-107.5 md:h-117.5 flex items-center justify-center"
            style={{ perspective: "1200px" }}
          >
            {/* Tombol Panah Kiri */}
            <button
              onClick={handlePrev}
              aria-label="Destinasi Sebelumnya"
              className="absolute left-2 md:left-6 z-40 p-3 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* 5 Kartu Perspektif */}
            <div className="relative w-full h-full flex items-center justify-center">
              {garutDestinations.map((item, idx) => {
                const offset = getRelativeOffset(idx);
                const isCenter = offset === 0;
                const absOffset = Math.abs(offset);

                const translateX = offset * 215;
                const translateZ = isCenter ? 60 : -absOffset * 90;
                const rotateY = offset * -14;
                const scale = isCenter ? 1 : absOffset === 1 ? 0.86 : 0.72;
                const opacity = isCenter ? 1 : absOffset === 1 ? 0.8 : 0.45;
                const zIndex = 30 - absOffset * 10;

                return (
                  <motion.div
                    key={item.id}
                    onClick={() => {
                      if (isCenter) {
                        setSelectedDetail(item);
                      } else {
                        setActiveIndex(idx);
                      }
                    }}
                    animate={{
                      x: translateX,
                      z: translateZ,
                      rotateY,
                      scale,
                      opacity,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 26,
                    }}
                    style={{
                      zIndex,
                      transformStyle: "preserve-3d",
                    }}
                    className={`absolute w-57.5 sm:w-65 md:w-72.5 h-90 md:h-102.5 rounded-sm overflow-hidden shadow-2xl cursor-pointer group ${
                      isCenter
                        ? "ring-1 ring-white/25 shadow-black/80"
                        : "brightness-75 hover:brightness-95"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-black/25" />

                    {isCenter && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-5 right-5 px-3 py-1 bg-black/45 backdrop-blur-md border border-white/15 text-[11px] font-medium tracking-wide text-white/90"
                      >
                        {item.tag}
                      </motion.div>
                    )}

                    {isCenter && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.15 }}
                        className="absolute bottom-6 left-6 right-6 space-y-2.5"
                      >
                        <div className="w-8 h-0.5 bg-amber-400" />
                        <p className="text-xs text-neutral-200/90 font-normal leading-relaxed">
                          {item.subtitle}
                        </p>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Tipografi Judul Besar Melayang di Tengah */}
            <div className="pointer-events-none absolute z-30 flex flex-col items-center text-center px-4 mt-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-1"
                >
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-[0.22em] text-white uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
                    {currentItem.title}
                  </h1>
                  <p className="text-xs sm:text-sm md:text-base font-semibold tracking-[0.28em] text-amber-400 uppercase drop-shadow">
                    — GARUT
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Tombol Panah Kanan */}
            <button
              onClick={handleNext}
              aria-label="Destinasi Berikutnya"
              className="absolute right-2 md:right-6 z-40 p-3 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Indikator Titik (Dots) */}
          <div className="flex items-center gap-2.5 mt-4 z-30">
            {garutDestinations.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Pilih ${item.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active
                      ? "w-6 bg-white"
                      : "w-1.5 bg-white/30 hover:bg-white/60"
                  }`}
                />
              );
            })}
          </div>
        </main>
      )}

      {/* Footer Info Singkat */}
      <footer className="relative z-20 max-w-7xl w-full mx-auto px-6 md:px-12 py-5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-400 tracking-wider border-t border-white/10 gap-2">
        <div className="flex items-center gap-3 flex-wrap justify-center">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-amber-500" />
            {currentItem.location}
          </span>
          <span className="text-neutral-600">•</span>
          <span>{currentItem.distanceFromCity}</span>
          <span className="text-neutral-600">•</span>
          <span>{currentItem.travelTime}</span>
        </div>
        <button
          onClick={() => setSelectedDetail(currentItem)}
          className="text-neutral-300 hover:text-amber-400 transition-colors uppercase font-medium"
        >
          Klik kartu tengah untuk detail rute & tiket →
        </button>
      </footer>

      {/* MODAL PENCARIAN INTERAKTIF (Destinasi, Lokasi, Kuliner & Oleh-Oleh) */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center p-4 pt-20 md:pt-24"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-neutral-900 border border-white/15 shadow-2xl overflow-hidden"
            >
              {/* Input Pencarian */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10 bg-neutral-950">
                <Search className="w-4 h-4 text-amber-400 shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari wisata (Papandayan, Santolo), daerah, atau oleh-oleh (Dodol, Dorokdok)..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none select-text"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="text-xs text-neutral-400 hover:text-white px-2 py-1"
                  >
                    Hapus
                  </button>
                )}
                <button
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Tutup Pencarian"
                  className="p-1.5 rounded bg-white/5 text-neutral-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Daftar Hasil Pencarian */}
              <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
                {/* Hasil Destinasi Wisata */}
                {matchedDestinations.length > 0 && (
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-neutral-400 uppercase">
                      Destinasi Wisata ({matchedDestinations.length})
                    </span>
                    <div className="space-y-2">
                      {matchedDestinations.map((dest) => (
                        <button
                          key={dest.id}
                          onClick={() => handleSelectSearchedDestination(dest)}
                          className="w-full text-left flex items-center justify-between gap-4 p-3 bg-neutral-950/80 hover:bg-white/10 border border-white/10 hover:border-amber-500/40 transition-colors group"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <img
                              src={dest.image}
                              alt={dest.title}
                              className="w-12 h-12 object-cover shrink-0 border border-white/10"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-bold tracking-wider text-white group-hover:text-amber-400 transition-colors truncate">
                                  {dest.title}
                                </p>
                                <span className="text-[10px] font-mono text-amber-400 shrink-0">
                                  {dest.tag}
                                </span>
                              </div>
                              <p className="text-xs text-neutral-400 truncate mt-0.5">
                                {dest.location} • {dest.travelTime}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-amber-400 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Hasil Kuliner & Oleh-Oleh */}
                {matchedCulinary.length > 0 && (
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-neutral-400 uppercase">
                      Kuliner & Oleh-Oleh Garut ({matchedCulinary.length})
                    </span>
                    <div className="space-y-2">
                      {matchedCulinary.map((item) => (
                        <button
                          key={item.name}
                          onClick={() => handleSelectSearchedCulinary(item)}
                          className="w-full text-left flex items-center justify-between gap-4 p-3 bg-neutral-950/80 hover:bg-white/10 border border-white/10 hover:border-amber-500/40 transition-colors group"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <p className="text-sm font-semibold text-white group-hover:text-amber-400 transition-colors">
                                {item.name}
                              </p>
                              <span className="text-[10px] font-mono px-2 py-0.5 bg-amber-500/15 text-amber-400 border border-amber-500/30">
                                {item.type}
                              </span>
                            </div>
                            <p className="text-xs text-neutral-400 truncate mt-1">
                              {item.recommendedSpot} • {item.priceRange}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-amber-400 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tampilan Jika Tidak Ada Hasil */}
                {matchedDestinations.length === 0 &&
                  matchedCulinary.length === 0 && (
                    <div className="py-10 text-center space-y-2">
                      <p className="text-sm text-neutral-300">
                        Tidak ditemukan hasil untuk{" "}
                        <span className="text-amber-400 font-semibold">
                          "{searchQuery}"
                        </span>
                      </p>
                      <p className="text-xs text-neutral-500">
                        Coba kata kunci lain seperti "Papandayan", "Santolo",
                        "Dodol", atau "Baso Aci".
                      </p>
                    </div>
                  )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Detail Destinasi & Rute Lengkap */}
      <AnimatePresence>
        {selectedDetail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDetail(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-neutral-900 border border-white/15 overflow-hidden shadow-2xl my-8"
            >
              <div className="relative h-52 w-full">
                <img
                  src={selectedDetail.image}
                  alt={selectedDetail.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-neutral-900 via-neutral-900/35 to-transparent" />
                <button
                  onClick={() => setSelectedDetail(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <span className="text-[11px] font-mono tracking-widest text-amber-400 uppercase">
                    {selectedDetail.tag} • {selectedDetail.distanceFromCity}
                  </span>
                  <h2 className="text-2xl font-bold tracking-wider text-white mt-0.5">
                    {selectedDetail.title}
                  </h2>
                </div>
              </div>

              <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {selectedDetail.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 bg-neutral-950 border border-white/10 text-xs">
                  <div className="space-y-1">
                    <span className="text-neutral-500 flex items-center gap-1">
                      <Compass className="w-3.5 h-3.5 text-amber-500" />
                      Ketinggian
                    </span>
                    <p className="font-semibold text-white">
                      {selectedDetail.elevation}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-neutral-500 flex items-center gap-1">
                      <Route className="w-3.5 h-3.5 text-amber-500" />
                      Tempuh
                    </span>
                    <p className="font-semibold text-white">
                      {selectedDetail.travelTime}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-neutral-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      Waktu Ideal
                    </span>
                    <p className="font-semibold text-white">
                      {selectedDetail.bestTime}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-neutral-500">Tiket Masuk</span>
                    <p className="font-semibold text-amber-400">
                      {selectedDetail.price}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-xs border-t border-white/10 pt-4">
                  <h3 className="font-bold tracking-wider uppercase text-amber-400">
                    Panduan Rute Perjalanan
                  </h3>
                  <div className="space-y-1">
                    <span className="font-semibold text-white">
                      1. Dari Alun-Alun Garut Kota:
                    </span>
                    <p className="text-neutral-300 leading-relaxed">
                      {selectedDetail.routeFromCity}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-semibold text-white">
                      2. Dari Arah Bandung / Tol Cileunyi:
                    </span>
                    <p className="text-neutral-300 leading-relaxed">
                      {selectedDetail.routeFromBandung}
                    </p>
                  </div>
                  <div className="p-3 bg-neutral-950 border border-white/10 text-neutral-300 leading-relaxed">
                    <strong className="text-amber-400">Catatan Medan: </strong>
                    {selectedDetail.roadCondition}
                  </div>
                </div>

                <div className="flex flex-wrap justify-end gap-3 pt-2 border-t border-white/10">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedDetail(null)}
                    className="border-white/15 bg-transparent text-neutral-300 hover:bg-white/10 hover:text-white text-xs"
                  >
                    Tutup
                  </Button>
                  <a
                    href={selectedDetail.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-semibold text-xs transition-colors"
                  >
                    Navigasi di Google Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}