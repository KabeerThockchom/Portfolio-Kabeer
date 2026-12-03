import Link from 'next/link'
import { ArrowLeftIcon, Gamepad2Icon } from 'lucide-react'
import { EverydayImpeccableLab } from '@/components/everyday-impeccable/EverydayImpeccableLab'

export const metadata = {
  title: 'everyday-impeccable · Interactive Showcase | Kabeer Thockchom',
  description:
    'Interactive Before/After UI demos and live 16-rule Norman-Door + AI-Slop detector for everyday-impeccable.',
}

export default function EverydayImpeccablePage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 pb-12">
      <nav
        aria-label="Showcase navigation"
        className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 pb-3 dark:border-zinc-800"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white/90 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        <Link
          href="/world"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white/90 px-3 py-1.5 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-blue-400 dark:hover:bg-zinc-800"
        >
          <Gamepad2Icon className="h-3.5 w-3.5" />
          Explore in 3D World
        </Link>
      </nav>

      <div className="rounded-2xl border border-zinc-200/90 bg-white/92 p-4 shadow-sm backdrop-blur-md sm:p-6 dark:border-zinc-800 dark:bg-zinc-950/92">
        <EverydayImpeccableLab />
      </div>
    </div>
  )
}
