import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ChevronRight, SlidersVertical } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import ProductCard from '../components/home/ProductCard'
import FilterSidebar from '../components/category/FilterSidebar'
import SortDropdown from '../components/category/SortDropdown'
import Pagination from '../components/category/Pagination'
import {
  categoryProducts,
  dressStyleOptions,
  PER_PAGE,
  PER_PAGE_MOBILE,
  PRICE_MAX,
  PRICE_MIN,
  sortOptions,
} from '../data/categoryData'

// Selections shown in the design (blue + Large, $50-$200). They only take effect after "Apply Filter".
const initialDraft = { category: null, price: [50, 200], color: 'blue', size: 'Large' }
const noFilters = { category: null, price: [PRICE_MIN, PRICE_MAX], color: null, size: null }

// true on screens >= 768px (md). Phones show 6 products per page, tablet/desktop show 9.
function useIsWide() {
  const query = '(min-width: 768px)'
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = (e) => setWide(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return wide
}

function sortProducts(list, sort) {
  const copy = [...list]
  if (sort === 'price-asc') return copy.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') return copy.sort((a, b) => b.price - a.price)
  if (sort === 'rating') return copy.sort((a, b) => b.rating - a.rating)
  if (sort === 'newest') return copy.sort((a, b) => b.addedOrder - a.addedOrder)
  return copy // most popular = default order
}

export default function CategoryPage() {
  const { style = 'casual' } = useParams()
  const navigate = useNavigate()
  const styleLabel = dressStyleOptions.find((s) => s.id === style)?.label ?? 'Casual'

  const [draft, setDraft] = useState(initialDraft)
  const [applied, setApplied] = useState(noFilters)
  const [sort, setSort] = useState('popular')
  const [page, setPage] = useState(1)
  const [mobileFilters, setMobileFilters] = useState(false)
  const isWide = useIsWide()
  const perPage = isWide ? PER_PAGE : PER_PAGE_MOBILE

  const filtered = useMemo(() => {
    const list = categoryProducts.filter(
      (p) =>
        p.styles.includes(style) &&
        (!applied.category || p.category === applied.category) &&
        (!applied.color || p.colors.includes(applied.color)) &&
        (!applied.size || p.sizes.includes(applied.size)) &&
        p.price >= applied.price[0] &&
        p.price <= applied.price[1],
    )
    return sortProducts(list, sort)
  }, [applied, sort, style])

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const current = Math.min(page, totalPages)
  const start = (current - 1) * perPage
  const visible = filtered.slice(start, start + perPage)
  const showingText =
    filtered.length === 0
      ? 'No products found'
      : `Showing ${start + 1}-${start + visible.length} of ${filtered.length} Products`

  // Reset to page 1 whenever the result set or page size changes.
  useEffect(() => setPage(1), [applied, sort, style, perPage])

  // Lock body scroll while the mobile filter sheet is open.
  useEffect(() => {
    document.body.style.overflow = mobileFilters ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileFilters])

  const applyFilters = () => {
    setApplied(draft)
    setMobileFilters(false)
  }

  const changePage = (p) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const sidebarProps = {
    draft,
    setDraft,
    activeStyle: style,
    onStyleChange: (id) => {
      setMobileFilters(false)
      navigate(`/category/${id}`)
    },
    onApply: applyFilters,
  }

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="mx-auto max-w-[1240px] px-4 pb-12 lg:px-6 lg:pb-24">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 py-5 text-[14px] text-black/60 lg:py-6 lg:text-[16px]">
          <Link to="/" className="transition hover:text-black">Home</Link>
          <ChevronRight size={16} />
          <span className="text-black">{styleLabel}</span>
        </nav>

        <div className="flex items-start gap-5">
          {/* Desktop sidebar */}
          <aside className="hidden w-[295px] shrink-0 lg:block">
            <FilterSidebar {...sidebarProps} />
          </aside>

          <section className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
                <h1 className="text-[26px] font-bold leading-none text-black lg:text-[32px]">{styleLabel}</h1>
                {/* Phone: count sits right next to the title */}
                <p className="text-[14px] text-black/60 md:hidden">{showingText}</p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <p className="hidden text-[14px] text-black/60 md:block lg:text-[16px]">{showingText}</p>
                <div className="hidden md:block">
                  <SortDropdown options={sortOptions} value={sort} onChange={setSort} />
                </div>
                <button
                  type="button"
                  onClick={() => setMobileFilters(true)}
                  aria-label="Open filters"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F0F0F0] text-black lg:hidden"
                >
                  <SlidersVertical size={16} />
                </button>
              </div>
            </div>

            {visible.length > 0 ? (
              <div className="mt-5 grid grid-cols-2 gap-x-3.5 gap-y-7 md:grid-cols-3 lg:mt-4 lg:gap-x-5 lg:gap-y-9">
                {visible.map((p) => (
                  <Link key={p.id} to={`/product/${p.id}`} className="block">
                    <ProductCard product={p} truncateName />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-[20px] bg-[#F0F0F0] px-6 py-16 text-center">
                <p className="text-[16px] font-medium text-black">No products match these filters.</p>
                <button
                  type="button"
                  onClick={() => {
                    setDraft(noFilters)
                    setApplied(noFilters)
                  }}
                  className="mt-4 h-[44px] cursor-pointer rounded-full bg-black px-6 text-[14px] font-medium text-white"
                >
                  Clear filters
                </button>
              </div>
            )}

            <hr className="mt-7 border-black/10 lg:mt-8" />
            <div className="mt-5">
              <Pagination page={current} totalPages={totalPages} onChange={changePage} compact={!isWide} />
            </div>
          </section>
        </div>
      </main>
      <Footer />

      {/* Mobile / tablet filter sheet */}
      {mobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilters(false)} />
          {/* Sheet starts just under the navbar, like the design */}
          <div className="absolute inset-x-0 bottom-0 top-[92px] overflow-y-auto overscroll-contain rounded-t-[20px] bg-white motion-safe:animate-[sheet-up_0.25s_ease-out]">
            <FilterSidebar {...sidebarProps} variant="sheet" onClose={() => setMobileFilters(false)} />
          </div>
        </div>
      )}
    </div>
  )
}
