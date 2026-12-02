import type { Metadata } from 'next'
import { DsWorldExperience } from '@/components/game/DsWorldExperience'

export const metadata: Metadata = {
  title: 'Kabeer Thockchom — Interactive 3D World',
  description:
    'Explore Kabeer Thockchom’s Databricks architectures, multi-agent AI demos, open-source repositories, and background in an interactive 3D world.',
}

export default function WorldPage() {
  return <DsWorldExperience />
}
