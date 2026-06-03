"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Scissors, Palette, Network, TreePine, Coffee, Code, Shirt } from "lucide-react"
import { jurusanData, type Jurusan } from "@/lib/data"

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
        className="group block h-full p-6 bg-card rounded-2xl border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300"
      >
        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
          <Icon className="w-7 h-7 text-primary group-hover:text-accent transition-colors" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
          {jurusan.shortName}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {jurusan.description}
        </p>
        <div className="flex items-center gap-2 text-sm font-medium text-primary group-hover:text-accent transition-colors">
          Selengkapnya
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </Link>
    </motion.div>
  )
}

export function JurusanSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            Program Keahlian
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            7 Jurusan Unggulan
          </h2>
          <p className="text-muted-foreground text-pretty">
            Pilih program keahlian yang sesuai dengan minat dan bakatmu untuk mempersiapkan 
            karir yang cemerlang di masa depan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {jurusanData.map((jurusan, index) => (
            <JurusanCard key={jurusan.id} jurusan={jurusan} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/jurusan"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-colors"
          >
            Lihat Semua Jurusan
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
