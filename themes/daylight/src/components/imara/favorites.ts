import { useEffect, useState } from 'react';

/**
 * Client-side store for the signed-in customer's saved product ids.
 *
 * Seeded once per page by the header heart (pages/all/FavoritesLink), which
 * receives the ids from the page's GraphQL query. Only touched in effects and
 * event handlers, so nothing is shared between server requests.
 */
type Listener = () => void;

let ids: Set<number> | null = null;
const listeners = new Set<Listener>();

function emit(): void {
  listeners.forEach((l) => l());
}

export function seedFavorites(list: number[]): void {
  if (ids) return;
  ids = new Set(list);
  emit();
}

export function isFavorite(productId: number): boolean {
  return !!ids?.has(productId);
}

export function favoriteCount(): number {
  return ids ? ids.size : 0;
}

export function loginUrlFor(path: string): string {
  return `/account/login?redirect=${encodeURIComponent(path)}`;
}

/** Optimistic toggle; rolls back and throws if the server refuses. */
export async function toggleFavorite(productId: number): Promise<boolean> {
  if (!ids) ids = new Set();
  const next = !ids.has(productId);
  if (next) ids.add(productId);
  else ids.delete(productId);
  emit();
  try {
    const res = await fetch(
      next ? '/api/customers/me/favorites' : `/api/customers/me/favorites/${productId}`,
      {
        method: next ? 'POST' : 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: next ? JSON.stringify({ product_id: productId }) : undefined
      }
    );
    if (!res.ok) throw new Error(String(res.status));
    return next;
  } catch (e) {
    if (next) ids.delete(productId);
    else ids.add(productId);
    emit();
    throw e;
  }
}

/** Re-renders the caller whenever the saved set changes. */
export function useFavoritesVersion(): number {
  const [v, setV] = useState(0);
  useEffect(() => {
    const l = () => setV((n) => n + 1);
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  }, []);
  return v;
}
