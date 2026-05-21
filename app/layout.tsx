import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: 'Parth Saxena | Full Stack Developer & Data Analytics',
  description: 'BCA student at Sanskriti University specializing in Full Stack Development, Data Analytics, and AI. Building interactive applications and analyzing data to uncover meaningful insights.',
  keywords: ['Parth Saxena', 'Full Stack Developer', 'Data Analytics', 'BCA', 'Sanskriti University', 'React', 'Python', 'JavaScript'],
  authors: [{ name: 'Parth Saxena' }],
  openGraph: {
    title: 'Parth Saxena | Full Stack Developer & Data Analytics',
    description: 'BCA student passionate about full-stack development, data analytics, and AI.',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  )
}
