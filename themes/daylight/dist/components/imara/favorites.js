import { useEffect, useState } from 'react';
let ids = null;
const listeners = new Set();
function emit() {
    listeners.forEach((l) => l());
}
export function seedFavorites(list) {
    if (ids)
        return;
    ids = new Set(list);
    emit();
}
export function isFavorite(productId) {
    return !!(ids === null || ids === void 0 ? void 0 : ids.has(productId));
}
export function favoriteCount() {
    return ids ? ids.size : 0;
}
export function loginUrlFor(path) {
    return `/account/login?redirect=${encodeURIComponent(path)}`;
}
/** Optimistic toggle; rolls back and throws if the server refuses. */
export async function toggleFavorite(productId) {
    if (!ids)
        ids = new Set();
    const next = !ids.has(productId);
    if (next)
        ids.add(productId);
    else
        ids.delete(productId);
    emit();
    try {
        const res = await fetch(next ? '/api/customers/me/favorites' : `/api/customers/me/favorites/${productId}`, {
            method: next ? 'POST' : 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'same-origin',
            body: next ? JSON.stringify({ product_id: productId }) : undefined
        });
        if (!res.ok)
            throw new Error(String(res.status));
        return next;
    }
    catch (e) {
        if (next)
            ids.delete(productId);
        else
            ids.add(productId);
        emit();
        throw e;
    }
}
/** Re-renders the caller whenever the saved set changes. */
export function useFavoritesVersion() {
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
