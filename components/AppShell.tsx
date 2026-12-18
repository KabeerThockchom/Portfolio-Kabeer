'use client'

import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { Header } from '@/app/header'
import { Footer } from '@/app/footer'

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const standalone = pathname === '/world' || pathname === '/revamp'

  if (standalone) {
    return <>{children}</>
  }

  return (
    <>
      <div className="fixed inset-0 z-0 h-full w-full overflow-hidden">
        <Image
          src="/ocean-background.png"
          alt="Ocean Background"
          fill
          className="object-cover opacity-60"
          priority
          quality={100}
        />
      </div>

      <div className="relative z-10 flex min-h-screen w-full flex-col font-[family-name:var(--font-inter-tight)]">
        <div className="relative mx-auto w-full max-w-7xl flex-1 px-4 pt-10 sm:px-6 lg:px-8">
          <Header />
          {children}
          <Footer />
        </div>
      </div>
    </>
  )
}
