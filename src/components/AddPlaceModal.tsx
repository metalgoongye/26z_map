import { useState } from 'react'
import { keywordSearch, type KakaoPlaceResult } from '../lib/kakaoSearch'
import { CATEGORIES, suggestCategory } from '../lib/categories'
import type { AddPlaceResult } from '../hooks/usePlaces'
import type { Category, NewPlaceInput } from '../types'

interface Props {
  nickname: string
  /** 검색 결과를 지도 중심 근처 우선으로 정렬하기 위한 현재 지도 중심 */
  mapCenter: { lat: number; lng: number } | null
  onAdd: (input: NewPlaceInput) => Promise<AddPlaceResult>
  /** 등록(또는 중복 발견) 후 해당 장소로 이동·선택 */
  onDone: (placeId: string, duplicated: boolean) => void
  onClose: () => void
}

export default function AddPlaceModal({ nickname, mapCenter, onAdd, onDone, onClose }: Props) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<KakaoPlaceResult[] | null>(null)
  const [searching, setSearching] = useState(false)
  const [picked, setPicked] = useState<KakaoPlaceResult | null>(null)
  const [category, setCategory] = useState<Category>('restaurant')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (!query.trim()) return
    setSearching(true)
    setMessage(null)
    try {
      const data = await keywordSearch(query.trim(), mapCenter ?? undefined)
      setResults(data)
    } catch (err) {
      setMessage(err instanceof Error ? err.message : '검색에 실패했어요.')
    } finally {
      setSearching(false)
    }
  }

  function pick(r: KakaoPlaceResult) {
    setPicked(r)
    setCategory(suggestCategory(r.category_group_code, r.category_name))
    setMessage(null)
  }

  async function handleAdd() {
    if (!picked) return
    setSaving(true)
    setMessage(null)
    try {
      const result = await onAdd({
        kakao_place_id: picked.id,
        name: picked.place_name,
        address: picked.road_address_name || picked.address_name || null,
        lat: Number(picked.y),
        lng: Number(picked.x),
        category,
        kakao_url: picked.place_url || null,
        added_by: nickname,
      })
      if (result.status === 'duplicate') {
        if (result.placeId) {
          setMessage('이미 등록된 곳이에요! 그 장소로 이동할게요.')
          setTimeout(() => onDone(result.placeId!, true), 800)
        } else {
          setMessage('이미 등록된 곳이에요!')
        }
      } else {
        onDone(result.placeId, false)
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : '등록에 실패했어요.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="absolute inset-0 z-30 flex items-end justify-center bg-black/30 md:items-center">
      <div className="flex max-h-[85dvh] w-full flex-col rounded-t-2xl bg-white shadow-2xl md:max-h-[70vh] md:w-[28rem] md:rounded-2xl">
        <div className="flex items-center justify-between border-b border-zinc-100 p-4 pb-3">
          <h2 className="text-lg font-bold text-zinc-900">
            {picked ? '카테고리 확인' : '맛집 추가'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="cursor-pointer rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          {!picked ? (
            <>
              <form onSubmit={handleSearch} className="flex gap-2">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="가게 이름으로 검색 (예: 을지로 김밥집)"
                  autoFocus
                  className="min-w-0 flex-1 rounded-xl border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-zinc-900"
                />
                <button
                  type="submit"
                  disabled={!query.trim() || searching}
                  className="cursor-pointer rounded-xl bg-zinc-900 px-4 text-sm font-medium text-white disabled:opacity-40"
                >
                  {searching ? '…' : '검색'}
                </button>
              </form>

              {results !== null && results.length === 0 && (
                <p className="mt-6 text-center text-sm text-zinc-400">검색 결과가 없어요.</p>
              )}
              {results && results.length > 0 && (
                <ul className="mt-3 divide-y divide-zinc-100">
                  {results.map((r) => (
                    <li key={r.id}>
                      <button
                        type="button"
                        onClick={() => pick(r)}
                        className="w-full cursor-pointer rounded-lg p-3 text-left hover:bg-zinc-50"
                      >
                        <div className="font-medium text-zinc-900">{r.place_name}</div>
                        <div className="mt-0.5 text-xs text-zinc-500">
                          {r.road_address_name || r.address_name}
                        </div>
                        <div className="mt-0.5 text-[11px] text-zinc-400">
                          {r.category_name.split('>').pop()?.trim()}
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <>
              <div className="rounded-xl bg-zinc-50 p-3">
                <div className="font-semibold text-zinc-900">{picked.place_name}</div>
                <div className="mt-0.5 text-xs text-zinc-500">
                  {picked.road_address_name || picked.address_name}
                </div>
              </div>

              <p className="mt-4 text-sm font-medium text-zinc-700">어떤 곳인가요?</p>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCategory(c.id)}
                    className={`cursor-pointer rounded-xl border py-2.5 text-sm font-medium transition-colors ${
                      category === c.id
                        ? 'border-zinc-900 bg-zinc-900 text-white'
                        : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50'
                    }`}
                  >
                    <span className="block text-base">{c.emoji}</span>
                    {c.label}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex gap-2">
                <button
                  type="button"
                  onClick={() => setPicked(null)}
                  className="cursor-pointer rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                >
                  ← 다시 검색
                </button>
                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={saving}
                  className="flex-1 cursor-pointer rounded-xl bg-zinc-900 py-2.5 text-sm font-medium text-white disabled:opacity-40"
                >
                  {saving ? '등록 중…' : '이 장소 등록'}
                </button>
              </div>
            </>
          )}

          {message && <p className="mt-3 text-center text-sm font-medium text-rose-600">{message}</p>}
        </div>
      </div>
    </div>
  )
}
