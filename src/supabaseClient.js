import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://toyyzdcxkainioyvjopj.supabase.co'
const supabaseKey = 'sb_publishable_O9C56_3cIDM80HWyvVw75A_8i6qQxpP'

export const supabase = createClient(supabaseUrl, supabaseKey)