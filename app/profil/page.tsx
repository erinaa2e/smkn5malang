"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { schoolInfo, visiMisi, facilities } from "@/lib/data"
import { Building2, Users, Award, Target, Eye, CheckCircle, MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ProfilPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium mb-6">
              Tentang Kami
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 text-balance">
              Profil {schoolInfo.name}
            </h1>
            <p className="text-lg text-primary-foreground/80 text-pretty">
              Mengenal lebih dekat sekolah kejuruan unggulan di Kota Malang yang telah 
              mencetak ribuan lulusan berkualitas sejak tahun 1998.
            </p>
          </motion.div>
        </div>
      </section>

      {/* School History */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                Sejarah
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Perjalanan {schoolInfo.name}
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  SMKN 5 Malang berdiri sejak tahun 1998, bermula dari kebutuhan akan tenaga 
                  terampil di bidang seni dan kerajinan. Sekolah ini awalnya fokus pada 
                  program keramik dan tekstil yang menjadi keunggulan daerah Malang.
                </p>
                <p>
                  Seiring perkembangan zaman, SMKN 5 Malang terus berkembang dengan menambah 
                  program keahlian baru. Tahun 1999 dibuka jurusan Kriya Kayu, diikuti Tata 
                  Busana pada tahun 2001/2002, hingga kini memiliki 7 program keahlian unggulan.
                </p>
                <p>
                  Dengan motto &quot;Mencetak Generasi Unggul, Kreatif, dan Berdaya Saing Global&quot;, 
                  SMKN 5 Malang berkomitmen menghasilkan lulusan yang tidak hanya terampil 
                  secara teknis, tetapi juga berkarakter dan siap menghadapi tantangan global.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: Building2, label: "Berdiri Sejak", value: "1998" },
                { icon: Users, label: "Total Siswa", value: `${schoolInfo.stats.siswa}+` },
                { icon: Award, label: "Prestasi", value: `${schoolInfo.stats.prestasi}+` },
                { icon: Target, label: "Program Keahlian", value: String(schoolInfo.stats.jurusan) },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="p-6 bg-card rounded-2xl border border-border text-center"
                >
                  <stat.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                  <p className="text-2xl font-bold text-foreground mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
              Visi & Misi
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Arah dan Tujuan Kami
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 border border-border shadow-sm"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Eye className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Visi</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {visiMisi.visi}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl p-8 border border-border shadow-sm"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Target className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Misi</h3>
              </div>
              <ul className="space-y-4">
                {visiMisi.misi.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              Fasilitas
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Fasilitas Lengkap & Modern
            </h2>
            <p className="text-muted-foreground">
              Mendukung pembelajaran dengan fasilitas terbaik untuk mengembangkan 
              keterampilan siswa.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-card rounded-2xl border border-border hover:border-accent/50 hover:shadow-lg transition-all"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {facility.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {facility.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Informasi Kontak
            </h2>
            <p className="text-primary-foreground/80">
              Hubungi kami untuk informasi lebih lanjut
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MapPin, label: "Alamat", value: schoolInfo.address },
              { icon: Phone, label: "Telepon", value: schoolInfo.phone },
              { icon: Mail, label: "Email", value: schoolInfo.email },
              { icon: Clock, label: "Jam Operasional", value: "Senin - Sabtu: 07.00 - 15.00 WIB" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-primary-foreground/5 rounded-2xl border border-primary-foreground/10 text-center"
              >
                <item.icon className="w-8 h-8 text-accent mx-auto mb-4" />
                <p className="text-sm text-primary-foreground/70 mb-2">{item.label}</p>
                <p className="text-primary-foreground text-sm">{item.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
