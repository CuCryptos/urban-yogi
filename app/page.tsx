import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { Reveal } from '@/components/ui/Reveal'
import Link from 'next/link'
import Image from 'next/image'
import { getFeaturedProducts } from '@/lib/shopify'

export const revalidate = 60

export default async function HomePage() {
  const featured = (await getFeaturedProducts()).slice(0, 4)
  return (
    <>
      <Navbar />
      <main className="bg-cream text-ink">
        {/* HERO — quiet, mostly empty */}
        <section className="relative flex min-h-[100dvh] flex-col justify-end px-6 pb-24 pt-40 lg:px-12 lg:pb-32">
          <h1 className="max-w-[14ch] font-display text-[12vw] font-normal leading-[1.02] tracking-editorial lg:text-[120px]">
            Practice<br />
            <em className="italic text-clayDeep">without performance.</em>
          </h1>

          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-ink/15 pt-8 lg:grid-cols-12">
            <p className="text-[11px] uppercase tracking-wide text-mist lg:col-span-2">
              Volume 01
            </p>
            <p className="max-w-md text-base leading-relaxed text-smoke lg:col-span-6">
              Yoga, recovery, and small rituals for an unhurried life. Built on real materials and quiet intent.
            </p>
            <Link
              href="/shop"
              className="text-[12px] text-ink underline-offset-8 hover:underline lg:col-span-4 lg:justify-self-end lg:self-end"
            >
              Begin shopping →
            </Link>
          </div>
        </section>

        {/* EDIT — single column, generous space */}
        <Reveal as="section" className="px-6 py-32 lg:px-12 lg:py-48">
          <div className="mx-auto max-w-[1100px]">
            <p className="text-[11px] uppercase tracking-wide text-mist">The Edit · Vol. 01</p>
            <h2 className="mt-4 max-w-[18ch] font-display text-4xl font-normal leading-[1.05] tracking-editorial lg:text-6xl">
              Six objects to slow a Sunday.
            </h2>

            <div className="mt-20 grid grid-cols-1 gap-x-8 gap-y-20 lg:grid-cols-2">
              {featured.map((p, i) => {
                const heroImage = p.images.edges[0]?.node
                const price = parseFloat(p.priceRange.minVariantPrice.amount)
                return (
                  <Link
                    key={p.id}
                    href={`/shop/${p.handle}`}
                    className={`group block ${i % 2 === 1 ? 'lg:mt-32' : ''}`}
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-bone">
                      {heroImage ? (
                        <Image
                          src={heroImage.url}
                          alt={heroImage.altText ?? p.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.02]"
                          priority={i < 2}
                        />
                      ) : (
                        <div
                          className="absolute inset-0"
                          style={{
                            backgroundImage:
                              'repeating-linear-gradient(135deg,#E2DBCB 0 18px,#d8d0bd 18px 36px)',
                          }}
                        />
                      )}
                    </div>
                    <div className="mt-6 flex items-baseline justify-between">
                      <div>
                        <p className="text-[11px] uppercase tracking-wide text-mist">
                          {p.productType || 'Object'}
                        </p>
                        <h3 className="mt-1 font-display text-2xl tracking-editorial">{p.title}</h3>
                      </div>
                      <span className="text-sm text-smoke">${price.toFixed(0)}</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* QUOTE — quiet, no black panel */}
        <Reveal as="section" className="border-y border-ink/10 px-6 py-32 lg:px-12 lg:py-48">
          <div className="mx-auto max-w-[900px] text-center">
            <p className="font-display text-3xl italic leading-[1.25] tracking-editorial text-ink lg:text-5xl">
              The point is not to perform calm. The point is to make room for it.
            </p>
            <p className="mt-12 text-[11px] uppercase tracking-wide text-mist">
              A note from the studio
            </p>
          </div>
        </Reveal>

        {/* JOURNAL */}
        <Reveal as="section" className="px-6 py-32 lg:px-12 lg:py-48">
          <div className="mx-auto max-w-[1100px]">
            <p className="text-[11px] uppercase tracking-wide text-mist">Journal</p>
            <h2 className="mt-4 font-display text-4xl italic font-normal leading-[1.05] tracking-editorial lg:text-6xl">
              Field notes.
            </h2>
            <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-3">
              {[
                { tag: 'Ritual',    title: 'A six-minute morning, written down.' },
                { tag: 'Materials', title: 'Why we chose Portuguese cork.' },
                { tag: 'Rest',      title: 'Magnesium, magnolia, and the long sleep.' },
              ].map((p) => (
                <Link key={p.title} href="/journal/sample" className="group block">
                  <div
                    className="relative aspect-[4/5] bg-bone"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(0deg,#E2DBCB 0 22px,#d8d0bd 22px 44px)',
                    }}
                  />
                  <p className="mt-5 text-[11px] uppercase tracking-wide text-mist">{p.tag}</p>
                  <h3 className="mt-2 font-display text-xl leading-snug">{p.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </main>
      <Footer />
      <CartDrawer />
    </>
  )
}
