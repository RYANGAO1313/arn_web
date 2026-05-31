import type { Metadata } from 'next'
import { Navbar } from '@/components/Navbar/Navbar'
import { Footer } from '@/components/Footer/Footer'
import '@/styles/globals.css'
import { Playfair_Display, Noto_Serif_SC } from 'next/font/google'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

const notoSerif = Noto_Serif_SC({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-serif-sc',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '安徽环新集团股份有限公司',
  description: '汽车关键零部件研发、制造、销售 — 60年品牌力量',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={`${playfair.variable} ${notoSerif.variable}`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}