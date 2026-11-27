const SUPABASE_URL =
  "https://ntdtscvzxlkayuipuhbs.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_LcT_qWRbBXSrJ55w9y7nqg_7zUUUrEb";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);