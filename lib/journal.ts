export type JournalEntry = {
  slug: string
  title: string
  category: string
  date: string
  excerpt: string
  image: string
  content: string
}

// Placeholder journal — first entries land when the brand is ready
export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    slug: 'a-note-on-practice',
    title: 'A note on practice',
    category: 'Reflections',
    date: '2026-05-09',
    image: '/images/placeholders/journal-1.png',
    excerpt:
      'Why practice matters more than performance — and why we built Urban Yogi for people who do the work, not the show.',
    content: `<p>Welcome to the Urban Yogi journal.</p>
<p>This is the place we'll share what we're thinking about — practice, the city, materials, the people behind the work, the rituals that make a day feel intentional.</p>
<p>The first real entry lands soon. Until then: take a breath. The mat will be ready when you are.</p>`,
  },
]

export function getEntry(slug: string): JournalEntry | undefined {
  return JOURNAL_ENTRIES.find((e) => e.slug === slug)
}

export function getAllEntries(): JournalEntry[] {
  return JOURNAL_ENTRIES
}
