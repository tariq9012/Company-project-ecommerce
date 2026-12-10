import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ChevronRight, ShoppingCart } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import AlertToast from '../components/common/AlertToast'
import OrderSummary from '../components/cart/OrderSummary'
import FormField from '../components/checkout/FormField'
import PaymentMethods from '../components/checkout/PaymentMethods'
import { useCart } from '../context/CartContext'

const fields = [
  { id: 'firstName', label: 'First Name', required: true, autoComplete: 'given-name' },
  { id: 'company', label: 'Company Name', autoComplete: 'organization' },
  { id: 'street', label: 'Street Address', required: true, autoComplete: 'street-address' },
  { id: 'apartment', label: 'Apartment, floor, etc. (optional)', autoComplete: 'address-line2' },
  { id: 'city', label: 'Town/City', required: true, autoComplete: 'address-level2' },
  { id: 'phone', label: 'Phone Number', required: true, type: 'tel', autoComplete: 'tel', inputMode: 'tel' },
  { id: 'email', label: 'Email Address', required: true, type: 'email', autoComplete: 'email' },
]

const emptyForm = Object.fromEntries(fields.map((f) => [f.id, '']))

function validate(form) {
  const errors = {}
  fields.forEach((f) => {
    if (f.required && !form[f.id].trim()) errors[f.id] = `${f.label} is required.`
  })
  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Please enter a valid email address.'
  if (form.phone && !/^[+\d][\d\s-]{6,}$/.test(form.phone)) errors.phone = 'Please enter a valid phone number.'
  return errors
}

export default function CheckoutPage() {
  const { items, summary, applyPromo, clearCart } = useCart()
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [saveAddress, setSaveAddress] = useState(true)
  const [payment, setPayment] = useState('cod')
  const [placing, setPlacing] = useState(false)
  const [toast, setToast] = useState('')
  const closeToast = useCallback(() => setToast(''), [])

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const placeOrder = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    const firstError = Object.keys(found)[0]
    if (firstError) {
      document.getElementById(firstError)?.focus()
      return
    }
    setPlacing(true)
    // TODO: send { form, saveAddress, payment, items, summary } to the backend.
    setTimeout(() => {
      setPlacing(false)
      setForm(emptyForm)
      clearCart()
      setToast('Your order has been placed successfully')
    }, 800)
  }

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main className="mx-auto max-w-[1240px] px-4 pb-12 lg:px-6 lg:pb-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 py-5 text-[14px] text-black/60 lg:py-6 lg:text-[16px]">
          <Link to="/" className="transition hover:text-black">Home</Link>
          <ChevronRight size={16} />
          <Link to="/cart" className="transition hover:text-black">Cart</Link>
          <ChevronRight size={16} />
          <span className="text-black">Checkout</span>
        </nav>

        <h1 className="text-[32px] font-bold leading-none text-black lg:text-[40px]">Your cart</h1>

        {items.length === 0 ? (
          <div className="mt-6 flex flex-col items-center rounded-[20px] border border-black/10 px-6 py-16 text-center">
            <ShoppingCart size={40} className="text-black/30" />
            <p className="mt-4 text-[18px] font-bold text-black">Nothing to checkout</p>
            <p className="mt-1 text-[14px] text-black/60">Your cart is empty. Add some products first.</p>
            <Link
              to="/category/casual"
              className="mt-6 flex h-[48px] items-center rounded-full bg-[#8CC63E] px-8 text-[14px] font-medium text-white transition hover:brightness-95"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="mt-5 flex flex-col gap-10 lg:mt-6 lg:flex-row lg:items-start lg:gap-20">
            <form id="checkout-form" noValidate onSubmit={placeOrder} className="min-w-0 lg:flex-[655]">
              <div className="space-y-6 lg:-mt-2 lg:space-y-[34px]">
                {fields.map(({ id, ...f }) => (
                  <FormField key={id} id={id} value={form[id]} onChange={onChange} error={errors[id]} {...f} />
                ))}
              </div>

              <label className="mt-8 flex w-fit cursor-pointer items-center gap-4 lg:mt-9">
                <input
                  type="checkbox"
                  checked={saveAddress}
                  onChange={(e) => setSaveAddress(e.target.checked)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 items-center justify-center rounded-full transition peer-focus-visible:ring-2 peer-focus-visible:ring-black/30 ${
                    saveAddress ? 'bg-[#8CC63E] text-white' : 'border-[1.5px] border-black/30'
                  }`}
                >
                  {saveAddress && <Check size={14} strokeWidth={3} />}
                </span>
                <span className="text-[14px] text-black sm:text-[16px]">Save Address to my profile</span>
              </label>
            </form>

            <div className="lg:flex-[505]">
              <OrderSummary
                summary={summary}
                onApplyPromo={applyPromo}
                ctaLabel={placing ? 'Placing Order…' : 'Place Order'}
                ctaType="submit"
                ctaForm="checkout-form"
                ctaDisabled={placing}
              >
                <PaymentMethods value={payment} onChange={setPayment} />
              </OrderSummary>
            </div>
          </div>
        )}
      </main>
      <Footer />
      <AlertToast open={!!toast} message={toast} onClose={closeToast} />
    </div>
  )
}
