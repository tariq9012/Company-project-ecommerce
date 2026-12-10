import { Fragment, useCallback, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, ShoppingCart } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import AlertToast from '../components/common/AlertToast'
import CartItem from '../components/cart/CartItem'
import OrderSummary from '../components/cart/OrderSummary'
import { useCart } from '../context/CartContext'

export default function CartPage() {
  const { items, summary, updateQty, removeItem, applyPromo } = useCart()
  const navigate = useNavigate()
  const [toast, setToast] = useState('')
  const closeToast = useCallback(() => setToast(''), [])

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="mx-auto max-w-[1240px] px-4 pb-12 lg:px-6 lg:pb-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 py-5 text-[14px] text-black/60 lg:py-6 lg:text-[16px]">
          <Link to="/" className="transition hover:text-black">Home</Link>
          <ChevronRight size={16} />
          <span className="text-black">Cart</span>
        </nav>

        <h1 className="text-[32px] font-bold leading-none text-black lg:text-[40px]">Your cart</h1>

        {items.length === 0 ? (
          <div className="mt-6 flex flex-col items-center rounded-[20px] border border-black/10 px-6 py-16 text-center lg:mt-6">
            <ShoppingCart size={40} className="text-black/30" />
            <p className="mt-4 text-[18px] font-bold text-black">Your cart is empty</p>
            <p className="mt-1 text-[14px] text-black/60">Add something you like and it will show up here.</p>
            <Link
              to="/category/casual"
              className="mt-6 flex h-[48px] items-center rounded-full bg-[#8CC63E] px-8 text-[14px] font-medium text-white transition hover:brightness-95"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-5 flex flex-col gap-5 lg:mt-6 lg:flex-row lg:items-start">
            <section
              aria-label="Cart items"
              className="rounded-[20px] border border-black/10 bg-white px-3.5 py-3.5 sm:px-6 sm:py-5 lg:flex-[715]"
            >
              {items.map((item, i) => (
                <Fragment key={item.id}>
                  {i > 0 && <hr className="my-4 border-black/10 sm:my-6" />}
                  <CartItem
                    item={item}
                    onQtyChange={(qty) => updateQty(item.id, qty)}
                    onRemove={() => {
                      removeItem(item.id)
                      setToast('Item removed from cart')
                    }}
                  />
                </Fragment>
              ))}
            </section>

            <div className="lg:flex-[505]">
              <OrderSummary summary={summary} onApplyPromo={applyPromo} onCheckout={() => navigate('/checkout')} />
            </div>
          </div>
        )}
      </main>
      <Footer />
      <AlertToast open={!!toast} message={toast} onClose={closeToast} />
    </div>
  )
}
