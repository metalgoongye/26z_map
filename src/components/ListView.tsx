import { useMemo, useState } from 'react'
import RatingStars from './RatingStars'
import { CATEGORIES } from '../lib/categories'
import { formatRating, RATING_TIERS, ratingColor, WISHLIST_PIN_COLOR } from '../lib/rating'
import type { PlaceWithStats } from '../types'

type SortKey = 'rating' | 'recent'

interface Props {
  places: PlaceWithStats[]
  onPick: (place: PlaceWithStats) => void
  onClose: () => void
}

export default function ListView({ places, onPick, onClose }: Props) {
  const [sort, setSort] = useState<SortKey>('rating')

  const sorted = useMemo(() => {
    const arr = [...places]
    if (sort === 'rating') {
      arr.sort((a, b) => {
        if (a.isWishlist !== b.isWishlist) return a.isWishlist ? 1 : -1 // 위시리스트는 맨 뒤
        return (b.avgRating ?? 0) - (a.avgRating ?? 0) || b.reviewCount - a.reviewCount
      })
    } else {
      arr.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    }
    return arr
  }, [places, sort])

  return (
    <div className="absolute inset-0 z-20 flex flex-col bg-white md:inset-auto md:top-4 md:right-4 md:bottom-4 md:w-96 md:rounded-2xl md:shadow-2xl">
      <div className="flex items-center justify-between border-b border-zinc-100 p-4 pb-3">
        <h2 className="text-lg font-bold text-zinc-900">
          목록 <span className="text-sm font-normal text-zinc-400">({places.length})</span>
        </h2>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg bg-zinc-100 p-0.5 text-xs font-medium">
            {(
              [
                ['rating', '평점순'],
                ['recent', '최신순'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSort(key)}
                className={`cursor-pointer rounded-md px-2.5 py-1 ${
                  sort === key ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="cursor-pointer rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <ul className="flex-1 divide-y divide-zinc-100 overflow-y-auto pb-[env(safe-area-inset-bottom)]">
        {sorted.length === 0 && (
          <li className="p-8 text-center text-sm text-zinc-400">아직 등록된 곳이 없어요.</li>
        )}
        {sorted.map((p) => {
          const emoji = CATEGORIES.find((c) => c.id === p.category)?.emoji ?? '⭐'
          return (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => onPick(p)}
                className="flex w-full cursor-pointer items-center gap-3 p-3.5 text-left hover:bg-zinc-50"
              >
                <span
                  className="flex size-9 shrink-0 items-center justify-center rounded-full text-base"
                  style={{ backgroundColor: ratingColor(p.avgRating) }}
                >
                  <span className={p.isWishlist ? 'grayscale' : ''}>{emoji}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium text-zinc-900">{p.name}</span>
                  <span className="block truncate text-xs text-zinc-500">{p.address}</span>
                </span>
                <span className="shrink-0 text-right">
                  {p.avgRating !== null ? (
                    <>
                      <span className="flex items-center justify-end gap-1">
                        <RatingStars value={p.avgRating} size={13} />
                        <span className="text-sm font-bold text-amber-600">
                          {formatRating(p.avgRating)}
                        </span>
                      </span>
                      <span className="text-[11px] text-zinc-400">리뷰 {p.reviewCount}</span>
                    </>
                  ) : (
                    <span className="text-xs font-medium text-zinc-400">☆ 가보고싶어요</span>
                  )}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      {/* 색 범례 */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-zinc-100 px-4 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] text-[11px] text-zinc-500">
        {RATING_TIERS.map((t) => (
          <span key={t.color} className="flex items-center gap-1">
            <span className="size-2.5 rounded-full" style={{ backgroundColor: t.color }} />
            {t.label}
          </span>
        ))}
        <span className="flex items-center gap-1">
          <span className="size-2.5 rounded-full" style={{ backgroundColor: WISHLIST_PIN_COLOR }} />
          가보고싶어요
        </span>
      </div>
    </div>
  )
}
