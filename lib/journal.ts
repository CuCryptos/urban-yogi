export type JournalEntry = {
  slug: string
  title: string
  category: string
  date: string
  excerpt: string
  image: string
  content: string
}

// Placeholder journal — first real entries land when the brand is ready
export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    slug: 'a-note-on-practice',
    title: 'A note on practice',
    category: 'Reflections',
    date: '2026-05-09',
    image: '/images/hero/homepage-hero.png',
    excerpt:
      "Why practice matters more than performance — and why we built Urban Yogi for people who do the work, not the show.",
    content: `<p>Welcome to the Urban Yogi journal.</p>
<p>This is the place we'll share what we're thinking about — practice, the city, materials, the people behind the work, the rituals that make a day feel intentional.</p>
<p>The first real entry lands soon. Until then: take a breath. The mat will be ready when you are.</p>`,
  },
]

export function getJournalEntry(slug: string): JournalEntry | undefined {
  return JOURNAL_ENTRIES.find((e) => e.slug === slug)
}

export function getAllEntries(): JournalEntry[] {
  return JOURNAL_ENTRIES
}

export function getAdjacentEntries(slug: string): {
  prev?: JournalEntry
  next?: JournalEntry
} {
  const idx = JOURNAL_ENTRIES.findIndex((e) => e.slug === slug)
  if (idx < 0) return {}
  return {
    prev: idx > 0 ? JOURNAL_ENTRIES[idx - 1] : undefined,
    next: idx < JOURNAL_ENTRIES.length - 1 ? JOURNAL_ENTRIES[idx + 1] : undefined,
  }
}
