import { useState } from 'react'
import RatingStars from './RatingStars'
import type { PlaceWithStats, ReviewInput } from '../types'

interface Props {
  place: PlaceWithStats
  nickname: string
  onSubmit: (input: ReviewInput) => Promise<void>
}

export default function ReviewForm({ place, nickname, onSubmit }: Props) {
  const myReview = place.reviews.find((r) => r.nickname === nickname)
  const [rating, setRating] = useState<number>(myReview ? Number(myReview.rating) : 0)
  const [comment, setComment] = useState(myReview?.comment ?? '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (rating < 0.5) return
    setSaving(true)
    setError(null)
    try {
      await onSubmit({
        place_id: place.id,
        nickname,
        rating,
        comment: comment.trim() || null,
      })
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch (err) {
      setError(err instanceof Error ? err.message : '저장에 실패했어요.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl bg-zinc-50 p-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-zinc-800">
          {myReview ? '내 별점 수정' : '별점 남기기'}
        </span>
        <span className="flex items-center gap-1.5">
          <RatingStars value={rating} onChange={setRating} size={22} />
          <span className="w-7 text-right text-sm font-bold text-amber-600">
            {rating > 0 ? rating.toFixed(1) : '-'}
          </span>
        </span>
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="한 줄 코멘트 (선택)"
        rows={2}
        className="mt-2 w-full resize-none rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:border-zinc-900"
      />
      {error && <p className="mt-1 text-xs text-rose-600">{error}</p>}
      <button
        type="submit"
        disabled={rating < 0.5 || saving}
        className="mt-2 w-full cursor-pointer rounded-lg bg-zinc-900 py-2 text-sm font-medium text-white disabled:opacity-40"
      >
        {saving ? '저장 중…' : saved ? '저장 완료 ✓' : myReview ? '수정' : '등록'}
      </button>
    </form>
  )
}
