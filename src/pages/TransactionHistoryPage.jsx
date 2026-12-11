import ProfileLayout from '../components/profile/ProfileLayout'
import ProfileCard from '../components/profile/ProfileCard'
import TransactionRow from '../components/payment/TransactionRow'
import { transactions } from '../data/paymentData'

export default function TransactionHistoryPage() {
  return (
    <ProfileLayout>
      <ProfileCard className="pb-10 sm:pt-[26px]">
        <h2 className="text-[20px] font-medium text-[#14151F] sm:text-[24px]">Transaction History</h2>
        <hr className="mb-5 mt-[19px] border-[#ECEDF1]" />

        <ul className="space-y-4">
          {transactions.map((t) => (
            <li key={t.id}>
              <TransactionRow transaction={t} />
            </li>
          ))}
        </ul>
      </ProfileCard>
    </ProfileLayout>
  )
}
