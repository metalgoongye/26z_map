import type { Category } from '../types'

export const CATEGORIES: { id: Category; label: string; emoji: string }[] = [
  { id: 'restaurant', label: '식당', emoji: '🍴' },
  { id: 'cafe', label: '카페', emoji: '☕' },
  { id: 'bar', label: '술집', emoji: '🍺' },
  { id: 'etc', label: '기타', emoji: '⭐' },
]

export function categoryLabel(id: Category): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? '기타'
}

/**
 * 친구 명단 — 여기에 실제 닉네임을 적어두면 첫 접속 시 버튼으로 고를 수 있다.
 * (자유 입력도 가능하지만, 오타로 리뷰가 갈라지는 걸 막으려면 명단 사용 권장)
 */
export const NICKNAMES: string[] = ['친구1', '친구2', '친구3', '친구4', '친구5']

const BAR_KEYWORDS = /술집|호프|포차|포장마차|바(?![다베])|이자카야|주점|와인|맥주|펍|칵테일/

/**
 * 카카오 장소 검색 결과 → 카테고리 자동 제안.
 * category_group_code: CE7=카페, FD6=음식점
 * category_name 예: "음식점 > 술집 > 호프,요리주점"
 */
export function suggestCategory(categoryGroupCode: string, categoryName: string): Category {
  if (categoryGroupCode === 'CE7') return 'cafe'
  if (categoryGroupCode === 'FD6') {
    return BAR_KEYWORDS.test(categoryName) ? 'bar' : 'restaurant'
  }
  return 'etc'
}
