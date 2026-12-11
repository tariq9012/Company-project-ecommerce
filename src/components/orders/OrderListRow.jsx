import { Link } from 'react-router-dom'

const greenBtn =
  'inline-flex cursor-pointer items-center justify-center bg-gradient-to-r from-[#8DE51B] to-[#6BC40E] text-white transition hover:brightness-95'

function CountPill({ count, className = '' }) {
  return (
    <span className={`rounded-[3px] bg-[#F4F4F6] px-[10px] py-[3px] text-[10px] leading-[12px] text-[#4B5068] ${className}`}>
      {count} items
    </span>
  )
}

/** One order in the "My Orders" list. variant: 'active' | 'complete' */
export default function OrderListRow({ order, variant }) {
  const to = `/profile/orders/${order.id}`

  if (variant === 'active') {
    return (
      <div className="flex gap-3">
        <img src={order.image} alt="" className="h-[80px] w-[80px] shrink-0 rounded-[6px] object-cover" />
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="text-[16px] font-medium leading-[19px] text-black">Order # {order.id}</p>
          <p className="mt-[10px] text-[10px] leading-[12px] text-black">{order.items}</p>
          <span className="mt-[10px] w-fit rounded-full border border-[#9AA6C4] bg-[#E9EDF6] px-[14px] py-[4px] text-[10px] leading-[12px] text-[#4B5E80]">
            {order.status}
          </span>
        </div>
        <div className="flex shrink-0 flex-col items-end justify-between">
          <CountPill count={order.count} />
          <Link to={to} className={`h-[24px] w-[80px] rounded-[3px] text-[11px] font-medium ${greenBtn}`}>
            View
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex gap-3">
      <img src={order.image} alt="" className="h-[80px] w-[80px] shrink-0 rounded-[6px] object-cover" />
      <div className="flex min-w-0 flex-1 flex-col">
        <p className="text-[16px] font-medium leading-[19px] text-black">Order # {order.id}</p>
        <p className="mt-[6px] text-[10px] leading-[12px] text-black">{order.items}</p>
        <CountPill count={order.count} className="mt-auto w-fit" />
      </div>
      <div className="flex shrink-0 flex-col items-end justify-between">
        <Link
          to={`${to}/return/details`}
          className="rounded-full border border-[#E6E8D4] bg-[#FBFCF6] px-[14px] py-[4px] text-[10px] leading-[12px] text-[#4B5068] transition hover:bg-[#F4FCE8]"
        >
          View Return
        </Link>
        <button type="button" className={`h-[24px] w-[92px] rounded-[3px] text-[11px] font-medium ${greenBtn}`}>
          Buy again
        </button>
      </div>
    </div>
  )
}
