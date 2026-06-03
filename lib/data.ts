export const schoolInfo = {
  name: "SMKN 5 Malang",
  fullName: "Sekolah Menengah Kejuruan Negeri 5 Malang",
  tagline: "Mencetak Generasi Unggul, Kreatif, dan Berdaya Saing Global",
  address: "Jl. Ikan Piranha Atas, Tunjungsekar, Kec. Lowokwaru, Kota Malang, Jawa Timur 65142",
  phone: "(0341) 478859",
  email: "smkn5malang@gmail.com",
  website: "https://smkn5malang.sch.id",
  stats: {
    jurusan: 7,
    guru: 50,
    siswa: 1200,
    prestasi: 25,
  },
  socialMedia: {
    instagram: "https://instagram.com/smkn5malang",
    facebook: "https://facebook.com/smkn5malang",
    youtube: "https://youtube.com/@smkn5malang",
  },
}

export interface Teacher {
  name: string
  role?: string
  subject?: string
}

export interface Achievement {
  title: string
  year: string
}

export interface Jurusan {
  id: string
  name: string
  shortName: string
  established?: string
  description: string
  kaprogli: string
  kepalaBengkel?: string
  teachers: Teacher[]
  rooms?: string[]
  skills: string[]
  careers: string[]
  achievements?: Achievement[]
  icon: string
}

export const jurusanData: Jurusan[] = [
  {
    id: "tata-busana",
    name: "Tata Busana",
    shortName: "Tata Busana",
    established: "2001/2002",
    description: "Program keahlian yang mempelajari seni dan teknik pembuatan busana, mulai dari desain, pola, hingga finishing. Siswa dilatih untuk menjadi desainer fashion dan ahli tata busana yang kompeten.",
    kaprogli: "Bu Herawati",
    kepalaBengkel: "Bu Nidya",
    teachers: [
      { name: "Bu Erni" },
      { name: "Bu Diyarti" },
      { name: "Sulistiarini" },
      { name: "Bu Herawati", role: "Kaprogli" },
      { name: "Bu Nidya", role: "Kepala Bengkel" },
      { name: "Bu Elisa" },
    ],
    skills: ["Fashion Design", "Pattern Making", "Sewing & Cutting", "Finishing & Pressing", "Fashion Illustration"],
    careers: ["Fashion Designer", "Tailor", "Fashion Stylist", "Costume Designer", "Boutique Owner"],
    achievements: [
      { title: "Juara 3 LKS Kota", year: "2022" },
      { title: "Juara 3 LKS Kota", year: "2025" },
      { title: "Partisipan Malang Fashion Week", year: "2024" },
      { title: "Kolaborasi dengan UM", year: "2024" },
    ],
    icon: "scissors",
  },
  {
    id: "dkv",
    name: "Desain Komunikasi Visual",
    shortName: "DKV",
    description: "Program keahlian yang fokus pada desain grafis, komunikasi visual, dan multimedia. Siswa belajar menciptakan karya visual yang komunikatif dan estetis untuk berbagai media.",
    kaprogli: "Pak Zaki",
    teachers: [
      { name: "Pak Tri" },
      { name: "Pak Okta" },
      { name: "Pak Denis" },
      { name: "Pak Agus", role: "Wali Kelas DKV 2" },
      { name: "Bu Rosa" },
    ],
    skills: ["Graphic Design", "Digital Illustration", "Typography", "Branding & Identity", "Motion Graphics"],
    careers: ["Graphic Designer", "UI/UX Designer", "Art Director", "Illustrator", "Brand Designer"],
    icon: "palette",
  },
  {
    id: "tkj",
    name: "Teknik Komputer dan Jaringan",
    shortName: "TKJ",
    description: "Program keahlian yang mempelajari instalasi, konfigurasi, dan troubleshooting jaringan komputer. Siswa dibekali kemampuan untuk menjadi teknisi jaringan profesional.",
    kaprogli: "Bu Ina",
    teachers: [
      { name: "Pak Pardi" },
      { name: "Pak Basith" },
      { name: "Pak Andi" },
      { name: "Bu Mifta", role: "Wali Kelas TKJ 1" },
      { name: "Bu Aisyah", role: "Wali Kelas TKJ 2" },
    ],
    skills: ["Network Installation", "Server Administration", "Troubleshooting", "Cyber Security Basics", "Hardware Maintenance"],
    careers: ["Network Administrator", "IT Support", "System Administrator", "Network Engineer", "IT Consultant"],
    icon: "network",
  },
  {
    id: "kriya-kayu",
    name: "Kriya Kayu",
    shortName: "Kriya Kayu",
    established: "1999",
    description: "Program keahlian yang mempelajari seni dan teknik pengolahan kayu, mulai dari furniture hingga ukiran. Siswa dilatih untuk menciptakan produk kayu berkualitas tinggi.",
    kaprogli: "Dwi Purnomo",
    kepalaBengkel: "Dwi Purnomo",
    teachers: [
      { name: "Pak Hariadi", subject: "Teknik Kerja Mesin & Kerja Bangku" },
      { name: "Dwi Purnomo", subject: "Teknik Dasar Kriya & Finishing" },
      { name: "Salahuddin Hassani", subject: "Teknik Kerja Ukir & Dasar" },
    ],
    skills: ["Wood Carving", "Furniture Making", "Finishing Techniques", "Machine Operation", "Product Design"],
    careers: ["Furniture Designer", "Wood Craftsman", "Interior Designer", "Product Developer", "Entrepreneur"],
    icon: "tree",
  },
  {
    id: "keramik",
    name: "Keramik",
    shortName: "Keramik",
    established: "1998",
    description: "Program keahlian yang mempelajari seni dan teknik pembuatan keramik, dari aksesoris hingga tableware. Siswa dilatih menguasai berbagai teknik keramik tradisional dan modern.",
    kaprogli: "Pak Icuk",
    rooms: ["M107", "M108"],
    teachers: [
      { name: "Pak Aryono", subject: "Teknik Pilin" },
      { name: "Pak Heri", subject: "Teknik Putar" },
      { name: "Pak Isnur", subject: "Teknik Putar & Pilin" },
      { name: "Pak Icuk", subject: "Teknik Jiger, Cetak, Cetak Tuang" },
    ],
    skills: ["Throwing Technique", "Hand Building", "Glazing", "Kiln Operation", "Product Design"],
    careers: ["Ceramic Artist", "Product Designer", "Artisan", "Studio Owner", "Art Teacher"],
    achievements: [
      { title: "LKS Juara Harapan 1 Nasional Jakarta", year: "2011" },
      { title: "LKS Juara 5 Nasional Jakarta", year: "2013" },
      { title: "LKS Harapan 2 Nasional Palembang", year: "2014" },
      { title: "LKS Harapan 2 Nasional Tangerang", year: "2015" },
    ],
    icon: "cup",
  },
  {
    id: "pplg",
    name: "Pengembangan Perangkat Lunak dan Gim",
    shortName: "PPLG",
    description: "Program keahlian yang mempelajari pengembangan software dan game. Siswa belajar pemrograman, basis data, web development, mobile development, dan IoT.",
    kaprogli: "Pak Alwan",
    kepalaBengkel: "Pak Mahali",
    rooms: ["D201", "D202", "D102"],
    teachers: [
      { name: "Pak Fandik" },
      { name: "Pak Mahali", role: "Kepala Bengkel" },
      { name: "Pak Dian" },
      { name: "Pak Hendra" },
      { name: "Bu Lastri" },
    ],
    skills: ["Web Development", "Mobile Development", "Game Development", "Database Management", "IoT Programming"],
    careers: ["Software Developer", "Game Developer", "Mobile Developer", "Full Stack Developer", "IT Entrepreneur"],
    icon: "code",
  },
  {
    id: "tekstil",
    name: "Tekstil",
    shortName: "Tekstil",
    established: "1998",
    description: "Program keahlian yang mempelajari seni dan teknik tekstil, termasuk batik tulis, sablon, dan desain tekstil. Siswa dilatih untuk melestarikan dan mengembangkan seni tekstil Indonesia.",
    kaprogli: "Bu Risdwi",
    rooms: ["Ruang Guru", "Ruang Alat & Bahan", "Ruang Sablon/Desain", "Ruang Praktek", "Area Ngeblat & Mencanting"],
    teachers: [
      { name: "Pak Nurkolis" },
      { name: "Pak Suroso" },
      { name: "Bu Risdwi", role: "Kaprogli" },
    ],
    skills: ["Batik Tulis", "Screen Printing", "Textile Design", "Pattern Design", "Color Theory"],
    careers: ["Textile Designer", "Batik Artist", "Fashion Designer", "Print Designer", "Art Entrepreneur"],
    achievements: [
      { title: "Juara 1 LKS", year: "2025" },
    ],
    icon: "fabric",
  },
]

