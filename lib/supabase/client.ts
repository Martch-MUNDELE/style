import { createBrowserClient } from '@supabase/ssr'
export function createClient() {
  /*
    MDH STYLE SCHEMA CLIENT V1
  */
  const schema =
    process.env.NEXT_PUBLIC_SUPABASE_SCHEMA || 'public'

  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      db: {
        schema
      }
    }
  )
}
