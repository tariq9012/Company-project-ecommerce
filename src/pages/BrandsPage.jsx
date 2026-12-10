import { useState } from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import DressStyle from '../components/home/DressStyle'
import Reviews from '../components/home/Reviews'
import BrandRow from '../components/brands/BrandRow'
import { BRANDS_INITIAL, brandCollections } from '../data/collectionsData'

export default function BrandsPage() {
  const [shown, setShown] = useState(BRANDS_INITIAL)
  const visible = brandCollections.slice(0, shown)

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-black">
      <Navbar />
      <main>
        <section className="mx-auto max-w-[1240px] px-4 pb-12 pt-8 lg:px-6 lg:pb-20 lg:pt-12">
          <h1 className="text-center text-[32px] font-bold leading-none text-black lg:text-[48px]">Brands</h1>

          <div className="mt-10 lg:mt-[90px]">
            {visible.map((b) => (
              <BrandRow key={b.id} brand={b} />
            ))}
          </div>

          {shown < brandCollections.length && (
            <div className="mt-10 flex justify-center lg:mt-12">
              <button
                type="button"
                onClick={() => setShown((n) => n + BRANDS_INITIAL)}
                className="h-[46px] w-full cursor-pointer rounded-full border border-black/10 bg-white text-[14px] font-medium text-black transition hover:bg-black hover:text-white md:w-[218px] lg:h-[52px] lg:text-[16px]"
              >
                Load More Brands
              </button>
            </div>
          )}
        </section>

        <DressStyle />
        <Reviews />
      </main>
      <Footer />
    </div>
  )
}
