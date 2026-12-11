import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import AlertToast from '../components/common/AlertToast'
import ProfileLayout from '../components/profile/ProfileLayout'
import ProfileCard from '../components/profile/ProfileCard'
import PaymentCardRow from '../components/payment/PaymentCardRow'
import TransactionRow from '../components/payment/TransactionRow'
import AddCardModal from '../components/payment/AddCardModal'
import RemoveCardModal from '../components/payment/RemoveCardModal'
import { initialCards, transactions } from '../data/paymentData'

export default function PaymentMethodsPage() {
  const [cards, setCards] = useState(initialCards)
  const [addOpen, setAddOpen] = useState(false)
  const [removing, setRemoving] = useState(null)
  const [toast, setToast] = useState('')
  const closeToast = useCallback(() => setToast(''), [])
  const closeAdd = useCallback(() => setAddOpen(false), [])
  const closeRemove = useCallback(() => setRemoving(null), [])

  const addCard = (card) => {
    setCards((list) => {
      const base = card.primary ? list.map((c) => ({ ...c, primary: false, badge: undefined })) : list
      return [...base, { ...card, id: `c${Date.now()}` }]
    })
    setAddOpen(false)
    setToast('Payment method added successfully')
  }

  const removeCard = (card) => {
    // TODO: call the backend to delete the card.
    setCards((list) => {
      const rest = list.filter((c) => c.id !== card.id)
      // Keep a primary card if one is left.
      if (card.primary && rest.length) rest[0] = { ...rest[0], primary: true, badge: undefined }
      return rest
    })
    setRemoving(null)
    setToast('Payment method removed')
  }

  return (
    <ProfileLayout>
      <ProfileCard className="pb-10 sm:pt-[26px]">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-[20px] font-medium text-[#14151F] sm:text-[24px]">Payment Methods</h2>
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="h-[44px] shrink-0 cursor-pointer rounded-full bg-[#8CC63E] px-5 text-[13px] font-semibold text-white transition hover:brightness-95 sm:w-[175px] sm:px-0"
          >
            New Payment Method
          </button>
        </div>
        <hr className="mt-[19px] border-[#ECEDF1]" />

        {cards.length ? (
          <ul className="space-y-8 py-8 sm:space-y-10 sm:px-[15px] sm:py-10">
            {cards.map((card) => (
              <li key={card.id}>
                <PaymentCardRow card={card} onRemove={setRemoving} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-12 text-center text-[15px] text-[#868AA0]">No payment methods saved yet.</p>
        )}

        <hr className="border-[#ECEDF1]" />

        <div className="mt-5 flex items-center justify-between">
          <h2 className="text-[20px] font-medium text-[#14151F] sm:text-[24px]">Transaction History</h2>
          <Link
            to="/profile/payment-methods/transactions"
            className="text-[14px] font-medium text-[#868AA0] transition hover:text-black sm:pr-[15px]"
          >
            View All
          </Link>
        </div>

        <ul className="mt-5 space-y-4 pb-6">
          {transactions.slice(0, 4).map((t) => (
            <li key={t.id}>
              <TransactionRow transaction={t} />
            </li>
          ))}
        </ul>
      </ProfileCard>

      <AddCardModal isOpen={addOpen} onClose={closeAdd} onAdd={addCard} />
      <RemoveCardModal card={removing} onClose={closeRemove} onConfirm={removeCard} />
      <AlertToast open={!!toast} message={toast} onClose={closeToast} />
    </ProfileLayout>
  )
}
