// lib/strapi.ts
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export async function getStrapiData(endpoint: string, token?: string) {
  const res = await fetch(`${STRAPI_URL}/api/${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    next: { revalidate: 60 }, // ISR — revalidate every 60s
  });

  if (!res.ok) throw new Error(`Strapi error: ${res.status}`);
  return res.json();
}