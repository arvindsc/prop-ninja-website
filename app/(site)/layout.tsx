import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import '@/styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'PropNinja — Data-Driven Property Insights for Australia',
    template: '%s | PropNinja',
  },
  description:
    'Every suburb scored. Every decision backed by data. PropNinja gives Australian property investors the numbers they need to buy with confidence.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://propninja.com.au'),
  openGraph: {
    siteName: 'PropNinja',
    type: 'website',
    locale: 'en_AU',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={inter.className}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
