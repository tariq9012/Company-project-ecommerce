import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import ProductCard from '../components/home/ProductCard'
import DressStyle from '../components/home/DressStyle'
import Reviews from '../components/home/Reviews'
import { NEW_ARRIVALS_INITIAL, newArrivalsCatalog } from '../data/collectionsData'

export default function NewArrivalsPage() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? newArrivalsCatalog : newArrivalsCatalog.slice(0, NEW_ARRIVALS_INITIAL)

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main>
        <section className="mx-auto max-w-[1240px] px-4 pb-12 pt-8 lg:px-6 lg:pb-20 lg:pt-12">
          <h1 className="text-center text-[32px] font-bold leading-none text-black lg:text-[48px]">New Arrivals</h1>

          <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-7 md:grid-cols-3 lg:mt-12 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-9">
            {visible.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="block">
                <ProductCard product={p} truncateName />
              </Link>
            ))}
          </div>

          {!showAll && newArrivalsCatalog.length > NEW_ARRIVALS_INITIAL && (
            <div className="mt-10 flex justify-center lg:mt-12">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="h-[46px] w-full cursor-pointer rounded-full border border-black/10 bg-white text-[14px] font-medium text-black transition hover:bg-black hover:text-white md:w-[218px] lg:h-[52px] lg:text-[16px]"
              >
                View All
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
