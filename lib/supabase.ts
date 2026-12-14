import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://exchogzdzqtrkrspdfdz.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_k99G25p_clvm2jvlT_e9AA_uZQmQ3t2";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);