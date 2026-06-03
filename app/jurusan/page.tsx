"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { jurusanData, type Jurusan } from "@/lib/data"
import { ArrowRight, Scissors, Palette, Network, TreePine, Coffee, Code, Shirt, Users, Award } from "lucide-react"

const iconMap: Record<string, React.ElementType> = {
  scissors: Scissors,
  palette: Palette,
  network: Network,
  tree: TreePine,
  cup: Coffee,
  code: Code,
  fabric: Shirt,
}

function JurusanCard({ jurusan, index }: { jurusan: Jurusan; index: number }) {
  const Icon = iconMap[jurusan.icon] || Palette

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={`/jurusan/${jurusan.id}`}
        className="group block h-full bg-card rounded-2xl border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300 overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 bg-primary/5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
              <Icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                {jurusan.shortName}
              </h3>
              {jurusan.established && (
                <p className="text-sm text-muted-foreground">Berdiri sejak {jurusan.established}</p>
              )}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-muted-foreground mb-4 line-clamp-3">
            {jurusan.description}
          </p>

          <div className="flex items-center gap-6 mb-4 text-sm">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-accent" />
              <span className="text-muted-foreground">{jurusan.teachers.length} Pengajar</span>
            </div>
            {jurusan.achievements && jurusan.achievements.length > 0 && (
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-accent" />
                <span className="text-muted-foreground">{jurusan.achievements.length} Prestasi</span>
              </div>
            )}
          </div>

          {/* Skills Preview */}
          <div className="flex flex-wrap gap-2 mb-4">
            {jurusan.skills.slice(0, 3).map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full"
              >
                {skill}
              </span>
            ))}
            {jurusan.skills.length > 3 && (
              <span className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full">
                +{jurusan.skills.length - 3} lainnya
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-primary group-hover:text-accent transition-colors">
            Lihat Detail
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function JurusanPage() {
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
              Program Keahlian
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6 text-balance">
              7 Jurusan Unggulan
            </h1>
            <p className="text-lg text-primary-foreground/80 text-pretty">
              Pilih program keahlian yang sesuai dengan minat dan bakatmu. 
              Setiap jurusan dilengkapi dengan fasilitas modern dan tenaga pengajar berpengalaman.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Jurusan Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jurusanData.map((jurusan, index) => (
              <JurusanCard key={jurusan.id} jurusan={jurusan} index={index} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
