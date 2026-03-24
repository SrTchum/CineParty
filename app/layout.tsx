import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import type { Metadata } from 'next'

export const dynamic = "force-dynamic"

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  title: 'Aniversário do Andrey Felipe 🎬🎉',
  description: 'Party Open Bar no Cinema - 9 de Maio de 2026 - Estação NET Rio, Botafogo',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    title: 'Aniversário do Andrey Felipe 🎬🎉',
    description: 'Party Open Bar no Cinema - 9 de Maio de 2026 - Estação NET Rio, Botafogo',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${inter.variable}`}>
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js"></script>
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
