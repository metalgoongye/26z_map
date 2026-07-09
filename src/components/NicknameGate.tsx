import { useState } from 'react'
import { NICKNAMES } from '../lib/categories'

interface Props {
  onPick: (nickname: string) => void
}

export default function NicknameGate({ onPick }: Props) {
  const [custom, setCustom] = useState('')

  return (
    <div className="flex h-dvh items-center justify-center bg-zinc-50 p-6">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <h1 className="text-xl font-bold text-zinc-900">우리 맛집 지도 🍴</h1>
        <p className="mt-1 text-sm text-zinc-500">누구세요? 별점·코멘트에 이 이름이 표시돼요.</p>

        <div className="mt-5 grid grid-cols-2 gap-2">
          {NICKNAMES.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => onPick(name)}
              className="cursor-pointer rounded-xl border border-zinc-200 py-3 font-medium text-zinc-800 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white"
            >
              {name}
            </button>
          ))}
        </div>

        <form
          className="mt-4 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            if (custom.trim()) onPick(custom)
          }}
        >
          <input
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            maxLength={10}
            placeholder="직접 입력"
            className="min-w-0 flex-1 rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
          />
          <button
            type="submit"
            disabled={!custom.trim()}
            className="cursor-pointer rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
          >
            시작
          </button>
        </form>
      </div>
    </div>
  )
}
