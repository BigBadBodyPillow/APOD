// const API_KEY = "DEMO_KEY";
const API_KEY = import.meta.env.VITE_API_KEY || "DEMO_KEY";

const BASE = "https://api.nasa.gov/planetary/apod/";
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
const CACHE_KEY = "apod_cache";

function generateCacheKey(params) {
  // Create a unique cache key based on the params
  const sortedParams = Object.entries(params)
    .sort()
    .map(([key, value]) => `${key}=${value}`)
    .join("&");
  return sortedParams || "default";
}

// cached
function getCachedAPOD(params) {
  try {
    const cacheData = localStorage.getItem(CACHE_KEY);

    if (!cacheData) return null;

    const cache = JSON.parse(cacheData);
    const cacheKey = generateCacheKey(params);
    const cached = cache[cacheKey];

    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      console.log("Using cached APOD data");
      return cached.data;
    }
  } catch (err) {
    console.error("Error reading cache:", err);
  }
  return null;
}

function setCachedAPOD(params, data) {
  try {
    let cache = {};
    const cacheData = localStorage.getItem(CACHE_KEY);

    if (cacheData) {
      cache = JSON.parse(cacheData);
    }

    const cacheKey = generateCacheKey(params);
    cache[cacheKey] = {
      data,
      timestamp: Date.now(),
    };

    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch (err) {
    console.error("Error writing cache:", err);
  }
}

export async function fetchAPOD(params = {}) {
  // check cache
  const cached = getCachedAPOD(params);

  if (cached) return cached;

  const url = new URL(BASE);

  url.searchParams.set("api_key", API_KEY);

  Object.entries(params).forEach(([key, value]) => {
    if (value != null) url.searchParams.set(key, value);
  });

  const res = await fetch(url.toString());

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`fetch failed: ${res.status} ${text}`);
  }
  const data = await res.json();

  // cache the  response
  setCachedAPOD(params, data);

  return data;
}

// export default fetchAPOD;
