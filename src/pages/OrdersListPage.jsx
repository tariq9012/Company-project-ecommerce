import { useState } from 'react'
import ProfileLayout from '../components/profile/ProfileLayout'
import ProfileCard from '../components/profile/ProfileCard'
import StatusFilter from '../components/orders/StatusFilter'
import OrderListRow from '../components/orders/OrderListRow'
import { activeOrders, completeOrders, orderStatusFilters } from '../data/ordersData'

export default function OrdersListPage() {
  const [status, setStatus] = useState('active')
  const isActive = status === 'active'
  const orders = isActive ? activeOrders : completeOrders

  return (
    <ProfileLayout>
      <ProfileCard className="pb-8 sm:px-6 sm:pt-[26px]">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-[20px] font-medium text-[#14151F] sm:text-[24px]">My Orders</h2>
          <StatusFilter value={status} options={orderStatusFilters} onChange={setStatus} />
        </div>
        <hr className="mb-6 mt-[19px] border-[#ECEDF1]" />

        <ul className="space-y-8">
          {orders.map((o) => (
            <li key={o.key}>
              <OrderListRow order={o} variant={isActive ? 'active' : 'complete'} />
            </li>
          ))}
        </ul>
      </ProfileCard>

      <div className="flex justify-center pt-10 lg:pt-[170px]">
        <button
          type="button"
          className="h-[48px] w-[216px] cursor-pointer rounded-full border border-[#E5E5EA] bg-white text-[14px] font-medium text-black transition hover:bg-[#F9FAFB]"
        >
          Load More
        </button>
      </div>
    </ProfileLayout>
  )
}
