'use client'

import React from 'react'
import type { ProjectAccent } from '@/app/data'

/**
 * Renders lightweight markdown **bold** spans so quantified metrics and key outcomes
 * stand out cleanly without visual clutter.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong
              key={idx}
              className="font-semibold text-zinc-950 dark:text-white"
            >
              {part.slice(2, -2)}
            </strong>
          )
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>
      })}
    </>
  )
}

/** Tasteful semantic badge styles used specifically for Work Experience attainment pills. */
export const WORK_PILL_STYLES: Record<ProjectAccent, string> = {
  emerald:
    'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-800/60',
  red: 'bg-red-50 text-red-700 ring-1 ring-red-200/80 dark:bg-red-950/40 dark:text-red-300 dark:ring-red-800/60',
  blue: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200/80 dark:bg-blue-950/40 dark:text-blue-300 dark:ring-blue-800/60',
  amber:
    'bg-amber-50 text-amber-800 ring-1 ring-amber-200/80 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-800/60',
}
