"use client"

import { use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { motion } from "framer-motion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { jurusanData } from "@/lib/data"
import { 
  ArrowLeft, 
  Users, 
  Award, 
  Briefcase, 
  BookOpen, 
  MapPin, 
  Scissors, 
  Palette, 
  Network, 
  TreePine, 
  Coffee, 
  Code, 
  Shirt,
  CheckCircle,
  GraduationCap
} from "lucide-react"

const iconMap: Record<string, React.ElementType> = {
  scissors: Scissors,
  palette: Palette,
  network: Network,
  tree: TreePine,
  cup: Coffee,
  code: Code,
  fabric: Shirt,
}

export default function JurusanDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = use(params)
  const jurusan = jurusanData.find((j) => j.id === id)

  if (!jurusan) {
    notFound()
  }

  const Icon = iconMap[jurusan.icon] || Palette

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link
              href="/jurusan"
              className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Daftar Jurusan
            </Link>

            <div className="flex flex-col lg:flex-row gap-8 items-start">
              <div className="w-20 h-20 rounded-2xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                <Icon className="w-10 h-10 text-accent" />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
                  {jurusan.name}
                </h1>
                {jurusan.established && (
                  <p className="text-lg text-primary-foreground/70 mb-4">
                    Berdiri sejak tahun {jurusan.established}
                  </p>
                )}
                <p className="text-lg text-primary-foreground/80 max-w-3xl text-pretty">
                  {jurusan.description}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Users className="w-8 h-8 text-accent mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">{jurusan.teachers.length}</p>
              <p className="text-sm text-muted-foreground">Tenaga Pengajar</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <BookOpen className="w-8 h-8 text-accent mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">{jurusan.skills.length}</p>
              <p className="text-sm text-muted-foreground">Kompetensi</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <Briefcase className="w-8 h-8 text-accent mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">{jurusan.careers.length}</p>
              <p className="text-sm text-muted-foreground">Prospek Karir</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <Award className="w-8 h-8 text-accent mx-auto mb-2" />
              <p className="text-2xl font-bold text-foreground">{jurusan.achievements?.length || 0}</p>
              <p className="text-sm text-muted-foreground">Prestasi</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Teachers */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl border border-border p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">Tenaga Pengajar</h2>
                    <p className="text-sm text-muted-foreground">Tim pengajar berpengalaman</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {/* Kaprogli */}
                  <div className="p-4 bg-accent/10 rounded-xl border border-accent/20">
                    <p className="text-sm text-accent font-medium mb-1">Kepala Program Keahlian</p>
                    <p className="text-foreground font-semibold">{jurusan.kaprogli}</p>
                  </div>

                  {/* Kepala Bengkel */}
                  {jurusan.kepalaBengkel && (
                    <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                      <p className="text-sm text-primary font-medium mb-1">Kepala Bengkel</p>
                      <p className="text-foreground font-semibold">{jurusan.kepalaBengkel}</p>
                    </div>
                  )}

                  {/* Teachers List */}
                  <div className="pt-4">
                    <p className="text-sm text-muted-foreground mb-3">Daftar Guru:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {jurusan.teachers.map((teacher, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg"
                        >
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                            {teacher.name.split(" ").slice(-1)[0].charAt(0)}
                          </div>
                          <div>
                            <p className="text-foreground font-medium text-sm">{teacher.name}</p>
                            {teacher.subject && (
                              <p className="text-xs text-muted-foreground">{teacher.subject}</p>
                            )}
                            {teacher.role && (
                              <p className="text-xs text-accent">{teacher.role}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Skills */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl border border-border p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">Kompetensi yang Dipelajari</h2>
                    <p className="text-sm text-muted-foreground">Keterampilan utama yang diajarkan</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {jurusan.skills.map((skill, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-4 bg-secondary/50 rounded-xl"
                    >
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-foreground">{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Achievements */}
              {jurusan.achievements && jurusan.achievements.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-card rounded-2xl border border-border p-8"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Award className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">Prestasi</h2>
                      <p className="text-sm text-muted-foreground">Pencapaian yang membanggakan</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {jurusan.achievements.map((achievement, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-4 p-4 bg-gradient-to-r from-accent/10 to-transparent rounded-xl border-l-4 border-accent"
                      >
                        <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold">
                          {achievement.year.slice(-2)}
                        </div>
                        <div>
                          <p className="text-foreground font-semibold">{achievement.title}</p>
                          <p className="text-sm text-muted-foreground">Tahun {achievement.year}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Careers */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl border border-border p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">Prospek Karir</h2>
                  </div>
                </div>

                <div className="space-y-3">
                  {jurusan.careers.map((career, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg"
                    >
                      <GraduationCap className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-foreground text-sm">{career}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Rooms */}
              {jurusan.rooms && jurusan.rooms.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-card rounded-2xl border border-border p-8"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-foreground">Ruangan</h2>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {jurusan.rooms.map((room, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm"
                      >
                        {room}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-primary rounded-2xl p-8 text-center"
              >
                <h3 className="text-xl font-bold text-primary-foreground mb-4">
                  Tertarik dengan jurusan ini?
                </h3>
                <p className="text-primary-foreground/80 text-sm mb-6">
                  Hubungi kami untuk informasi lebih lanjut tentang pendaftaran dan persyaratan.
                </p>
                <Link
                  href="/kontak"
                  className="inline-flex items-center justify-center px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-colors"
                >
                  Hubungi Kami
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
