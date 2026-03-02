import { client, hasSanityConfig } from "./client";

export async function safeFetch<T>(query: string, fallback: T): Promise<T> {
  if (!hasSanityConfig) {
    return fallback;
  }
  try {
    const result = await client.fetch<T>(query);
    return (result ?? fallback) as T;
  } catch {
    return fallback;
  }
}
