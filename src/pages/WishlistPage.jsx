import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import AlertToast from '../components/common/AlertToast'
import ProductCard from '../components/home/ProductCard'
import EmptyWishlist from '../components/wishlist/EmptyWishlist'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'

export default function WishlistPage() {
  const { items, count, removeItem, clearWishlist } = useWishlist()
  const { addItem } = useCart()
  const [toast, setToast] = useState('')
  const closeToast = useCallback(() => setToast(''), [])

  const moveAllToBag = () => {
    items.forEach((i) =>
      addItem({ productId: i.productId, name: i.name, image: i.image, price: i.price, size: 'Large', color: i.color }),
    )
    clearWishlist()
    setToast('All items moved to your bag')
  }

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="mx-auto max-w-[1240px] px-4 pb-12 pt-6 lg:px-6 lg:pb-20 lg:pt-9">
        <div className="flex items-center justify-between gap-4">
          <h1 className="flex items-baseline gap-2.5 text-[32px] font-bold leading-none text-black lg:text-[40px]">
            Wishlist
            {count > 0 && <span className="text-[16px] font-normal text-black/60">({count})</span>}
          </h1>
          {count > 0 && (
            <button
              type="button"
              onClick={moveAllToBag}
              className="h-[42px] shrink-0 cursor-pointer rounded-full border border-black/60 bg-white px-5 text-[14px] font-medium text-black transition hover:bg-black hover:text-white sm:h-[48px] sm:w-[223px] sm:text-[16px]"
            >
              Move All To Bag
            </button>
          )}
        </div>

        {count === 0 ? (
          <EmptyWishlist />
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-x-3.5 gap-y-7 md:grid-cols-3 lg:mt-10 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-9">
            {items.map((item) => (
              <div key={item.id} className="relative">
                <Link to={`/product/${item.productId}`} className="block">
                  <ProductCard product={item} truncateName />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    removeItem(item.id)
                    setToast('Removed from wishlist')
                  }}
                  aria-label={`Remove ${item.name} from wishlist`}
                  className="absolute right-2.5 top-2.5 flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full bg-white/80 transition hover:scale-110 lg:right-[15px] lg:top-[15px]"
                >
                  <Heart size={17} className="text-[#FF3333]" fill="#FF3333" strokeWidth={0} />
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
      <AlertToast open={!!toast} message={toast} onClose={closeToast} />
    </div>
  )
}
