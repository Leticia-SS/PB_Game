import type { Metadata, Viewport } from 'next'
import { OfflineSupport } from '@/components/offline-support'
import './globals.css'

export const metadata: Metadata = {
  title: '12A All-Stars — Arena',
  description: 'Luta tática por turnos para dois jogadores no mesmo computador.',
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = { themeColor: '#1b1c20' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <OfflineSupport />
      </body>
    </html>
  )
}
