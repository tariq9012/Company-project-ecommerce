import { Link } from 'react-router-dom'
import ProfileLayout from '../components/profile/ProfileLayout'
import ProfileCard from '../components/profile/ProfileCard'
import { demoOrder, demoReturn } from '../data/ordersData'

function Row({ label, value, className = '' }) {
  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <p className="text-[13px] leading-[16px] text-black">{label}</p>
      <p className="text-right text-[11px] leading-[14px] text-black">{value}</p>
    </div>
  )
}

/** Return progress: floating card with five steps. */
function ReturnProgress({ steps, current }) {
  return (
    <div className="mx-auto max-w-[690px] overflow-x-auto rounded-[8px] bg-white shadow-[0_2px_14px_rgba(40,50,100,0.14)] [scrollbar-width:none]">
      <div className="relative min-w-[520px] px-0 pb-[14px] pt-[16px]">
        <div className="absolute left-[33px] right-[33px] top-[25px] h-[6px] rounded-full bg-[#E4E8FB]" />
        <div className="absolute left-[33px] top-[25px] h-[6px] rounded-full bg-[#7ED321]" style={{ width: `calc((100% - 66px) * ${current * 0.25 + 0.13})` }} />
        <ol className="relative flex justify-between">
          {steps.map((label, i) => (
            <li key={label} className="flex w-[66px] flex-col items-center">
              <span className={`h-[18px] w-[18px] rounded-full ${i <= current ? 'bg-[#7ED321]' : 'bg-[#E4E8FB]'}`} />
              <span
                className={`mt-[12px] whitespace-pre-line text-center text-[9px] font-medium leading-[12px] ${
                  i === current ? 'text-[#7ED321]' : 'text-black'
                } ${label.includes('\n') ? '' : 'pt-[6px]'}`}
              >
                {label}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

/** "Reverse Details": status of a submitted return. */
export default function ReturnDetailsPage() {
  const d = demoReturn
  const order = demoOrder
  return (
    <ProfileLayout>
      <ProfileCard className="pb-8 sm:px-6 sm:pt-[26px]">
        <h2 className="text-[20px] font-medium text-[#14151F] sm:text-[24px]">Reverse Details</h2>
        <hr className="mb-5 mt-[19px] border-[#ECEDF1]" />

        <div className="sm:px-[8px]">
          <ReturnProgress steps={d.steps} current={d.currentStep} />
        </div>

        <h3 className="mt-[22px] text-[16px] font-medium leading-[19px] text-black">{d.message}</h3>

        <div className="mt-[20px] space-y-[22px]">
          <Row label="Refund Reason" value={d.reason} />
          <Row label="Refund to" value={d.refundTo} />
          <Row label="Refund Time" value={d.refundTime} />
          <div className="flex items-center justify-between gap-4">
            <p className="text-[13px] font-medium leading-[16px] text-black">Refund Amount</p>
            <p className="text-[18px] font-medium leading-[22px] text-black">{d.amount}</p>
          </div>
        </div>

        <h3 className="mt-[26px] text-[16px] font-medium leading-[19px] text-black">Return/Refund Product</h3>
        <div className="mt-[14px] flex gap-2">
          <img src={order.image} alt="" className="h-[80px] w-[80px] shrink-0 rounded-[8px] object-cover" />
          <div className="pt-px">
            <p className="text-[13px] font-medium leading-[16px] text-black">Order # {order.id}</p>
            <p className="mt-[10px] text-[10px] leading-[12px] text-black">{order.items}</p>
          </div>
        </div>

        <div className="mt-[16px] space-y-[22px]">
          <Row label="Request Time" value={d.requestTime} />
          <Row label="Order Number" value={d.orderNumber} />
          <Row label="Seller" value={d.seller} />
        </div>

        <div className="mt-5 flex justify-end">
          <Link
            to="/profile/orders"
            className="inline-flex h-[48px] w-[156px] items-center justify-center rounded-full border border-[#6E7391] bg-white text-[15px] text-[#6E7391] transition hover:bg-[#F6F7FB]"
          >
            Back
          </Link>
        </div>
      </ProfileCard>
    </ProfileLayout>
  )
}
