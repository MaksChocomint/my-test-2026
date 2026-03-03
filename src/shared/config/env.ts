const FALLBACK_BASE_URL = "";

export const MOCKAPI_BASE_URL = (
  process.env.MOCKAPI_BASE_URL || FALLBACK_BASE_URL
).trim();
