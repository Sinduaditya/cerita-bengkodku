import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type MenfesData = {
  id?: string

  nama_lengkap: string
  nama_panggung: string
  role: 'DS' | 'DEV'

  pesan_bengkod: string
  kesan_bengkod: string
  cerita_bengkod: string

  created_at?: string
}


