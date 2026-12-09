import { useEffect } from 'react'
import { X } from 'lucide-react'

/**
 * Reusable accessible modal dialog with elevated square close button and divider.
 */
export default function Modal({
  isOpen,
  onClose,
  title,
  maxWidthClass = 'max-w-[440px]',
  children,
}) {
  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidthClass} rounded-[16px] bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.18)]`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <h2
            id="modal-title"
            className="text-[20px] font-medium tracking-[-0.01em] text-[#18181B]"
          >
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-white text-[#4B5563] shadow-[0_4px_14px_rgba(0,0,0,0.1)] hover:text-[#111111] transition-colors cursor-pointer"
          >
            <X size={17} strokeWidth={1.85} />
          </button>
        </div>

        <hr className="my-4 border-0 border-t border-[#ECECEC]" />

        {children}
      </div>
    </div>
  )
}
