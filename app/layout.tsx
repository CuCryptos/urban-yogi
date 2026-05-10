import type { Metadata } from 'next'
import { dmSans, lora } from './fonts'
import './globals.css'
import { CartProvider } from '@/components/cart/CartProvider'

export const metadata: Metadata = {
  title: 'Urban Yogi \u2014 Yoga, mindfulness, recovery for the city.',
  description: 'Wellness gear for the urban practice \u2014 yoga mats, recovery tools, mindfulness essentials, and athleisure made for the city.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://urbanyogi.co'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${lora.variable}`}>
      <body className="font-body antialiased">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  )
}
