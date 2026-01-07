import type { Metadata } from 'next'
import './globals.css'
import { MobileContainer } from '@/components/mobile-container'

export const metadata: Metadata = {
  title: 'LLONAA',
  description: 'Manage and reduce social anxiety through structured self-regulation and exposure',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <MobileContainer>
          {children}
        </MobileContainer>
      </body>
    </html>
  )
}

