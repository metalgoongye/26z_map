import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** 환경변수가 없으면 null — App에서 셋업 안내 화면을 띄운다. */
export const supabase = url && anonKey ? createClient(url, anonKey) : null
