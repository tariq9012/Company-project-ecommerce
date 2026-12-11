import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ChevronRight, Minus, Plus } from 'lucide-react'
import ProfileLayout from '../components/profile/ProfileLayout'
import ProfileCard from '../components/profile/ProfileCard'
import OrderSummaryRow from '../components/orders/OrderSummaryRow'
import ReturnActions from '../components/orders/ReturnActions'
import { demoOrder } from '../data/ordersData'

const UNIT_PRICE = 12
const MAX_QTY = 3
const REASONS = ['Damaged / defective item', 'Wrong item received', 'Item not as advertised', 'Missing accessories', 'Change of mind']

function Row({ label, required, children }) {
  return (
    <div className="flex min-h-[21px] items-center justify-between gap-4">
      <p className="text-[13px] leading-[16px] text-black">
        {label}
        {required && <span className="text-[#E00]">*</span>}
      </p>
      {children}
    </div>
  )
}

/** Return step 2: quantity, reason, refund method and amount. */
export default function ReturnRequestPage() {
  const { orderId = demoOrder.id } = useParams()
  const [qty, setQty] = useState(1)
  const [reason, setReason] = useState('')
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [])

  const stepBtn = 'flex h-full w-[22px] cursor-pointer items-center justify-center text-black disabled:cursor-not-allowed disabled:opacity-40'

  return (
    <ProfileLayout>
      <ProfileCard className="pb-8 sm:px-6 sm:pt-[26px]">
        <h2 className="text-[20px] font-medium text-[#14151F] sm:text-[24px]">Return &amp; Refund</h2>
        <hr className="mb-6 mt-[19px] border-[#ECEDF1]" />

        <OrderSummaryRow order={demoOrder} />

        <div className="mt-[22px] space-y-[20px]">
          <Row label="Adjust Quantity" required>
            <div className="flex h-[21px] w-[71px] items-center justify-between rounded-[3px] border border-[#6E7391] text-[10px]">
              <button type="button" aria-label="Decrease" disabled={qty <= 1} onClick={() => setQty(qty - 1)} className={stepBtn}>
                <Minus size={9} />
              </button>
              <span>{qty}</span>
              <button type="button" aria-label="Increase" disabled={qty >= MAX_QTY} onClick={() => setQty(qty + 1)} className={stepBtn}>
                <Plus size={9} />
              </button>
            </div>
          </Row>

          <Row label="Refund Reason" required>
            <div ref={ref} className="relative">
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={open}
                className={`flex cursor-pointer items-center gap-1 text-[11px] ${reason ? 'text-black' : 'text-[#868AA0]'}`}
              >
                {reason || 'Please select'}
                <ChevronRight size={13} className="text-black" />
              </button>
              {open && (
                <ul role="listbox" className="absolute right-0 top-[calc(100%+8px)] z-10 w-[220px] overflow-hidden rounded-[6px] bg-white py-1 shadow-[0_4px_18px_rgba(0,0,0,0.12)]">
                  {REASONS.map((r) => (
                    <li key={r}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={r === reason}
                        onClick={() => {
                          setReason(r)
                          setOpen(false)
                        }}
                        className="block w-full cursor-pointer px-4 py-2 text-left text-[12px] hover:bg-[#F4FCE8]"
                      >
                        {r}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Row>

          <Row label="Refund to" required>
            <span className="text-[11px] text-black">Debit/Credit card</span>
          </Row>

          <div className="flex items-center justify-between gap-4">
            <p className="text-[13px] font-medium leading-[16px] text-black">Refund Amount</p>
            <p className="text-[18px] font-medium leading-[22px] text-black">{UNIT_PRICE * qty}$</p>
          </div>
        </div>

        <ReturnActions className="mt-10" backTo={`/profile/orders/${orderId}/return`} nextTo={`/profile/orders/${orderId}/return/package`} />
      </ProfileCard>
    </ProfileLayout>
  )
}
