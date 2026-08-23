import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ronald Kimutai | Junior Software Engineer',
  description: 'Portfolio of Ronald Kiptulwo Kimutai, a Junior Software Engineer and Security Researcher based in Nairobi, Kenya.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        {children}
      </body>
    </html>
  )
}
