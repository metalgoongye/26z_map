import { describe, expect, it } from 'vitest'
import { avgRating, formatRating, ratingColor, ratingTier, WISHLIST_PIN_COLOR } from './rating'

describe('ratingColor', () => {
  it('리뷰 없음(null) → 위시리스트 회색', () => {
    expect(ratingColor(null)).toBe(WISHLIST_PIN_COLOR)
  })
  it('티어 경계값이 정확하다', () => {
    expect(ratingColor(5.0)).toBe('#E11D48')
    expect(ratingColor(4.5)).toBe('#E11D48')
    expect(ratingColor(4.4)).toBe('#F97316')
    expect(ratingColor(4.0)).toBe('#F97316')
    expect(ratingColor(3.9)).toBe('#F59E0B')
    expect(ratingColor(3.5)).toBe('#F59E0B')
    expect(ratingColor(3.4)).toBe('#10B981')
    expect(ratingColor(3.0)).toBe('#10B981')
    expect(ratingColor(2.9)).toBe('#64748B')
    expect(ratingColor(0.5)).toBe('#64748B')
  })
})

describe('ratingTier', () => {
  it('라벨이 티어에 맞게 나온다', () => {
    expect(ratingTier(4.75).label).toBe('인생맛집')
    expect(ratingTier(3.2).label).toBe('무난해요')
  })
})

describe('avgRating', () => {
  it('빈 배열 → null (위시리스트)', () => {
    expect(avgRating([])).toBeNull()
  })
  it('평균을 계산한다', () => {
    expect(avgRating([{ rating: 5 }, { rating: 4.5 }])).toBe(4.75)
  })
  it('DB에서 문자열로 와도 숫자로 계산한다', () => {
    expect(avgRating([{ rating: '4.0' as unknown as number }, { rating: '3.0' as unknown as number }])).toBe(3.5)
  })
})

describe('formatRating', () => {
  it('소수 첫째 자리로 반올림', () => {
    expect(formatRating(4.333333)).toBe('4.3')
    expect(formatRating(4.75)).toBe('4.8')
    expect(formatRating(4)).toBe('4.0')
  })
})
