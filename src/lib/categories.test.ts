import { describe, expect, it } from 'vitest'
import { suggestCategory } from './categories'

describe('suggestCategory', () => {
  it('CE7 → 카페', () => {
    expect(suggestCategory('CE7', '음식점 > 카페 > 커피전문점')).toBe('cafe')
  })
  it('FD6 + 술집 키워드 → 술집', () => {
    expect(suggestCategory('FD6', '음식점 > 술집 > 호프,요리주점')).toBe('bar')
    expect(suggestCategory('FD6', '음식점 > 술집 > 실내포장마차')).toBe('bar')
    expect(suggestCategory('FD6', '음식점 > 일식 > 이자카야')).toBe('bar')
    expect(suggestCategory('FD6', '음식점 > 양식 > 와인바')).toBe('bar')
  })
  it('FD6 일반 음식점 → 식당', () => {
    expect(suggestCategory('FD6', '음식점 > 한식 > 국밥')).toBe('restaurant')
    expect(suggestCategory('FD6', '음식점 > 일식 > 초밥,롤')).toBe('restaurant')
  })
  it('"바다" "바베큐"는 술집으로 오인하지 않는다', () => {
    expect(suggestCategory('FD6', '음식점 > 한식 > 해물,생선 > 바다마을')).toBe('restaurant')
    expect(suggestCategory('FD6', '음식점 > 양식 > 바베큐')).toBe('restaurant')
  })
  it('그 외 코드 → 기타', () => {
    expect(suggestCategory('', '편의점')).toBe('etc')
    expect(suggestCategory('CS2', '편의점')).toBe('etc')
  })
})
