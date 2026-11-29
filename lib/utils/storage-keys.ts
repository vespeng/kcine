export const STORAGE_KEYS = {
  settings: 'kcine-settings',
  premiumModeSettings: 'kcine-premium-mode-settings',
  favorites: 'kcine-favorites-store',
  premiumFavorites: 'kcine-premium-favorites-store',
  history: 'kcine-history-store',
  premiumHistory: 'kcine-premium-history-store',
  searchHistory: 'kcine-search-history',
  premiumSearchHistory: 'kcine-premium-search-history',
  searchCache: 'kcine_search_cache',
  popularCache: 'kcine_popular_cache',
  configSyncedAt: 'kcine-config-synced-at',
  subscriptionSyncVersion: 'kcine-subscription-sync-version',
  session: 'kcine-session',
  premiumUnlocked: 'kcine-premium-unlocked',
  legacyUnlocked: 'kcine-unlocked',
  theme: 'theme',
  iptvStore: 'kcine-iptv-store',
  userSourcesPrefix: 'kcine-user-sources-',
} as const;

export const RESET_KEY_PREFIXES = [
  STORAGE_KEYS.settings,
  STORAGE_KEYS.premiumModeSettings,
  STORAGE_KEYS.favorites,
  STORAGE_KEYS.premiumFavorites,
  STORAGE_KEYS.history,
  STORAGE_KEYS.premiumHistory,
  STORAGE_KEYS.searchHistory,
  STORAGE_KEYS.premiumSearchHistory,
  STORAGE_KEYS.searchCache,
  STORAGE_KEYS.popularCache,
  STORAGE_KEYS.configSyncedAt,
  STORAGE_KEYS.subscriptionSyncVersion,
  STORAGE_KEYS.iptvStore,
  STORAGE_KEYS.userSourcesPrefix,
  STORAGE_KEYS.theme,
  'kcine-volume',
  'kcine-muted',
  'kcine-playback-rate',
  'kcine-web-fullscreen-size',
  'kcine_custom_tags_',
] as const;

export function readJson<T>(
  key: string,
  fallback: T,
  isValid?: (value: unknown) => value is T,
): T {
  if (typeof window === 'undefined') return fallback;
  const raw = window.localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    return isValid ? (isValid(parsed) ? parsed : fallback) : (parsed as T);
  } catch {
    return fallback;
  }
}

export function removeKeysByPrefixes(storage: Storage, prefixes: readonly string[]): void {
  const targets: string[] = [];
  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (!key) continue;
    if (prefixes.some(prefix => key === prefix || key.startsWith(prefix))) {
      targets.push(key);
    }
  }
  targets.forEach(key => storage.removeItem(key));
}
