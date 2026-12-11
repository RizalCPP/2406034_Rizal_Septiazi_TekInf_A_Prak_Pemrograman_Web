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
  Briefcase,
  Plus,
  Check,
  Trash2,
  Users,
  Wallet,
  Camera,
  Tent,
  Sun,
  Waves,
  Thermometer,
  Backpack,
  CheckSquare,
  Square,
  Copy,
  Share2,
} from "lucide-react";

type GalleryPhoto = {
  url: string;
  caption: string;
};

type TripType = "One-Day Trip" | "Camping & Pendakian" | "Lintas Selatan";

type GarutDestination = {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  category: "DESTINASI" | "WISATA ALAM" | "KULINER & BUDAYA";
  tripTypes: TripType[];
  location: string;
  elevation: string;
  microWeather: string;
  tempRange: string;
  gearChecklist: string[];
  bestTime: string;
  price: string;
  ticketPriceNum: number;
  distanceKm: number;
  distanceFromCity: string;
  travelTime: string;
  routeFromCity: string;
  routeFromBandung: string;
  roadCondition: string;
  mapsUrl: string;
  description: string;
  image: string;
  gallery: GalleryPhoto[];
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
    tripTypes: ["One-Day Trip"],
    location: "Sukamenak, Kec. Wanaraja, Garut",
    elevation: "1.512 mdpl",
    tempRange: "14°C – 21°C",
    microWeather:
      "Sejuk berkabut tipis dengan embusan uap belerang di area tepi kawah; hujan lokal sering turun selepas pukul 13.00 WIB.",
    gearChecklist: [
      "Masker medis / buff (pelindung aroma belerang)",
      "Jaket ringan tahan angin (windbreaker)",
      "Baju ganti & handuk (jika berendam di kolam air panas)",
      "Sepatu atau sandal anti-selip (jalur tanah lembap)",
    ],
    bestTime: "06.00 – 10.00 WIB",
    price: "Rp 15.000",
    ticketPriceNum: 15000,
    distanceKm: 28,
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
    gallery: [
      {
        url: "/images/talaga-bodas.jpg",
        caption: "Panorama utama Danau Kawah Talaga Bodas",
      },
      {
        url: "/images/talaga-bodas-2.jpg",
        caption: "Tepian pasir putih & uap belerang kawah",
      },
      {
        url: "/images/talaga-bodas-3.jpg",
        caption: "Kolam rendam air panas alami di lereng hutan",
      },
    ],
  },
  {
    id: "gunung-papandayan",
    title: "PAPANDAYAN",
    subtitle: "Hutan mati & padang edelweiss di atas awan",
    tag: "#Cisurupan",
    category: "DESTINASI",
    tripTypes: ["Camping & Pendakian", "One-Day Trip"],
    location: "Sirnajaya, Kec. Cisurupan, Garut",
    elevation: "2.665 mdpl",
    tempRange: "8°C – 16°C",
    microWeather:
      "Dingin menusuk saat dini hari & pagi dengan angin gunung kencang serta paparan gas solfatara aktif di jalur kawah.",
    gearChecklist: [
      "Jaket tebal / insulasi (windproof & waterproof)",
      "Masker respirator / kain basah (melewati area kawah belerang)",
      "Sepatu trekking berdaya cengkeram kuat (jalur berbatu)",
      "Jas hujan ponco, kupluk, & sarung tangan",
    ],
    bestTime: "05.00 – 09.00 WIB",
    price: "Rp 30.000",
    ticketPriceNum: 30000,
    distanceKm: 24,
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
    gallery: [
      {
        url: "/images/papandayan.jpg",
        caption: "Kawah aktif Papandayan & tebing vulkanik",
      },
      {
        url: "/images/papandayan-2.jpg",
        caption: "Siluet batang cantigi di kawasan Hutan Mati",
      },
      {
        url: "/images/papandayan-3.jpg",
        caption: "Padang bunga edelweiss di Tegal Alun",
      },
    ],
  },
  {
    id: "pantai-santolo",
    title: "PANTAI SANTOLO",
    subtitle: "Muara pertemuan laut selatan & dermaga tua",
    tag: "#Pameungpeuk",
    category: "DESTINASI",
    tripTypes: ["Lintas Selatan"],
    location: "Pamaliyan, Kec. Cikelet, Garut Selatan",
    elevation: "4 mdpl",
    tempRange: "26°C – 33°C",
    microWeather:
      "Panas terik pesisir dengan angin laut Samudra Hindia yang bertiup kencang dan kelembapan tinggi sepanjang siang.",
    gearChecklist: [
      "Tabir surya (sunscreen SPF 50+) & kacamata hitam",
      "Topi lebar & pakaian bahan katun menyerap keringat",
      "Sandal gunung / sandal karet (aman di area karang)",
      "Dry bag / kantong tahan air untuk gawai saat naik perahu",
    ],
    bestTime: "15.30 – 18.00 WIB",
    price: "Rp 10.000",
    ticketPriceNum: 10000,
    distanceKm: 88,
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
    gallery: [
      {
        url: "/images/santolo.jpg",
        caption: "Garis pantai & gugusan karang selatan Santolo",
      },
      {
        url: "/images/santolo-2.jpg",
        caption: "Muara Cilauteureun & jembatan penyeberangan pulau",
      },
      {
        url: "/images/santolo-3.jpg",
        caption: "Sandaran perahu nelayan saat senja di dermaga",
      },
    ],
  },
  {
    id: "situ-bagendit",
    title: "SITU BAGENDIT",
    subtitle: "Danau legendaris berlatar siluet Gunung Cikuray",
    tag: "#Banyuresmi",
    category: "WISATA ALAM",
    tripTypes: ["One-Day Trip"],
    location: "Sukamukti, Kec. Banyuresmi, Garut",
    elevation: "715 mdpl",
    tempRange: "21°C – 28°C",
    microWeather:
      "Cerah sejuk pada pagi hari dengan kabut tipis di atas permukaan danau, lalu menghangat saat menjelang tengah hari.",
    gearChecklist: [
      "Topi atau payung lipat (area jembatan terapung terbuka)",
      "Sepatu kets / alas kaki nyaman untuk berjalan di pedestrian",
      "Kamera / lensa tele untuk memotret latar Gunung Cikuray",
      "Botol minum isi ulang",
    ],
    bestTime: "06.30 – 09.30 WIB",
    price: "Rp 10.000",
    ticketPriceNum: 10000,
    distanceKm: 11,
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
    gallery: [
      {
        url: "/images/situ-bagendit.jpg",
        caption: "Perairan tenang Situ Bagendit & latar pegunungan",
      },
      {
        url: "/images/situ-bagendit-2.jpg",
        caption: "Rakit bambu tradisional di tengah danau",
      },
      {
        url: "/images/situ-bagendit-3.jpg",
        caption: "Jalur pedestrian & taman tepi danau",
      },
    ],
  },
  {
    id: "candi-cangkuang",
    title: "CANGKUANG",
    subtitle: "Jejak peradaban Hindu kuno & Kampung Pulo",
    tag: "#Leles",
    category: "KULINER & BUDAYA",
    tripTypes: ["One-Day Trip"],
    location: "Cangkuang, Kec. Leles, Garut",
    elevation: "705 mdpl",
    tempRange: "22°C – 29°C",
    microWeather:
      "Teduh di bawah rimbun pepohonan pulau candi, namun cukup terik saat menyeberangi danau dengan rakit bambu terbuka.",
    gearChecklist: [
      "Pakaian sopan & rapi (kawasan cagar budaya & pemukiman adat)",
      "Alas kaki yang mudah dilepas saat memasuki area museum/candi",
      "Uang tunai pecahan kecil (untuk tiket rakit & jajanan burayot)",
      "Pelindung sinar matahari (topi / kacamata)",
    ],
    bestTime: "08.00 – 11.00 WIB",
    price: "Rp 15.000",
    ticketPriceNum: 15000,
    distanceKm: 17,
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
    gallery: [
      {
        url: "/images/cangkuang.jpg",
        caption: "Bangunan utama Candi Cangkuang abad ke-8",
      },
      {
        url: "/images/cangkuang-2.jpg",
        caption: "Deretan rumah adat Kampung Pulo di sisi candi",
      },
      {
        url: "/images/cangkuang-3.jpg",
        caption: "Penyeberangan rakit bambu melintasi Situ Cangkuang",
      },
    ],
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

const tripFilterOptions: {
  label: string;
  value: "Semua" | TripType;
  icon: React.ElementType;
}[] = [
  { label: "Semua Destinasi", value: "Semua", icon: Compass },
  { label: "One-Day Trip", value: "One-Day Trip", icon: Sun },
  { label: "Camping & Pendakian", value: "Camping & Pendakian", icon: Tent },
  { label: "Lintas Selatan", value: "Lintas Selatan", icon: Waves },
];

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function GarutVoyageCatalog() {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const [activeNav, setActiveNav] = useState<string>("DESTINASI");
  const [selectedTripType, setSelectedTripType] = useState<"Semua" | TripType>(
    "Semua"
  );
  const [culinaryFilter, setCulinaryFilter] = useState<string>("Semua");
  const [selectedDetail, setSelectedDetail] = useState<GarutDestination | null>(
    null
  );
  const [detailPhotoIndex, setDetailPhotoIndex] = useState<number>(0);

  // State Checklist Perlengkapan Interaktif per Destinasi
  const [checkedGearMap, setCheckedGearMap] = useState<
    Record<string, string[]>
  >({});

  // State Pencarian
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // State Itinerary Builder & Kalkulator Biaya
  const [isPlanOpen, setIsPlanOpen] = useState<boolean>(false);
  const [plannedIds, setPlannedIds] = useState<string[]>([
    "gunung-papandayan",
    "candi-cangkuang",
  ]);
  const [peopleCount, setPeopleCount] = useState<number>(2);
  const [originPoint, setOriginPoint] = useState<"garut" | "bandung">("garut");
  const [souvenirBudgetPerPerson, setSouvenirBudgetPerPerson] =
    useState<number>(50000);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);

  // State Notifikasi Salin Rencana (Poin 5)
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const visibleDestinations =
    selectedTripType === "Semua"
      ? garutDestinations
      : garutDestinations.filter((d) =>
          d.tripTypes.includes(selectedTripType)
        );

  const total = visibleDestinations.length;
  const safeActiveIndex = activeIndex < total ? activeIndex : 0;
  const currentItem = visibleDestinations[safeActiveIndex] || garutDestinations[0];

  const handleSelectTripType = (trip: "Semua" | TripType) => {
    setSelectedTripType(trip);
    setActiveIndex(0);
  };

  const openDestinationDetail = (dest: GarutDestination) => {
    setDetailPhotoIndex(0);
    setSelectedDetail(dest);
  };

  const toggleGearItem = (destId: string, gearItem: string) => {
    setCheckedGearMap((prev) => {
      const currentList = prev[destId] || [];
      const updated = currentList.includes(gearItem)
        ? currentList.filter((i) => i !== gearItem)
        : [...currentList, gearItem];
      return { ...prev, [destId]: updated };
    });
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem("garut_atlas_itinerary_v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.plannedIds)) setPlannedIds(parsed.plannedIds);
        if (typeof parsed.peopleCount === "number")
          setPeopleCount(parsed.peopleCount);
        if (parsed.originPoint === "garut" || parsed.originPoint === "bandung")
          setOriginPoint(parsed.originPoint);
        if (typeof parsed.souvenirBudgetPerPerson === "number")
          setSouvenirBudgetPerPerson(parsed.souvenirBudgetPerPerson);
        if (parsed.checkedGearMap && typeof parsed.checkedGearMap === "object")
          setCheckedGearMap(parsed.checkedGearMap);
      }
    } catch {
      // Abaikan jika akses localStorage dibatasi
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(
        "garut_atlas_itinerary_v1",
        JSON.stringify({
          plannedIds,
          peopleCount,
          originPoint,
          souvenirBudgetPerPerson,
          checkedGearMap,
        })
      );
    } catch {
      // Abaikan error penyimpanan
    }
  }, [
    plannedIds,
    peopleCount,
    originPoint,
    souvenirBudgetPerPerson,
    checkedGearMap,
    isHydrated,
  ]);

  const toggleDestinationInPlan = (id: string) => {
    setPlannedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handlePrev = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelectNav = (tab: string) => {
    setActiveNav(tab);
    if (tab === "WISATA ALAM") {
      setSelectedTripType("Semua");
      setActiveIndex(0);
    } else if (tab === "DESTINASI") {
      setSelectedTripType("Semua");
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
        if (isPlanOpen) {
          setIsPlanOpen(false);
          return;
        }
        if (selectedDetail) {
          setSelectedDetail(null);
          return;
        }
      }

      if (selectedDetail) {
        const galleryLen = selectedDetail.gallery.length;
        if (e.key === "ArrowLeft") {
          setDetailPhotoIndex(
            (prev) => (prev - 1 + galleryLen) % galleryLen
          );
        }
        if (e.key === "ArrowRight") {
          setDetailPhotoIndex((prev) => (prev + 1) % galleryLen);
        }
        return;
      }

      if (isSearchOpen || isPlanOpen) return;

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
  }, [selectedDetail, activeNav, isSearchOpen, isPlanOpen, total]);

  const getRelativeOffset = (index: number) => {
    if (total === 1) return 0;
    let diff = index - safeActiveIndex;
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
          d.description.toLowerCase().includes(normalizedQuery) ||
          d.tripTypes.some((t) => t.toLowerCase().includes(normalizedQuery))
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
    setSelectedTripType("Semua");
    const idx = garutDestinations.findIndex((item) => item.id === dest.id);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
    setActiveNav("DESTINASI");
    setIsSearchOpen(false);
    openDestinationDetail(dest);
  };

  const handleSelectSearchedCulinary = (item: CulinaryItem) => {
    setCulinaryFilter(item.type);
    setActiveNav("KULINER & BUDAYA");
    setIsSearchOpen(false);
  };

  // Perhitungan Kalkulator Biaya Perjalanan
  const plannedDestinations = garutDestinations.filter((d) =>
    plannedIds.includes(d.id)
  );

  const totalTicketCost = plannedDestinations.reduce(
    (sum, item) => sum + item.ticketPriceNum * peopleCount,
    0
  );

  const baseApproachKm =
    plannedDestinations.length === 0
      ? 0
      : originPoint === "bandung"
      ? 62
      : 0;

  const destinationsRoundTripKm = plannedDestinations.reduce(
    (sum, item) => sum + item.distanceKm * 1.6,
    0
  );

  const estimatedTotalKm = Math.round(
    baseApproachKm * 2 + destinationsRoundTripKm
  );

  const estimatedFuelAndParking =
    plannedDestinations.length === 0
      ? 0
      : Math.ceil(estimatedTotalKm / 12) * 10000 +
        plannedDestinations.length * 10000;

  const totalSouvenirCost =
    plannedDestinations.length === 0
      ? 0
      : souvenirBudgetPerPerson * peopleCount;

  const grandTotalCost =
    totalTicketCost + estimatedFuelAndParking + totalSouvenirCost;

  // Generator Teks Ringkasan Rencana Perjalanan (Poin 5)
  const buildItinerarySummaryText = () => {
    const originLabel =
      originPoint === "garut" ? "Alun-Alun Garut Kota" : "Bandung";

    const destinationLines = plannedDestinations
      .map(
        (d, i) =>
          `${i + 1}. *${d.title}* (${d.tag})\n   • Tiket: ${d.price}/org | Suhu: ${d.tempRange} | Ideal: ${d.bestTime}\n   • Maps: ${d.mapsUrl}`
      )
      .join("\n");

    const perPersonShare =
      peopleCount > 0 ? Math.round(grandTotalCost / peopleCount) : 0;

    return [
      `🗺️ *RENCANA PERJALANAN WISATA GARUT*`,
      `Disusun via *Garut.Atlas*`,
      ``,
      `• Titik Berangkat: ${originLabel}`,
      `• Jumlah Peserta: ${peopleCount} Orang`,
      `• Estimasi Jarak Tempuh: ±${estimatedTotalKm} km (PP)`,
      ``,
      `📍 *Daftar Destinasi Kunjungan:*`,
      destinationLines,
      ``,
      `💰 *Rincian Estimasi Biaya:*`,
      `• Tiket Masuk (${peopleCount} org): ${formatRupiah(totalTicketCost)}`,
      `• BBM & Parkir: ${formatRupiah(estimatedFuelAndParking)}`,
      `• Anggaran Oleh-Oleh: ${formatRupiah(totalSouvenirCost)}`,
      `• *Total Estimasi:* *${formatRupiah(grandTotalCost)}* (~${formatRupiah(perPersonShare)}/orang)`,
    ].join("\n");
  };

  const handleCopyItinerary = async () => {
    if (plannedDestinations.length === 0) return;
    const text = buildItinerarySummaryText();
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    } catch {
      // Fallback jika API clipboard browser dibatasi
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    }
  };

  const handleShareWhatsApp = () => {
    if (plannedDestinations.length === 0) return;
    const text = buildItinerarySummaryText();
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const activePhoto: GalleryPhoto | null = selectedDetail
    ? selectedDetail.gallery[detailPhotoIndex] || selectedDetail.gallery[0]
    : null;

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
            onClick={() => {
              setSelectedTripType("Semua");
              setActiveNav("DESTINASI");
            }}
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
          <div className="flex items-center gap-2.5">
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
              onClick={() => setIsPlanOpen(true)}
              className="rounded-full bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-[11px] tracking-[0.12em] px-4 h-9 uppercase inline-flex items-center gap-2"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>RENCANA</span>
              <span className="px-1.5 py-0.2 rounded-full bg-neutral-950 text-amber-400 text-[10px] font-mono">
                {plannedIds.length}
              </span>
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
              {garutDestinations.map((dest) => {
                const isPlanned = plannedIds.includes(dest.id);
                return (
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

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openDestinationDetail(dest)}
                          className="border-white/15 bg-transparent text-neutral-200 hover:bg-white/10 hover:text-white text-xs"
                        >
                          Galeri & Detail
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleDestinationInPlan(dest.id)}
                          className={`text-xs ${
                            isPlanned
                              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                              : "border-white/15 bg-transparent text-neutral-200 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          {isPlanned ? (
                            <>
                              <Check className="w-3.5 h-3.5 mr-1" />
                              Terpilih
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5 mr-1" />
                              Rencana
                            </>
                          )}
                        </Button>
                      </div>
                      <a
                        href={dest.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-semibold text-xs transition-colors"
                      >
                        Google Maps
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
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
                onClick={() => openDestinationDetail(garutDestinations[4])}
                className="shrink-0 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-semibold text-xs px-5"
              >
                Lihat Galeri & Rute Cangkuang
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
        /* TAMPILAN 3: 3D PERSPECTIVE CAROUSEL + FILTER SKENARIO PERJALANAN */
        <main className="relative z-20 flex-1 flex flex-col items-center justify-center px-4 py-6">
          <div className="z-30 flex flex-wrap items-center justify-center gap-2 mb-3">
              {tripFilterOptions.map((option) => {
                const IconComponent = option.icon;
                const isSelected = selectedTripType === option.value;
                const tripValue = option.value;
                const count =
                  tripValue === "Semua"
                    ? garutDestinations.length
                    : garutDestinations.filter((d) =>
                        d.tripTypes.includes(tripValue)
                      ).length;

              return (
                <button
                  key={option.value}
                  onClick={() => handleSelectTripType(option.value)}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-medium tracking-wide border transition-all ${
                    isSelected
                      ? "bg-white text-neutral-950 border-white font-semibold shadow-md"
                      : "bg-black/45 backdrop-blur-md text-neutral-300 border-white/15 hover:border-white/35 hover:text-white"
                  }`}
                >
                  <IconComponent
                    className={`w-3.5 h-3.5 ${
                      isSelected ? "text-amber-600" : "text-amber-400"
                    }`}
                  />
                  <span>{option.label}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 rounded-full ${
                      isSelected
                        ? "bg-neutral-950/10 text-neutral-900"
                        : "bg-white/10 text-neutral-400"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="relative w-full max-w-6xl h-107.5 md:h-117.5 flex items-center justify-center"
            style={{ perspective: "1200px" }}
          >
            {total > 1 && (
              <button
                onClick={handlePrev}
                aria-label="Destinasi Sebelumnya"
                className="absolute left-2 md:left-6 z-40 p-3 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <div className="relative w-full h-full flex items-center justify-center">
              {visibleDestinations.map((item, idx) => {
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
                        openDestinationDetail(item);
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
                        className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2"
                      >
                        <span className="px-2.5 py-1 bg-amber-500/90 text-neutral-950 text-[10px] font-bold tracking-wider uppercase">
                          {item.tripTypes[0]}
                        </span>
                        <span className="px-2.5 py-1 bg-black/50 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white/90">
                          {item.tempRange}
                        </span>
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

            {total > 1 && (
              <button
                onClick={handleNext}
                aria-label="Destinasi Berikutnya"
                className="absolute right-2 md:right-6 z-40 p-3 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 mt-3 z-30">
            {visibleDestinations.map((item, idx) => {
              const active = idx === safeActiveIndex;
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
          <span>Suhu {currentItem.tempRange}</span>
          <span className="text-neutral-600">•</span>
          <span>{currentItem.travelTime}</span>
        </div>
        <button
          onClick={() => openDestinationDetail(currentItem)}
          className="text-neutral-300 hover:text-amber-400 transition-colors uppercase font-medium"
        >
          Klik kartu tengah untuk galeri, perlengkapan & detail rute →
        </button>
      </footer>

      {/* DRAWER / PANEL RENCANA PERJALANAN, KALKULATOR & BAGIKAN RUTE (POIN 5) */}
      <AnimatePresence>
        {isPlanOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsPlanOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-neutral-950 border-l border-white/15 h-full flex flex-col justify-between shadow-2xl"
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between bg-neutral-900/60">
                <div>
                  <span className="text-[10px] font-mono tracking-[0.2em] text-amber-400 uppercase">
                    ITINERARY & ESTIMASI ANGGARAN
                  </span>
                  <h2 className="text-lg font-bold tracking-wide text-white mt-0.5">
                    Rencana Perjalanan Garut
                  </h2>
                </div>
                <button
                  onClick={() => setIsPlanOpen(false)}
                  aria-label="Tutup Rencana"
                  className="p-2 rounded-full bg-white/5 text-neutral-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-neutral-900 border border-white/10 space-y-2">
                    <span className="text-[11px] text-neutral-400 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-amber-400" />
                      Jumlah Peserta
                    </span>
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() =>
                          setPeopleCount((prev) => Math.max(1, prev - 1))
                        }
                        className="w-7 h-7 bg-neutral-950 border border-white/15 text-white hover:border-amber-400 text-sm font-bold"
                      >
                        -
                      </button>
                      <span className="text-sm font-mono font-bold text-white">
                        {peopleCount} Orang
                      </span>
                      <button
                        onClick={() =>
                          setPeopleCount((prev) => Math.min(20, prev + 1))
                        }
                        className="w-7 h-7 bg-neutral-950 border border-white/15 text-white hover:border-amber-400 text-sm font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="p-3 bg-neutral-900 border border-white/10 space-y-2">
                    <span className="text-[11px] text-neutral-400 flex items-center gap-1.5">
                      <Car className="w-3.5 h-3.5 text-amber-400" />
                      Titik Berangkat
                    </span>
                    <div className="grid grid-cols-2 gap-1">
                      <button
                        onClick={() => setOriginPoint("garut")}
                        className={`py-1.5 text-[11px] font-semibold border transition-colors ${
                          originPoint === "garut"
                            ? "bg-amber-500 text-neutral-950 border-amber-500"
                            : "bg-neutral-950 text-neutral-400 border-white/10 hover:text-white"
                        }`}
                      >
                        Garut Kota
                      </button>
                      <button
                        onClick={() => setOriginPoint("bandung")}
                        className={`py-1.5 text-[11px] font-semibold border transition-colors ${
                          originPoint === "bandung"
                            ? "bg-amber-500 text-neutral-950 border-amber-500"
                            : "bg-neutral-950 text-neutral-400 border-white/10 hover:text-white"
                        }`}
                      >
                        Bandung
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 bg-neutral-900 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-400 flex items-center gap-1.5">
                      <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
                      Alokasi Oleh-Oleh / Orang
                    </span>
                    <span className="font-mono font-semibold text-amber-400">
                      {formatRupiah(souvenirBudgetPerPerson)}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 pt-1">
                    {[0, 50000, 100000, 150000].map((val) => (
                      <button
                        key={val}
                        onClick={() => setSouvenirBudgetPerPerson(val)}
                        className={`py-1 text-[10px] font-mono border transition-colors ${
                          souvenirBudgetPerPerson === val
                            ? "bg-white text-neutral-950 border-white font-bold"
                            : "bg-neutral-950 text-neutral-400 border-white/10 hover:text-white"
                        }`}
                      >
                        {val === 0 ? "Tanpa" : `${val / 1000}rb`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-neutral-300">
                      Destinasi Dipilih ({plannedDestinations.length})
                    </span>
                    {plannedDestinations.length > 0 && (
                      <button
                        onClick={() => setPlannedIds([])}
                        className="text-[11px] text-neutral-500 hover:text-red-400 transition-colors"
                      >
                        Kosongkan
                      </button>
                    )}
                  </div>

                  {plannedDestinations.length === 0 ? (
                    <div className="p-6 border border-dashed border-white/15 text-center space-y-2">
                      <p className="text-xs text-neutral-400">
                        Belum ada destinasi yang ditambahkan ke rencana.
                      </p>
                      <p className="text-[11px] text-neutral-500">
                        Pilih destinasi di bawah atau klik kartu wisata untuk
                        memasukkannya ke daftar.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {plannedDestinations.map((dest, idx) => (
                        <div
                          key={dest.id}
                          className="p-3 bg-neutral-900/90 border border-white/10 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-6 h-6 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[11px] font-mono font-bold flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-bold tracking-wider text-white truncate">
                                {dest.title}
                              </p>
                              <p className="text-[11px] text-neutral-400 truncate">
                                Tiket {dest.price}/org • Suhu {dest.tempRange}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => toggleDestinationInPlan(dest.id)}
                            aria-label={`Hapus ${dest.title}`}
                            className="p-1.5 text-neutral-500 hover:text-red-400 transition-colors shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {plannedDestinations.length < garutDestinations.length && (
                    <div className="pt-2 space-y-2">
                      <span className="text-[10px] font-mono tracking-wider text-neutral-500 uppercase">
                        Tambah Cepat Destinasi Lain:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {garutDestinations
                          .filter((d) => !plannedIds.includes(d.id))
                          .map((dest) => (
                            <button
                              key={dest.id}
                              onClick={() => toggleDestinationInPlan(dest.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] bg-neutral-900 hover:bg-white/10 border border-white/10 text-neutral-300 transition-colors"
                            >
                              <Plus className="w-3 h-3 text-amber-400" />
                              {dest.title}
                            </button>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Ringkasan Biaya & Tombol Salin / Bagikan Rute (Poin 5) */}
              <div className="p-6 border-t border-white/15 bg-neutral-900 space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-neutral-400">
                    <span>
                      Tiket Masuk ({plannedDestinations.length} lokasi ×{" "}
                      {peopleCount} org)
                    </span>
                    <span className="font-mono text-white">
                      {formatRupiah(totalTicketCost)}
                    </span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>
                      Estimasi BBM & Parkir (±{estimatedTotalKm} km PP)
                    </span>
                    <span className="font-mono text-white">
                      {formatRupiah(estimatedFuelAndParking)}
                    </span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Anggaran Oleh-Oleh ({peopleCount} org)</span>
                    <span className="font-mono text-white">
                      {formatRupiah(totalSouvenirCost)}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-neutral-400 flex items-center gap-1">
                      <Wallet className="w-3 h-3 text-amber-400" />
                      Total Estimasi Biaya
                    </span>
                    <p className="text-xl font-bold font-mono text-amber-400 mt-0.5">
                      {formatRupiah(grandTotalCost)}
                    </p>
                  </div>
                  {peopleCount > 1 && plannedDestinations.length > 0 && (
                    <div className="text-right">
                      <span className="text-[10px] text-neutral-500 block">
                        Patungan / Orang
                      </span>
                      <span className="text-xs font-mono font-semibold text-neutral-200">
                        {formatRupiah(Math.round(grandTotalCost / peopleCount))}
                      </span>
                    </div>
                  )}
                </div>

                {/* Aksi Bagikan Rute */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={plannedDestinations.length === 0}
                    onClick={handleCopyItinerary}
                    className={`text-xs border transition-colors ${
                      isCopied
                        ? "border-emerald-500/50 bg-emerald-500/20 text-emerald-300"
                        : "border-white/20 bg-neutral-950 text-white hover:bg-white/10"
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                        Tersalin!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
                        Salin Rencana
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    disabled={plannedDestinations.length === 0}
                    onClick={handleShareWhatsApp}
                    className="bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs"
                  >
                    <Share2 className="w-3.5 h-3.5 mr-1.5" />
                    Kirim WhatsApp
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL PENCARIAN INTERAKTIF */}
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

              <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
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
                                {dest.location} • Suhu {dest.tempRange}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-amber-400 shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}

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

      {/* MODAL DETAIL DESTINASI, GALERI & TRAVEL CHECKLIST */}
      <AnimatePresence>
        {selectedDetail && activePhoto && (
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
              <div className="relative h-64 sm:h-72 w-full bg-black overflow-hidden group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.url + detailPhotoIndex}
                    src={activePhoto.url}
                    alt={activePhoto.caption}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-neutral-900 via-neutral-900/25 to-black/30" />

                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white/90">
                  <Camera className="w-3.5 h-3.5 text-amber-400" />
                  <span>
                    {detailPhotoIndex + 1} / {selectedDetail.gallery.length}
                  </span>
                </div>

                <button
                  onClick={() => setSelectedDetail(null)}
                  aria-label="Tutup Detail"
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                {selectedDetail.gallery.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setDetailPhotoIndex(
                          (prev) =>
                            (prev - 1 + selectedDetail.gallery.length) %
                            selectedDetail.gallery.length
                        )
                      }
                      aria-label="Foto Sebelumnya"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 border border-white/15 text-white hover:bg-amber-500 hover:text-neutral-950 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        setDetailPhotoIndex(
                          (prev) => (prev + 1) % selectedDetail.gallery.length
                        )
                      }
                      aria-label="Foto Berikutnya"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/55 border border-white/15 text-white hover:bg-amber-500 hover:text-neutral-950 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <div className="absolute bottom-3 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono tracking-widest text-amber-400 uppercase">
                      {selectedDetail.tag} • {selectedDetail.distanceFromCity}
                    </span>
                    <h2 className="text-2xl font-bold tracking-wider text-white mt-0.5">
                      {selectedDetail.title}
                    </h2>
                  </div>
                  <p className="text-[11px] text-neutral-300 bg-black/55 backdrop-blur-sm px-2.5 py-1 border border-white/10 max-w-xs">
                    {activePhoto.caption}
                  </p>
                </div>
              </div>

              <div className="px-6 pt-3 pb-1 bg-neutral-950/70 border-b border-white/10 flex items-center gap-2.5 overflow-x-auto">
                {selectedDetail.gallery.map((photo, idx) => {
                  const isSelected = idx === detailPhotoIndex;
                  return (
                    <button
                      key={photo.url + idx}
                      onClick={() => setDetailPhotoIndex(idx)}
                      className={`relative shrink-0 w-20 h-12 overflow-hidden border transition-all ${
                        isSelected
                          ? "border-amber-400 ring-1 ring-amber-400 opacity-100"
                          : "border-white/15 opacity-55 hover:opacity-90"
                      }`}
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
                <span className="text-[10px] font-mono text-neutral-500 ml-auto hidden sm:inline">
                  Gunakan panah ← → untuk geser foto
                </span>
              </div>

              <div className="p-6 space-y-5 max-h-[58vh] overflow-y-auto">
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
                      <Thermometer className="w-3.5 h-3.5 text-amber-500" />
                      Suhu Mikro
                    </span>
                    <p className="font-semibold text-white">
                      {selectedDetail.tempRange}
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

                {/* PANDUAN CUACA MIKRO & CHECKLIST PERLENGKAPAN */}
                <div className="p-4 bg-neutral-950/90 border border-amber-500/25 space-y-3 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold tracking-wider uppercase text-amber-400 flex items-center gap-1.5">
                      <Backpack className="w-4 h-4" />
                      Cuaca Mikro & Checklist Perlengkapan
                    </h3>
                    <span className="text-[10px] font-mono text-neutral-400">
                      {(checkedGearMap[selectedDetail.id] || []).length}/
                      {selectedDetail.gearChecklist.length} siap
                    </span>
                  </div>

                  <p className="text-neutral-300 leading-relaxed bg-neutral-900/90 p-2.5 border border-white/10">
                    <strong className="text-white">Kondisi Cuaca: </strong>
                    {selectedDetail.microWeather}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {selectedDetail.gearChecklist.map((gear) => {
                      const isChecked = (
                        checkedGearMap[selectedDetail.id] || []
                      ).includes(gear);
                      return (
                        <button
                          key={gear}
                          type="button"
                          onClick={() =>
                            toggleGearItem(selectedDetail.id, gear)
                          }
                          className={`text-left p-2.5 border flex items-start gap-2 transition-colors ${
                            isChecked
                              ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-200"
                              : "bg-neutral-900/70 border-white/10 text-neutral-300 hover:border-white/25"
                          }`}
                        >
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <Square className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                          )}
                          <span
                            className={`leading-snug ${
                              isChecked ? "line-through opacity-80" : ""
                            }`}
                          >
                            {gear}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Panduan Rute Perjalanan */}
                <div className="space-y-3 text-xs border-t border-white/10 pt-4">
                  <h3 className="font-bold tracking-wider uppercase text-amber-400">
                    Panduan Rute Perjalanan ({selectedDetail.travelTime})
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

                <div className="flex flex-wrap justify-between items-center gap-3 pt-2 border-t border-white/10">
                  <Button
                    variant="outline"
                    onClick={() => toggleDestinationInPlan(selectedDetail.id)}
                    className={`text-xs ${
                      plannedIds.includes(selectedDetail.id)
                        ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                        : "border-white/15 bg-transparent text-neutral-200 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {plannedIds.includes(selectedDetail.id) ? (
                      <>
                        <Check className="w-3.5 h-3.5 mr-1.5" />
                        Tersimpan di Rencana
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5 mr-1.5" />
                        Tambah ke Rencana
                      </>
                    )}
                  </Button>

                  <div className="flex items-center gap-2">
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
                      Buka Google Maps
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}