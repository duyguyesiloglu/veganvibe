import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vsxnzsseifxquamgljfz.supabase.co' 

const supabaseAnonKey = 'sb_publishable_VlVey1ZhPLdfNiYrZIdMwQ_jhOMhLg4' 

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

