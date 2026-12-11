import { Check, ChevronRight, SlidersVertical, X } from 'lucide-react'
import FilterSection from './FilterSection'
import PriceRange from './PriceRange'
import {
  categories,
  dressStyleOptions,
  filterColors,
  filterSizes,
  PRICE_MAX,
  PRICE_MIN,
} from '../../data/categoryData'

/**
 * Filter panel. `draft` holds the selections; nothing is applied
 * until the user clicks "Apply Filter".
 * draft = { category, price: [min,max], color, size }
 */
export default function FilterSidebar({ draft, setDraft, activeStyle, onStyleChange, onApply, onClose, topSlot, variant = 'card' }) {
  const sheet = variant === 'sheet'
  const update = (key, value) => setDraft((d) => ({ ...d, [key]: value }))
  const toggle = (key, value) => setDraft((d) => ({ ...d, [key]: d[key] === value ? null : value }))

  return (
    <div className={sheet ? 'bg-white px-5 pb-8 pt-6' : 'rounded-[20px] border border-black/10 bg-white px-5 py-5 lg:px-6'}>
      {/* Header */}
      <div className="flex items-center justify-between border-b border-black/10 pb-5 lg:pb-6">
        <h2 className="text-[20px] font-bold text-black">Filters</h2>
        {onClose ? (
          <button type="button" onClick={onClose} aria-label="Close filters" className="cursor-pointer text-black/40 hover:text-black">
            <X size={24} strokeWidth={1.75} />
          </button>
        ) : (
          <SlidersVertical size={22} className="text-black/40" />
        )}
      </div>

      {topSlot && <div className="border-b border-black/10 py-5">{topSlot}</div>}

      {/* Categories */}
      <ul className="space-y-5 border-b border-black/10 py-5 lg:py-6">
        {categories.map((c) => (
          <li key={c}>
            <button
              type="button"
              onClick={() => toggle('category', c)}
              aria-pressed={draft.category === c}
              className={`flex w-full cursor-pointer items-center justify-between text-[16px] transition hover:text-black ${
                draft.category === c ? 'font-medium text-black' : 'text-black/60'
              }`}
            >
              {c}
              <ChevronRight size={16} />
            </button>
          </li>
        ))}
      </ul>

      <FilterSection title="Price">
        <PriceRange min={PRICE_MIN} max={PRICE_MAX} value={draft.price} onChange={(v) => update('price', v)} />
      </FilterSection>

      <FilterSection title="Colors">
        <div
          className={`grid gap-y-4 ${
            sheet ? 'grid-cols-[repeat(7,37px)] justify-between' : 'grid-cols-5 justify-items-start'
          }`}
        >
          {filterColors.map((c) => {
            const selected = draft.color === c.id
            const light = c.id === 'white' || c.id === 'yellow'
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => toggle('color', c.id)}
                aria-label={c.label}
                aria-pressed={selected}
                style={{ backgroundColor: c.hex }}
                className={`flex h-[37px] w-[37px] cursor-pointer items-center justify-center rounded-full border border-black/20 transition hover:scale-105 ${
                  light ? 'text-black' : 'text-white'
                }`}
              >
                {selected && <Check size={16} strokeWidth={2.5} />}
              </button>
            )
          })}
        </div>
      </FilterSection>

      <FilterSection title="Size">
        <div className="flex flex-wrap gap-2">
          {filterSizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => toggle('size', s)}
              aria-pressed={draft.size === s}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-[14px] transition ${
                draft.size === s ? 'bg-black text-white' : 'bg-[#F0F0F0] text-black/60 hover:bg-black/10'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Dress Style" last>
        <ul className="space-y-5">
          {dressStyleOptions.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => onStyleChange(s.id)}
                aria-current={activeStyle === s.id ? 'page' : undefined}
                className={`flex w-full cursor-pointer items-center justify-between text-[16px] transition hover:text-black ${
                  activeStyle === s.id ? 'font-medium text-black' : 'text-black/60'
                }`}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      </FilterSection>

      <button
        type="button"
        onClick={onApply}
        className="mt-1 h-[48px] w-full cursor-pointer rounded-full bg-[#8CC63E] text-[14px] font-medium text-white transition hover:brightness-95"
      >
        Apply Filter
      </button>
    </div>
  )
}
