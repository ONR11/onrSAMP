import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ONR Developer - SAMP/OpenMP',
  description: 'فريق متخصص في تطوير سيرفرات SA-MP والـ OpenMP العراقية',
  keywords: ['SAMP', 'OpenMP', 'سيرفر', 'تطوير', 'عراقي'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta name="theme-color" content="#8B5CF6" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
