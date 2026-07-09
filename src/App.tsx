import { useEffect, useMemo, useRef, useState } from 'react'
import MapView from './components/MapView'
import FilterBar, { type CategoryFilter } from './components/FilterBar'
import ListView from './components/ListView'
import PlaceDetail from './components/PlaceDetail'
import AddPlaceModal from './components/AddPlaceModal'
import NicknameGate from './components/NicknameGate'
import { useNickname } from './hooks/useNickname'
import { usePlaces } from './hooks/usePlaces'
import type { PlaceWithStats } from './types'

const KAKAO_KEY = import.meta.env.VITE_KAKAO_APP_KEY as string | undefined

export default function App() {
  const missing = [
    !KAKAO_KEY && 'VITE_KAKAO_APP_KEY',
    !import.meta.env.VITE_SUPABASE_URL && 'VITE_SUPABASE_URL',
    !import.meta.env.VITE_SUPABASE_ANON_KEY && 'VITE_SUPABASE_ANON_KEY',
  ].filter(Boolean) as string[]

  if (missing.length > 0) return <SetupNotice missing={missing} />
  return <Gate />
}

function SetupNotice({ missing }: { missing: string[] }) {
  return (
    <div className="flex h-dvh items-center justify-center bg-zinc-50 p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h1 className="text-lg font-bold text-zinc-900">환경변수 설정이 필요해요</h1>
        <p className="mt-2 text-sm text-zinc-600">
          프로젝트 루트의 <code className="rounded bg-zinc-100 px-1">.env.local</code> 파일에 아래
          값을 채워주세요. (자세한 방법은 README 참고)
        </p>
        <ul className="mt-3 space-y-1">
          {missing.map((m) => (
            <li key={m} className="rounded-lg bg-rose-50 px-3 py-1.5 font-mono text-xs text-rose-700">
              {m}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Gate() {
  const { nickname, setNickname, clearNickname } = useNickname()
  if (!nickname) return <NicknameGate onPick={setNickname} />
  return <MatzipApp nickname={nickname} onChangeNickname={clearNickname} />
}

function MatzipApp({
  nickname,
  onChangeNickname,
}: {
  nickname: string
  onChangeNickname: () => void
}) {
  const { places, error, refetch, addPlace, upsertReview } = usePlaces()
  const [map, setMap] = useState<kakao.maps.Map | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [listOpen, setListOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [wishlistOnly, setWishlistOnly] = useState(false)

  const filtered = useMemo(() => {
    if (!places) return []
    return places.filter(
      (p) =>
        (category === 'all' || p.category === category) && (!wishlistOnly || p.isWishlist),
    )
  }, [places, category, wishlistOnly])

  const selected = places?.find((p) => p.id === selectedId) ?? null

  // 첫 로드 시 등록된 장소가 모두 보이도록 지도 범위 맞춤 (1회)
  const fittedRef = useRef(false)
  useEffect(() => {
    if (!map || fittedRef.current || !places || places.length === 0) return
    const bounds = new kakao.maps.LatLngBounds()
    places.forEach((p) => bounds.extend(new kakao.maps.LatLng(p.lat, p.lng)))
    map.setBounds(bounds, 80)
    fittedRef.current = true
  }, [map, places])

  // 선택된 장소로 지도 이동
  useEffect(() => {
    if (!map || !selected) return
    map.panTo(new kakao.maps.LatLng(selected.lat, selected.lng))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, selectedId])

  function pickFromList(place: PlaceWithStats) {
    setListOpen(false)
    setSelectedId(place.id)
  }

  function mapCenter() {
    const c = map?.getCenter()
    return c ? { lat: c.getLat(), lng: c.getLng() } : null
  }

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-zinc-100">
      <MapView
        appkey={KAKAO_KEY!}
        places={filtered}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onMapCreate={setMap}
      />

      {/* 상단: 필터 + 닉네임 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start gap-2 p-3 pt-[calc(0.75rem+env(safe-area-inset-top))]">
        <div className="pointer-events-auto min-w-0 flex-1">
          <FilterBar
            category={category}
            onCategory={setCategory}
            wishlistOnly={wishlistOnly}
            onWishlistOnly={setWishlistOnly}
          />
        </div>
        <button
          type="button"
          onClick={() => {
            if (window.confirm(`지금은 "${nickname}"(으)로 접속 중이에요.\n닉네임을 다시 고를까요?`))
              onChangeNickname()
          }}
          className="pointer-events-auto shrink-0 cursor-pointer rounded-full bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 shadow-md hover:bg-zinc-100"
        >
          👤 {nickname}
        </button>
      </div>

      {/* 상태 표시 */}
      {places === null && !error && (
        <div className="absolute top-16 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white px-4 py-1.5 text-sm text-zinc-500 shadow-md">
          불러오는 중…
        </div>
      )}
      {error && (
        <div className="absolute top-16 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-rose-600 px-4 py-1.5 text-sm text-white shadow-md">
          {error}
          <button
            type="button"
            onClick={() => void refetch()}
            className="cursor-pointer rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium hover:bg-white/30"
          >
            재시도
          </button>
        </div>
      )}

      {/* 하단: 목록보기 + 추가 버튼 */}
      <button
        type="button"
        onClick={() => setListOpen(true)}
        className="absolute bottom-[calc(1.5rem+env(safe-area-inset-bottom))] left-1/2 z-10 -translate-x-1/2 cursor-pointer rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white shadow-lg hover:bg-zinc-700"
      >
        ☰ 목록보기
      </button>
      <button
        type="button"
        onClick={() => setAddOpen(true)}
        aria-label="맛집 추가"
        className="absolute right-4 bottom-[calc(1.5rem+env(safe-area-inset-bottom))] z-10 flex size-14 cursor-pointer items-center justify-center rounded-full bg-rose-600 text-white shadow-lg hover:bg-rose-500"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>

      {/* 오버레이 */}
      {selected && (
        <PlaceDetail
          place={selected}
          nickname={nickname}
          onSubmitReview={upsertReview}
          onClose={() => setSelectedId(null)}
        />
      )}
      {listOpen && <ListView places={filtered} onPick={pickFromList} onClose={() => setListOpen(false)} />}
      {addOpen && (
        <AddPlaceModal
          nickname={nickname}
          mapCenter={mapCenter()}
          onAdd={addPlace}
          onDone={(placeId, duplicated) => {
            setAddOpen(false)
            setSelectedId(placeId)
            if (duplicated) setWishlistOnly(false)
          }}
          onClose={() => setAddOpen(false)}
        />
      )}
    </div>
  )
}
