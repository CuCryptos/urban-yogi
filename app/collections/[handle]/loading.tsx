import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { SkeletonBlock, SkeletonLine } from '@/components/ui/Skeleton'

export default function Loading() {
  return (
    <>
      <Navbar />
      <main className="bg-cream text-ink">
        {/* Mast */}
        <section className="px-6 pt-40 pb-20 lg:px-12 lg:pt-48 lg:pb-28">
          <div className="mx-auto max-w-[1100px] space-y-5">
            <SkeletonLine width="w-32" height="h-2.5" />
            <SkeletonLine width="w-2/3 max-w-[16ch]" height="h-14" />
            <SkeletonLine width="w-1/2 max-w-[44ch]" height="h-3" className="!mt-10" />
            <SkeletonLine width="w-1/3 max-w-[36ch]" height="h-3" />
          </div>
        </section>
        {/* Filter */}
        <div className="border-y border-ink/10 px-6 py-4 lg:px-12">
          <div className="mx-auto flex max-w-[1100px] justify-between">
            <SkeletonLine width="w-12" />
            <SkeletonLine width="w-40" />
            <SkeletonLine width="w-20" />
          </div>
        </div>
        {/* Grid */}
        <section className="px-6 py-24 lg:px-12 lg:py-32">
          <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-x-8 gap-y-20 lg:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className={i % 2 === 1 ? 'lg:mt-32' : ''}>
                <SkeletonBlock />
                <div className="mt-6 flex items-baseline justify-between">
                  <div className="space-y-2">
                    <SkeletonLine width="w-16" height="h-2" />
                    <SkeletonLine width="w-32" height="h-5" />
                  </div>
                  <SkeletonLine width="w-10" height="h-3" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
