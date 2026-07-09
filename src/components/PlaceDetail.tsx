import RatingStars from './RatingStars'
import ReviewForm from './ReviewForm'
import { categoryLabel, CATEGORIES } from '../lib/categories'
import { formatRating, ratingColor, ratingTier } from '../lib/rating'
import type { PlaceWithStats, ReviewInput } from '../types'

interface Props {
  place: PlaceWithStats
  nickname: string
  onSubmitReview: (input: ReviewInput) => Promise<void>
  onClose: () => void
}

export default function PlaceDetail({ place, nickname, onSubmitReview, onClose }: Props) {
  const emoji = CATEGORIES.find((c) => c.id === place.category)?.emoji ?? '⭐'
  const sortedReviews = [...place.reviews].sort(
    (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
  )

  return (
    <div className="absolute inset-x-0 bottom-0 z-20 flex max-h-[70dvh] flex-col rounded-t-2xl bg-white shadow-2xl md:inset-x-auto md:top-4 md:bottom-4 md:left-4 md:w-96 md:max-h-none md:rounded-2xl">
      {/* 헤더 */}
      <div className="flex items-start justify-between gap-2 border-b border-zinc-100 p-4 pb-3">
        <div className="min-w-0">
          <div className="text-xs font-medium text-zinc-400">
            {emoji} {categoryLabel(place.category)} · {place.added_by} 추가
          </div>
          <h2 className="mt-0.5 truncate text-lg font-bold text-zinc-900">{place.name}</h2>
          {place.address && <p className="mt-0.5 text-xs text-zinc-500">{place.address}</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="닫기"
          className="shrink-0 cursor-pointer rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        {/* 평점 요약 */}
        <div className="flex items-center gap-2">
          {place.avgRating !== null ? (
            <>
              <span className="text-2xl font-bold text-zinc-900">{formatRating(place.avgRating)}</span>
              <RatingStars value={place.avgRating} size={20} />
              <span
                className="rounded-full px-2 py-0.5 text-xs font-bold text-white"
                style={{ backgroundColor: ratingColor(place.avgRating) }}
              >
                {ratingTier(place.avgRating).label}
              </span>
              <span className="text-xs text-zinc-400">리뷰 {place.reviewCount}</span>
            </>
          ) : (
            <span className="rounded-full bg-zinc-200 px-2.5 py-1 text-xs font-bold text-zinc-600">
              ☆ 가보고 싶은 곳 — 첫 별점을 남겨보세요!
            </span>
          )}
        </div>

        {place.kakao_url && (
          <a
            href={place.kakao_url}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-xs font-medium text-blue-600 hover:underline"
          >
            카카오맵에서 보기 ↗
          </a>
        )}

        {/* 리뷰 목록 */}
        {sortedReviews.length > 0 && (
          <ul className="mt-4 space-y-3">
            {sortedReviews.map((r) => (
              <li key={r.id} className="rounded-xl border border-zinc-100 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-zinc-800">
                    {r.nickname}
                    {r.nickname === nickname && <span className="ml-1 text-xs text-zinc-400">(나)</span>}
                  </span>
                  <span className="flex items-center gap-1">
                    <RatingStars value={Number(r.rating)} size={14} />
                    <span className="text-xs font-bold text-amber-600">{Number(r.rating).toFixed(1)}</span>
                  </span>
                </div>
                {r.comment && <p className="mt-1 text-sm text-zinc-600">{r.comment}</p>}
                <p className="mt-1 text-[11px] text-zinc-400">
                  {new Date(r.updated_at).toLocaleDateString('ko-KR')}
                </p>
              </li>
            ))}
          </ul>
        )}

        {/* 내 리뷰 작성/수정 */}
        <div className="mt-4">
          <ReviewForm
            key={place.id + nickname}
            place={place}
            nickname={nickname}
            onSubmit={onSubmitReview}
          />
        </div>
      </div>
    </div>
  )
}
