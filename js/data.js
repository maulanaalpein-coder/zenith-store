// Konfigurasi resmi ZENITH STORE / Zenit Star Outdoor
// Ganti placeholder berikut dengan nomor WhatsApp admin aktif (format 628...) sebelum deploy.
window.ZENITH_CONFIG = {
  storeName: "ZENITH STORE (Zenit Star Outdoor)",
  whatsappNumber: "NOMOR_WA_TOKO",
  location: "Area Kampus UIN Raden Mas Said Surakarta"
};

// Seluruh 28 item dan tarif sesuai katalog resmi Zenit Star Outdoor
window.ZENITH_GEAR = [
  {
    id: "carrier-60l",
    name: "Carrier 60 L",
    category: "carrier",
    categoryLabel: "Carrier & Tas",
    price: 25000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-carrier.jpg",
    summary: "Tas gunung kapasitas besar 60 liter untuk pendakian multi-hari dan ekspedisi menginap.",
    specs: {
      "Kapasitas": "60 Liter",
      "Rekomendasi": "Pendakian 2 hingga 4 hari",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "carrier-45l",
    name: "Carrier 45 L",
    category: "carrier",
    categoryLabel: "Carrier & Tas",
    price: 18000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-carrier.jpg",
    summary: "Carrier ringkas 45 liter yang seimbang untuk pendakian 1 hingga 2 malam.",
    specs: {
      "Kapasitas": "45 Liter",
      "Rekomendasi": "Pendakian 1 hingga 2 hari",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "backpack-35l",
    name: "Backpack 35 L",
    category: "carrier",
    categoryLabel: "Carrier & Tas",
    price: 12000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-carrier.jpg",
    summary: "Daypack 35 liter ringan untuk perjalanan tektok, summit attack, atau camp santai.",
    specs: {
      "Kapasitas": "35 Liter",
      "Rekomendasi": "Day hike / camp ringan",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "hydropack",
    name: "Hydropack",
    category: "carrier",
    categoryLabel: "Carrier & Tas",
    price: 10000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-trekking.jpg",
    summary: "Tas punggung ringkas menempel di tubuh untuk aktivitas trail run maupun pendakian tektok.",
    specs: {
      "Tipe": "Hydration pack ringan",
      "Rekomendasi": "Tektok & trail",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "tenda-2p",
    name: "Tenda Kap 2 Orang",
    category: "tenda",
    categoryLabel: "Tenda & Shelter",
    price: 25000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-tent.jpg",
    summary: "Tenda dome double-layer untuk 2 pendaki, praktis dibawa dan kokoh menahan angin gunung.",
    specs: {
      "Kapasitas": "2 Orang",
      "Kelengkapan": "Frame, pasak, dan tali pengikat",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "tenda-4p",
    name: "Tenda Kap 4 Orang",
    category: "tenda",
    categoryLabel: "Tenda & Shelter",
    price: 35000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-tent.jpg",
    summary: "Tenda kapasitas 4 orang dengan ruang tidur lega untuk tim kecil atau camping keluarga.",
    specs: {
      "Kapasitas": "4 Orang",
      "Kelengkapan": "Frame, pasak, dan cover pelindung",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "tenda-6p",
    name: "Tenda Kap 6 Orang",
    category: "tenda",
    categoryLabel: "Tenda & Shelter",
    price: 55000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-tent.jpg",
    summary: "Tenda besar berkapasitas 6 orang untuk rombongan kampus, komunitas, maupun basecamp grup.",
    specs: {
      "Kapasitas": "6 Orang",
      "Rekomendasi": "Rombongan & camping grup",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "flysheet",
    name: "Flysheet",
    category: "tenda",
    categoryLabel: "Tenda & Shelter",
    price: 5000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-tent.jpg",
    summary: "Atap pelindung tambahan untuk area masak, teras tenda, atau perlindungan ekstra dari hujan.",
    specs: {
      "Fungsi": "Kanopi hujan & area camp",
      "Tarif": "Rp5.000",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "sleeping-bag",
    name: "Sleeping Bag",
    category: "tidur",
    categoryLabel: "Tidur & Matras",
    price: 10000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-sleeping.jpg",
    summary: "Kantung tidur hangat dan bersih untuk menjaga suhu tubuh tetap nyaman di suhu malam puncak.",
    specs: {
      "Fungsi": "Insulasi tidur outdoor",
      "Kebersihan": "Dibersihkan sebelum disewakan",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "matras",
    name: "Matras",
    category: "tidur",
    categoryLabel: "Tidur & Matras",
    price: 5000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-sleeping.jpg",
    summary: "Matras gulung standar untuk alas tenda maupun penahan dingin langsung dari permukaan tanah.",
    specs: {
      "Tipe": "Matras gulung outdoor",
      "Tarif": "Rp5.000",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "matras-foil-200x200",
    name: "Matras Foil 200 x 200 cm",
    category: "tidur",
    categoryLabel: "Tidur & Matras",
    price: 15000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-sleeping.jpg",
    summary: "Alas tenda berlapis aluminium foil ukuran lebar 200 x 200 cm untuk menahan lembap dan hawa dingin.",
    specs: {
      "Dimensi": "200 x 200 cm",
      "Material": "Lapisan thermal foil",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "matras-foil-200x120",
    name: "Matras Foil 200 x 120 cm",
    category: "tidur",
    categoryLabel: "Tidur & Matras",
    price: 10000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-sleeping.jpg",
    summary: "Matras foil ukuran 200 x 120 cm yang pas untuk tenda kapasitas 2 orang.",
    specs: {
      "Dimensi": "200 x 120 cm",
      "Rekomendasi": "Tenda kapasitas 2 orang",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "nesting-pack",
    name: "Nesting Pack",
    category: "masak",
    categoryLabel: "Alat Masak & Camp",
    price: 10000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-cooking.jpg",
    summary: "Set peralatan masak bertumpuk ringkas berisi panci, penggorengan, dan perlengkapan saji camp.",
    specs: {
      "Fungsi": "Set alat masak pendakian",
      "Penyimpanan": "Tersusun ringkas dalam pouch",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "kompor-bunga",
    name: "Kompor Bunga",
    category: "masak",
    categoryLabel: "Alat Masak & Camp",
    price: 12000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-cooking.jpg",
    summary: "Kompor portabel berpelindung angin kelopak bunga agar api tetap stabil di area terbuka.",
    specs: {
      "Fitur": "Pelindung angin model kelopak",
      "Rekomendasi": "Memasak di puncak & camp ground",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "paket-grill",
    name: "Paket Grill",
    category: "masak",
    categoryLabel: "Alat Masak & Camp",
    price: 35000,
    status: "package",
    statusLabel: "Paket Hemat",
    image: "assets/gear-cooking.jpg",
    summary: "Paket perlengkapan panggangan lengkap untuk acara camping santai bersama teman atau keluarga.",
    specs: {
      "Kategori": "Paket Masak & Grill",
      "Rekomendasi": "Camp ground & malam kebersamaan",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "meja-lipat",
    name: "Meja Lipat",
    category: "masak",
    categoryLabel: "Alat Masak & Camp",
    price: 15000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-cooking.jpg",
    summary: "Meja camp lipat yang kokoh dan ringkas untuk menata peralatan masak maupun hidangan.",
    specs: {
      "Tipe": "Meja portabel lipat",
      "Rekomendasi": "Camping ceria & paket grill",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "kursi-lipat",
    name: "Kursi Lipat",
    category: "masak",
    categoryLabel: "Alat Masak & Camp",
    price: 10000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-cooking.jpg",
    summary: "Kursi lipat ringan dengan tas jinjing untuk bersantai di depan tenda.",
    specs: {
      "Tipe": "Kursi camping lipat",
      "Tarif": "Rp10.000",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "trekking-pole",
    name: "Trekking Pole",
    category: "trekking",
    categoryLabel: "Trekking & Penerangan",
    price: 10000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-trekking.jpg",
    summary: "Tongkat bantu pendakian untuk menjaga keseimbangan dan mengurangi beban lutut di turunan.",
    specs: {
      "Fungsi": "Penopang tanjakan & turunan",
      "Tarif": "Rp10.000",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "sepatu",
    name: "Sepatu",
    category: "trekking",
    categoryLabel: "Trekking & Penerangan",
    price: 25000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-trekking.jpg",
    summary: "Sepatu hiking dengan sol bergerigi kuat untuk medan tanah, bebatuan, dan jalur licin.",
    specs: {
      "Tipe": "Sepatu gunung outdoor",
      "Catatan": "Konfirmasi ukuran saat booking WhatsApp",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "head-lamp",
    name: "Head Lamp",
    category: "trekking",
    categoryLabel: "Trekking & Penerangan",
    price: 5000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-sleeping.jpg",
    summary: "Lampu kepala bebas genggam untuk perjalanan malam, summit attack, dan aktivitas camp.",
    specs: {
      "Tipe": "Headlamp strap elastis",
      "Tarif": "Rp5.000",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "senter",
    name: "Senter",
    category: "trekking",
    categoryLabel: "Trekking & Penerangan",
    price: 5000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-sleeping.jpg",
    summary: "Senter genggam terang dan ringkas untuk penerangan darurat atau menyusuri area sekitar tenda.",
    specs: {
      "Tipe": "Senter LED genggam",
      "Tarif": "Rp5.000",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "lampu-tenda",
    name: "Lampu Tenda",
    category: "trekking",
    categoryLabel: "Trekking & Penerangan",
    price: 5000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-tent.jpg",
    summary: "Lampu gantung tenda dengan cahaya merata untuk penerangan di dalam tenda saat malam hari.",
    specs: {
      "Tipe": "Lampu gantung area tenda",
      "Tarif": "Rp5.000",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "jas-hujan-plastik",
    name: "Jas Hujan Plastik",
    category: "trekking",
    categoryLabel: "Trekking & Penerangan",
    price: 5000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-trekking.jpg",
    summary: "Perlindungan hujan darurat yang ringan dilipat di dalam saku carrier atau hydropack.",
    specs: {
      "Tipe": "Jas hujan ringan",
      "Tarif": "Rp5.000",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "power-bank",
    name: "Power Bank",
    category: "trekking",
    categoryLabel: "Trekking & Penerangan",
    price: 10000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-trekking.jpg",
    summary: "Cadangan daya portabel untuk menjaga baterai ponsel dan alat navigasi tetap aktif di gunung.",
    specs: {
      "Fungsi": "Cadangan daya perangkat",
      "Tarif": "Rp10.000",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "tripod-mini-bluetooth",
    name: "Tripod Mini Bluetooth",
    category: "trekking",
    categoryLabel: "Trekking & Penerangan",
    price: 10000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-trekking.jpg",
    summary: "Tripod ringkas lengkap dengan remote bluetooth untuk foto puncak maupun vlog pendakian.",
    specs: {
      "Fitur": "Remote shutter bluetooth",
      "Ukuran": "Ringkas masuk tas harian",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "tripod-bluetooth",
    name: "Tripod Bluetooth",
    category: "trekking",
    categoryLabel: "Trekking & Penerangan",
    price: 15000,
    status: "available",
    statusLabel: "Siap Dibooking",
    image: "assets/gear-trekking.jpg",
    summary: "Tripod berdiri lebih tinggi dengan remote bluetooth untuk dokumentasi rombongan di camp.",
    specs: {
      "Fitur": "Kaki tinggi + remote bluetooth",
      "Tarif": "Rp15.000",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "paket-tektok-solo",
    name: "Paket Tektok Solo",
    category: "paket",
    categoryLabel: "Paket Hemat",
    price: 55000,
    status: "package",
    statusLabel: "Paket Hemat",
    image: "assets/gear-trekking.jpg",
    summary: "Paket lengkap pendakian satu hari untuk 1 orang: Sepatu Hiking 1, Jaket 1, Hydropack, Head Lamp, dan Trekking Pole.",
    specs: {
      "Isi Paket": "Sepatu Hiking (1), Jaket (1), Hydropack, Head Lamp, Trekking Pole",
      "Rekomendasi": "Pendakian tektok 1 orang",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  },
  {
    id: "paket-tektok-duo",
    name: "Paket Tektok Duo",
    category: "paket",
    categoryLabel: "Paket Hemat",
    price: 100000,
    status: "package",
    statusLabel: "Paket Hemat",
    image: "assets/gear-carrier.jpg",
    summary: "Paket hemat pendakian satu hari untuk 2 orang: Sepatu Hiking 2, Jaket 2, Hydropack, Head Lamp, dan Trekking Pole.",
    specs: {
      "Isi Paket": "Sepatu Hiking (2), Jaket (2), Hydropack, Head Lamp, Trekking Pole",
      "Rekomendasi": "Pendakian tektok berdua",
      "Status Unit": "Siap dibooking (konfirmasi jadwal)"
    }
  }
];
