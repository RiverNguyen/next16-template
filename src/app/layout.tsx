import type { Metadata } from 'next'
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import type { ReactNode } from 'react'

import { LenisProvider } from '@/components/providers/lenis-provider'
import { env } from '@/configs/env'
import '@/styles/globals.css'

const ibmPlexSans = IBM_Plex_Sans({
  variable: '--font-ibm-plex-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-ibm-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_DOMAIN),
  title: {
    default: 'Next.js 16 Template Docs',
    template: '%s · Next.js 16 Template',
  },
  description: 'Source overview and how this Next.js 16 template works.',
  openGraph: {
    type: 'website',
    siteName: 'Next.js 16 Template',
    title: 'Next.js 16 Template Docs',
    description: 'Source overview and how this Next.js 16 template works.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Next.js 16 Template Docs',
    description: 'Source overview and how this Next.js 16 template works.',
  },
}

type Props = {
  children: ReactNode
}

export default function RootLayout({ children }: Props) {
  return (
    <html lang='en'>
      <body className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} font-sans antialiased`}>
        <NuqsAdapter>
          <LenisProvider>{children}</LenisProvider>
        </NuqsAdapter>
      </body>
    </html>
  )
}