export const visiMisi = {
  visi: "Menjadi lembaga pendidikan vokasi unggulan yang menghasilkan lulusan berkarakter, kompeten, dan berdaya saing global.",
  misi: [
    "Menyelenggarakan pendidikan vokasi yang bermutu dan relevan dengan kebutuhan dunia kerja",
    "Mengembangkan potensi peserta didik secara optimal melalui pembelajaran yang inovatif",
    "Membangun karakter peserta didik yang berakhlak mulia, mandiri, dan bertanggung jawab",
    "Menjalin kerjasama dengan industri dan institusi pendidikan tinggi",
    "Menciptakan lingkungan sekolah yang kondusif dan berbasis teknologi",
  ],
}

export const facilities = [
  { name: "Lab Komputer", description: "Dilengkapi komputer modern untuk praktik TKJ dan PPLG" },
  { name: "Studio Desain", description: "Ruang khusus untuk praktik DKV dengan peralatan lengkap" },
  { name: "Bengkel Kayu", description: "Workshop lengkap untuk praktik Kriya Kayu" },
  { name: "Lab Keramik", description: "Ruang khusus dengan tungku dan peralatan keramik profesional" },
  { name: "Lab Tata Busana", description: "Dilengkapi mesin jahit industri dan peralatan fashion" },
  { name: "Studio Tekstil", description: "Ruang praktik batik dan sablon dengan peralatan lengkap" },
  { name: "Perpustakaan", description: "Koleksi buku lengkap dan area baca yang nyaman" },
  { name: "Aula Serbaguna", description: "Ruang untuk kegiatan sekolah dan acara besar" },
]
