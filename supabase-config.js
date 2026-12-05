/* Public Supabase values (safe in website code). NEVER put the secret / service_role key here. */
window.SupabaseConfig = Object.freeze({
  url: 'https://YOUR-PROJECT-ID.supabase.co',   // Project Settings > API > Project URL
  key: 'YOUR-PUBLISHABLE-OR-ANON-KEY'           // Project Settings > API > publishable (or anon) key
});