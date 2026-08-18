import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sociofy — Strategy. Design. Technology.',
  description: 'Sociofy is a digital agency and technology studio. We build and market digital products, platform ecosystems, and ambitious brands.',
  keywords: 'digital agency, product studio, web application development, mobile app development, performance marketing, brand strategy',
  icons: {
    icon: '/sociofy-platform-icon.png',
    shortcut: '/sociofy-platform-icon.png',
    apple: '/sociofy-platform-icon.png',
  },
  openGraph: {
    title: 'Sociofy — Strategy. Design. Technology.',
    description: 'We build digital product ecosystems and grow ambitious brands.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/sociofy-platform-icon.png" sizes="any" />
      </head>
      <body>{children}</body>
    </html>
  )
}
