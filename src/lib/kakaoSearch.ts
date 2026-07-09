/** 카카오 키워드 장소 검색 결과 (services.Places) */
export interface KakaoPlaceResult {
  id: string
  place_name: string
  address_name: string
  road_address_name: string
  category_group_code: string
  category_name: string
  place_url: string
  x: string // 경도(lng)
  y: string // 위도(lat)
}

/**
 * kakao.maps.services.Places 키워드 검색을 Promise로 감싼 것.
 * SDK 로드 완료(useKakaoLoader) 후에만 호출할 것.
 * center를 주면 그 좌표 근처 결과가 먼저 나온다.
 */
export function keywordSearch(
  query: string,
  center?: { lat: number; lng: number },
): Promise<KakaoPlaceResult[]> {
  return new Promise((resolve, reject) => {
    if (!window.kakao?.maps?.services) {
      reject(new Error('지도 SDK가 아직 준비되지 않았어요.'))
      return
    }
    const places = new kakao.maps.services.Places()
    const options = center
      ? { location: new kakao.maps.LatLng(center.lat, center.lng) }
      : undefined
    places.keywordSearch(
      query,
      (data, status) => {
        if (status === kakao.maps.services.Status.OK) {
          resolve(data as unknown as KakaoPlaceResult[])
        } else if (status === kakao.maps.services.Status.ZERO_RESULT) {
          resolve([])
        } else {
          reject(new Error('장소 검색에 실패했어요. 잠시 후 다시 시도해 주세요.'))
        }
      },
      options,
    )
  })
}
