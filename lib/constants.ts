export const BRAND = {
  name: 'Urban Yogi',
  fullName: 'Urban Yogi',
  tagline: 'Yoga, mindfulness, recovery — for the city.',
  established: 2026,
} as const

// Collection heroes for the editorial homepage
export const COLLECTIONS = [
  {
    id: 'yoga',
    name: 'Yoga',
    description: 'The mat, the strap, the blocks. The foundations of the daily practice.',
    image: '/images/placeholders/collection-yoga.png',
    shopHref: '/shop?collection=yoga',
  },
  {
    id: 'recovery',
    name: 'Recovery',
    description: 'For the body that carried you through the week.',
    image: '/images/placeholders/collection-recovery.png',
    shopHref: '/shop?collection=recovery',
  },
  {
    id: 'mindfulness',
    name: 'Mindfulness',
    description: 'Cushions, malas, diffusers. The quiet edit.',
    image: '/images/placeholders/collection-mindfulness.png',
    shopHref: '/shop?collection=mindfulness',
  },
]

// Lookbook grids — shoppable lifestyle images
export type LookbookItem = {
  image: string
  name: string
  price: number
  href: string
}

// Placeholders — real product list comes from Shopify Storefront API at /shop
export const FEATURED_PRODUCTS: LookbookItem[] = [
  { image: '/images/placeholders/product-1.png', name: 'The Daily Mat', price: 98, href: '/shop' },
  { image: '/images/placeholders/product-2.png', name: 'The Recovery Roller', price: 54, href: '/shop' },
  { image: '/images/placeholders/product-3.png', name: 'The Sit', price: 72, href: '/shop' },
  { image: '/images/placeholders/product-4.png', name: 'The Eye Pillow', price: 28, href: '/shop' },
]

export const NAV_LINKS = [
  { label: 'Shop', href: '/shop' },
  { label: 'Journal', href: '/journal' },
  { label: 'About', href: '/about' },
] as const
