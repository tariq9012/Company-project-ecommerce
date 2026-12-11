import { ArrowRight } from 'lucide-react'

/** Product thumbnail + order number + item list + arrow. */
export default function OrderSummaryRow({ order }) {
  return (
    <div className="flex items-start gap-3">
      <img src={order.image} alt="" className="h-[80px] w-[80px] shrink-0 rounded-[4px] object-cover" />
      <div className="min-w-0 flex-1 pt-px">
        <p className="text-[16px] font-medium leading-[19px] text-black">Order # {order.id}</p>
        <p className="mt-[10px] text-[10px] leading-[12px] text-black">{order.items}</p>
      </div>
      <button
        type="button"
        aria-label="View order"
        className="mr-3 mt-[26px] shrink-0 cursor-pointer text-black transition hover:translate-x-0.5 sm:mr-6"
      >
        <ArrowRight size={24} strokeWidth={1.6} />
      </button>
    </div>
  )
}
