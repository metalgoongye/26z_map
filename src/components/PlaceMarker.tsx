import { ratingColor, WISHLIST_GLYPH_COLOR } from '../lib/rating'
import type { Category } from '../types'

/** 카테고리별 글리프 (Lucide 24x24 stroke 패스: utensils / coffee / beer / star) */
const GLYPH_PATHS: Record<Category, string[]> = {
  restaurant: [
    'M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2',
    'M7 2v20',
    'M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7',
  ],
  cafe: [
    'M10 2v2',
    'M14 2v2',
    'M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1',
    'M6 2v2',
  ],
  bar: [
    'M17 11h1a3 3 0 0 1 0 6h-1',
    'M9 12v6',
    'M13 12v6',
    'M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5Z',
    'M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8',
  ],
  etc: [
    'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z',
  ],
}

const STAR_PATH = GLYPH_PATHS.etc[0]

interface Props {
  category: Category
  avgRating: number | null
  selected?: boolean
  onClick?: () => void
}

/**
 * 지도 핀: 몸통 색 = 평점 티어 색, 내부 글리프 = 카테고리 아이콘.
 * avgRating이 null(리뷰 없음)이면 무채색 + ☆ 뱃지 = "가보고 싶은 곳".
 */
export default function PlaceMarker({ category, avgRating, selected, onClick }: Props) {
  const isWishlist = avgRating === null
  const pinColor = ratingColor(avgRating)
  const glyphColor = isWishlist ? WISHLIST_GLYPH_COLOR : '#FFFFFF'

  return (
    <button
      type="button"
      onClick={onClick}
      className={`block cursor-pointer border-0 bg-transparent p-0 transition-transform duration-150 ${
        selected ? 'scale-125' : 'hover:scale-110'
      }`}
      style={{ transformOrigin: 'bottom center' }}
      aria-label="장소 마커"
    >
      <svg
        width="36"
        height="46"
        viewBox="0 0 36 46"
        style={{ filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.35))', display: 'block' }}
      >
        <path
          d="M18 1C8.6 1 1 8.6 1 18c0 11.5 17 27 17 27s17-15.5 17-27C35 8.6 27.4 1 18 1Z"
          fill={pinColor}
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <g
          transform="translate(10.5, 8.5) scale(0.62)"
          stroke={glyphColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          {GLYPH_PATHS[category].map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        {isWishlist && (
          <>
            <circle cx="29" cy="8" r="7" fill="#FFFFFF" stroke="#A1A1AA" strokeWidth="1" />
            <g transform="translate(24, 3) scale(0.42)">
              <path d={STAR_PATH} fill="none" stroke={WISHLIST_GLYPH_COLOR} strokeWidth="2.4" />
            </g>
          </>
        )}
      </svg>
    </button>
  )
}
