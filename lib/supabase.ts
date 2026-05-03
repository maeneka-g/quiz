import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface QuizResponse {
  id: string
  name: string
  love_language: string
  mbti_type: string
  enneagram_type: string
  feedback_style: string
  answers: Record<number, string>
  created_at: string
}
