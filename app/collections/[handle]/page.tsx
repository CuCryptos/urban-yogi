import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { Reveal } from '@/components/ui/Reveal'
import { getCollectionByHandle } from '@/lib/shopify'

export const revalidate = 60

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  const collection = await getCollectionByHandle(handle)
  if (!collection) notFound()

  const products = collection.products.edges.map((e) => e.node)

  return (
    <>
      <Navbar />
      <main className="bg-cream text-ink">
        {/* Collection masthead — quiet, no hero image */}
        <section className="px-6 pt-40 pb-20 lg:px-12 lg:pt-48 lg:pb-28">
          <div className="mx-auto max-w-[1100px]">
            <p className="text-[11px] uppercase tracking-wide text-mist">
              Collection · {products.length} {products.length === 1 ? 'object' : 'objects'}
            </p>
            <h1 className="mt-4 max-w-[18ch] font-display text-5xl font-normal leading-[1.02] tracking-editorial lg:text-7xl">
              {collection.title}
            </h1>
            {collection.description ? (
              <p className="mt-10 max-w-[58ch] text-base leading-relaxed text-smoke lg:text-lg">
                {collection.description}
              </p>
            ) : null}
          </div>
        </section>

        {/* Filter row — single line, hairline */}
        <div className="border-y border-ink/10 px-6 py-4 lg:px-12">
          <div className="mx-auto flex max-w-[1100px] items-center justify-between text-[11px] uppercase tracking-wide text-mist">
            <span>All</span>
            <div className="hidden gap-8 lg:flex">
              <button className="hover:text-ink">Sleep</button>
              <button className="hover:text-ink">Recovery</button>
              <button className="hover:text-ink">Movement</button>
              <button className="hover:text-ink">Aroma</button>
            </div>
            <span>Sort · Newest</span>
          </div>
        </div>

        {/* Product grid — wider gutters, alternating offset */}
        <Reveal as="section" className="px-6 py-24 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-[1100px]">
            {products.length === 0 ? (
              <div className="py-24 text-center">
                <p className="font-display text-3xl italic text-smoke">
                  Nothing here yet.
                </p>
                <p className="mt-4 text-sm text-mist">A new edit is coming. Check back soon.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-8 gap-y-20 lg:grid-cols-2">
                {products.map((p, i) => {
                  const img = p.images.edges[0]?.node
                  const price = Number(p.priceRange.minVariantPrice.amount).toFixed(0)
                  return (
                    <Link
                      key={p.id}
                      href={`/shop/${p.handle}`}
                      className={`group block ${i % 2 === 1 ? 'lg:mt-32' : ''}`}
                    >
                      <div className="relative aspect-[4/5] bg-bone">
                        {img ? (
                          <Image
                            src={img.url}
                            alt={img.altText ?? p.title}
                            fill
                            sizes="(min-width: 1024px) 540px, 90vw"
                            className="object-cover transition-opacity duration-700 group-hover:opacity-90"
                          />
                        ) : null}
                      </div>
                      <div className="mt-6 flex items-baseline justify-between">
                        <div>
                          <p className="text-[11px] uppercase tracking-wide text-mist">
                            {p.productType || 'Object'}
                          </p>
                          <h3 className="mt-1 font-display text-2xl">{p.title}</h3>
                        </div>
                        <span className="text-sm text-smoke">${price}</span>
                      </div>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        </Reveal>
      </main>
      <Footer />
      <CartDrawer />
    </>
  )
}
