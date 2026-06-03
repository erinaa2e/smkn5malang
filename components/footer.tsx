import Link from "next/link"
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from "lucide-react"
import { schoolInfo, jurusanData } from "@/lib/data"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* School Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-xl">
                S5
              </div>
              <div>
                <p className="font-semibold text-lg">{schoolInfo.name}</p>
                <p className="text-sm text-primary-foreground/70">Kota Malang</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed mb-6">
              Mencetak generasi unggul, kreatif, dan berdaya saing global melalui pendidikan vokasi berkualitas.
            </p>
            <div className="flex gap-4">
              <a
                href={schoolInfo.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={schoolInfo.socialMedia.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={schoolInfo.socialMedia.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Tautan Cepat</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/profil" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Profil Sekolah
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Program Keahlian</h3>
            <ul className="space-y-3">
              {jurusanData.map((jurusan) => (
                <li key={jurusan.id}>
                  <Link
                    href={`/jurusan/${jurusan.id}`}
                    className="text-sm text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {jurusan.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Kontak</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 text-accent flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">
                  {schoolInfo.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">
                  {schoolInfo.phone}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-sm text-primary-foreground/80">
                  {schoolInfo.email}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60">
              © {new Date().getFullYear()} {schoolInfo.name}. Hak Cipta Dilindungi.
            </p>
            <p className="text-sm text-primary-foreground/60">
              Dibangun dengan ❤️ untuk pendidikan Indonesia
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
