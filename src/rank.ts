/** Every location's users in rank order, published by committers.top and rebuilt about once a day. */
const RANKS_URL = 'https://committers.top/rank_only.json';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;

type Ranks = Record<string, { user?: string[] }>;

let cache: { ranks: Ranks; fetchedAt: number } | null = null;
let pending: Promise<Ranks> | null = null;

/**
 * Returns the ordinal suffix for a given number.
 * @param n - The number to get the suffix for.
 */
function getOrdinalSuffix(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

async function fetchRanks(): Promise<Ranks> {
  const response = await fetch(RANKS_URL);
  if (!response.ok) throw new Error(`${RANKS_URL} returned ${response.status}`);
  const ranks = (await response.json()) as Ranks;
  cache = { ranks, fetchedAt: Date.now() };
  return ranks;
}

/**
 * The file is ~1.7 MB, so it is fetched at most once per CACHE_TTL_MS, by one request at a time.
 * If a refresh fails, the last good copy is used.
 */
async function getRanks(): Promise<Ranks> {
  if (cache && Date.now() - cache.fetchedAt < CACHE_TTL_MS) return cache.ranks;
  pending ??= fetchRanks().finally(() => {
    pending = null;
  });
  try {
    return await pending;
  } catch (error) {
    if (cache) return cache.ranks;
    throw error;
  }
}

/**
 * Fetches the ordinal rank of a GitHub user in a specific country.
 * @param username - GitHub username.
 * @param country - Country name, as in committers.top URLs (e.g. `egypt`).
 */
export async function getOrdinalRank(username: string, country: string) {
  try {
    const users = (await getRanks())[country.toLowerCase()]?.user;
    if (!users) return null;

    const login = username.toLowerCase();
    const index = users.findIndex((u) => u.toLowerCase() === login);
    return index === -1 ? null : getOrdinalSuffix(index + 1);
  } catch (error) {
    console.error('Error fetching rank:', error);
    return null;
  }
}
