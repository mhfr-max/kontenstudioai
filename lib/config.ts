import { createClient } from '@supabase/supabase-js'

let _configCache: Record<string, string> | null = null
let _configCacheTime = 0
const CACHE_TTL_MS = 60_000 // 1 minute

function getSupabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

/** Get all config values from DB, cached for 1 minute. */
export async function getAllConfig(): Promise<Record<string, string>> {
  const now = Date.now()
  if (_configCache && now - _configCacheTime < CACHE_TTL_MS) {
    return _configCache
  }

  try {
    const supabase = getSupabase()
    const { data } = await supabase.from('config').select('key, value')
    const config: Record<string, string> = {}
    for (const row of data ?? []) {
      config[row.key] = row.value
    }
    _configCache = config
    _configCacheTime = now
    return config
  } catch {
    return _configCache ?? {}
  }
}

/** Get a single config value with env var fallback. */
export async function getConfigValue(
  key: string,
  envFallback?: string
): Promise<string> {
  const config = await getAllConfig()
  return config[key] || envFallback || ''
}
