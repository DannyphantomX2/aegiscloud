// Vercel sets this variable on its servers; locally we fall back to localhost
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = host ? `https://${host}` : "http://localhost:3000";
