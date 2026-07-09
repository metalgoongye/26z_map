export type Category = 'restaurant' | 'cafe' | 'bar' | 'etc'

export interface Review {
  id: string
  place_id: string
  nickname: string
  rating: number
  comment: string | null
  created_at: string
  updated_at: string
}

export interface Place {
  id: string
  kakao_place_id: string
  name: string
  address: string | null
  lat: number
  lng: number
  category: Category
  kakao_url: string | null
  added_by: string
  created_at: string
  reviews: Review[]
}

/** 리뷰 통계가 계산된 장소. avgRating === null 이면 "가보고 싶은 곳"(위시리스트). */
export interface PlaceWithStats extends Place {
  avgRating: number | null
  reviewCount: number
  isWishlist: boolean
}

export interface NewPlaceInput {
  kakao_place_id: string
  name: string
  address: string | null
  lat: number
  lng: number
  category: Category
  kakao_url: string | null
  added_by: string
}

export interface ReviewInput {
  place_id: string
  nickname: string
  rating: number
  comment: string | null
}
