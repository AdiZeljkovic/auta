import { notFound } from 'next/navigation'

// Sve nepostojeće adrese (npr. /bs/nesto/drugo) završavaju na [lang]/not-found.tsx,
// unutar layouta s headerom i footerom u pravom jeziku.
export default function CatchAll() {
  notFound()
}
