import { Map, CustomOverlayMap, useKakaoLoader } from 'react-kakao-maps-sdk'
import PlaceMarker from './PlaceMarker'
import type { PlaceWithStats } from '../types'

const DEFAULT_CENTER = { lat: 37.5665, lng: 126.978 } // 서울시청

interface Props {
  appkey: string
  places: PlaceWithStats[]
  selectedId: string | null
  onSelect: (id: string | null) => void
  onMapCreate: (map: kakao.maps.Map) => void
}

export default function MapView({ appkey, places, selectedId, onSelect, onMapCreate }: Props) {
  const [loading, error] = useKakaoLoader({ appkey, libraries: ['services'] })

  if (error) {
    return (
      <div className="flex h-full items-center justify-center bg-zinc-100 p-6 text-center text-sm text-zinc-600">
        지도를 불러오지 못했어요.
        <br />
        카카오 개발자 콘솔에서 JavaScript 키와 현재 도메인 등록,
        <br />
        "카카오맵" 제품 활성화를 확인해 주세요.
      </div>
    )
  }
  if (loading) {
    return (
      <div className="flex h-full items-center justify-center bg-zinc-100 text-sm text-zinc-500">
        지도 불러오는 중…
      </div>
    )
  }

  return (
    <Map
      center={DEFAULT_CENTER}
      level={7}
      className="h-full w-full"
      onCreate={onMapCreate}
      onClick={() => onSelect(null)}
    >
      {places.map((p) => (
        <CustomOverlayMap
          key={p.id}
          position={{ lat: p.lat, lng: p.lng }}
          yAnchor={1}
          zIndex={p.id === selectedId ? 10 : 1}
          clickable
        >
          <PlaceMarker
            category={p.category}
            avgRating={p.avgRating}
            selected={p.id === selectedId}
            onClick={() => onSelect(p.id)}
          />
        </CustomOverlayMap>
      ))}
    </Map>
  )
}
