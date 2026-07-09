import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabase'
import { avgRating } from '../lib/rating'
import type { NewPlaceInput, Place, PlaceWithStats, ReviewInput } from '../types'

function withStats(place: Place): PlaceWithStats {
  const avg = avgRating(place.reviews)
  return {
    ...place,
    avgRating: avg,
    reviewCount: place.reviews.length,
    isWishlist: avg === null,
  }
}

export type AddPlaceResult =
  | { status: 'added'; placeId: string }
  | { status: 'duplicate'; placeId: string | null }

export function usePlaces() {
  const [places, setPlaces] = useState<PlaceWithStats[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const placesRef = useRef<PlaceWithStats[] | null>(null)
  placesRef.current = places

  const refetch = useCallback(async (): Promise<PlaceWithStats[]> => {
    if (!supabase) return []
    const { data, error: err } = await supabase
      .from('places')
      .select('*, reviews(*)')
      .order('created_at', { ascending: false })
    if (err) {
      setError('데이터를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.')
      return placesRef.current ?? []
    }
    setError(null)
    const next = (data as Place[]).map(withStats)
    setPlaces(next)
    return next
  }, [])

  useEffect(() => {
    void refetch()
  }, [refetch])

  /** 장소 추가. 이미 등록된 곳(kakao_place_id 중복)이면 duplicate + 기존 id 반환. */
  const addPlace = useCallback(
    async (input: NewPlaceInput): Promise<AddPlaceResult> => {
      if (!supabase) throw new Error('Supabase가 설정되지 않았어요.')
      const { data, error: err } = await supabase
        .from('places')
        .insert(input)
        .select('id')
        .single()
      if (err) {
        if (err.code === '23505') {
          const fresh = await refetch()
          const existing = fresh.find((p) => p.kakao_place_id === input.kakao_place_id)
          return { status: 'duplicate', placeId: existing?.id ?? null }
        }
        throw new Error('장소 등록에 실패했어요. 잠시 후 다시 시도해 주세요.')
      }
      await refetch()
      return { status: 'added', placeId: data.id as string }
    },
    [refetch],
  )

  /** 리뷰 등록/수정 (닉네임당 장소별 1개, upsert) */
  const upsertReview = useCallback(
    async (input: ReviewInput): Promise<void> => {
      if (!supabase) throw new Error('Supabase가 설정되지 않았어요.')
      const { error: err } = await supabase
        .from('reviews')
        .upsert(input, { onConflict: 'place_id,nickname' })
      if (err) throw new Error('리뷰 저장에 실패했어요. 잠시 후 다시 시도해 주세요.')
      await refetch()
    },
    [refetch],
  )

  return { places, error, refetch, addPlace, upsertReview }
}
