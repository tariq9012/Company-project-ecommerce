import { Link, useParams } from 'react-router-dom'
import ProfileLayout from '../components/profile/ProfileLayout'
import ProfileCard from '../components/profile/ProfileCard'
import OrderSummaryRow from '../components/orders/OrderSummaryRow'
import ShippingCard from '../components/orders/ShippingCard'
import OrderTimeline from '../components/orders/OrderTimeline'
import { demoOrder } from '../data/ordersData'

/** Order detail ("Return & Refund") page. */
export default function OrdersPage() {
  const order = demoOrder
  const { orderId = order.id } = useParams()
  return (
    <ProfileLayout>
      <ProfileCard className="pb-8 sm:px-6 sm:pt-[26px]">
        <h2 className="text-[20px] font-medium text-[#14151F] sm:text-[24px]">Return &amp; Refund</h2>
        <hr className="mb-6 mt-[19px] border-[#ECEDF1]" />

        <OrderSummaryRow order={order} />

        <div className="mt-[26px] sm:px-[55px]">
          <ShippingCard customer={order.customer} />
          <div className="mt-[18px]">
            <OrderTimeline stages={order.stages} currentStage={order.currentStage} />
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-4">
          <Link
            to={`/profile/orders/${orderId}/return`}
            className="inline-flex h-[44px] w-[148px] items-center justify-center rounded-full border border-[#E0343B] bg-white text-[15px] text-[#E0343B] transition hover:bg-[#FFF3F3]"
          >
            Return
          </Link>
          <button
            type="button"
            className="h-[44px] w-[148px] cursor-pointer rounded-full bg-gradient-to-r from-[#8DE51B] to-[#6BC40E] text-[15px] font-medium text-white transition hover:brightness-95"
          >
            Review
          </button>
        </div>
      </ProfileCard>
    </ProfileLayout>
  )
}
