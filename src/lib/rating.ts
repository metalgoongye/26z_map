/** 평점 → 마커 색 티어. 위에서부터 순서대로 매칭된다. */
export const RATING_TIERS = [
  { min: 4.5, color: '#E11D48', label: '인생맛집' },
  { min: 4.0, color: '#F97316', label: '훌륭해요' },
  { min: 3.5, color: '#F59E0B', label: '좋아요' },
  { min: 3.0, color: '#10B981', label: '무난해요' },
  { min: 0, color: '#64748B', label: '글쎄요' },
] as const

/** 위시리스트(리뷰 없음) 마커 색 */
export const WISHLIST_PIN_COLOR = '#D4D4D8'
export const WISHLIST_GLYPH_COLOR = '#71717A'

export function ratingTier(avg: number): (typeof RATING_TIERS)[number] {
  return RATING_TIERS.find((t) => avg >= t.min) ?? RATING_TIERS[RATING_TIERS.length - 1]
}

/** 평균 평점 → 핀 색. null(리뷰 없음)이면 위시리스트 회색. */
export function ratingColor(avg: number | null): string {
  if (avg === null) return WISHLIST_PIN_COLOR
  return ratingTier(avg).color
}

/** 리뷰 배열의 평균 평점. 리뷰가 없으면 null. */
export function avgRating(reviews: { rating: number }[]): number | null {
  if (reviews.length === 0) return null
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating), 0)
  return sum / reviews.length
}

/** 4.333… → "4.3" 표시용 */
export function formatRating(avg: number): string {
  return (Math.round(avg * 10) / 10).toFixed(1)
}
