import { useState } from 'react'

const STORAGE_KEY = 'matzip:nickname'

export function useNickname() {
  const [nickname, setNicknameState] = useState<string | null>(
    () => localStorage.getItem(STORAGE_KEY),
  )

  function setNickname(name: string) {
    const trimmed = name.trim()
    if (!trimmed) return
    localStorage.setItem(STORAGE_KEY, trimmed)
    setNicknameState(trimmed)
  }

  function clearNickname() {
    localStorage.removeItem(STORAGE_KEY)
    setNicknameState(null)
  }

  return { nickname, setNickname, clearNickname }
}
