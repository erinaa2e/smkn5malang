import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'SMKN 5 Malang | Sekolah Menengah Kejuruan Negeri 5 Malang',
  description: 'SMKN 5 Malang - Sekolah Menengah Kejuruan Negeri 5 Malang. Mencetak generasi unggul, kreatif, dan berdaya saing global melalui pendidikan vokasi berkualitas.',
  keywords: ['SMKN 5 Malang', 'SMK Negeri 5 Malang', 'Sekolah Kejuruan Malang', 'Pendidikan Vokasi', 'DKV', 'TKJ', 'PPLG', 'Tata Busana', 'Kriya Kayu', 'Keramik', 'Tekstil'],
  authors: [{ name: 'SMKN 5 Malang' }],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://smkn5malang.sch.id',
    siteName: 'SMKN 5 Malang',
    title: 'SMKN 5 Malang | Sekolah Menengah Kejuruan Negeri 5 Malang',
    description: 'Mencetak generasi unggul, kreatif, dan berdaya saing global melalui pendidikan vokasi berkualitas.',
  },
}

export const viewport: Viewport = {
  themeColor: '#1E3A5F',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
