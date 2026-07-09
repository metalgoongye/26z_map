import { CATEGORIES } from '../lib/categories'
import type { Category } from '../types'

export type CategoryFilter = Category | 'all'

interface Props {
  category: CategoryFilter
  onCategory: (c: CategoryFilter) => void
  wishlistOnly: boolean
  onWishlistOnly: (v: boolean) => void
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium shadow-md transition-colors ${
        active ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-700 hover:bg-zinc-100'
      }`}
    >
      {children}
    </button>
  )
}

export default function FilterBar({ category, onCategory, wishlistOnly, onWishlistOnly }: Props) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
      <Chip active={category === 'all'} onClick={() => onCategory('all')}>
        전체
      </Chip>
      {CATEGORIES.map((c) => (
        <Chip key={c.id} active={category === c.id} onClick={() => onCategory(c.id)}>
          {c.emoji} {c.label}
        </Chip>
      ))}
      <Chip active={wishlistOnly} onClick={() => onWishlistOnly(!wishlistOnly)}>
        ☆ 가보고싶어요
      </Chip>
    </div>
  )
}
