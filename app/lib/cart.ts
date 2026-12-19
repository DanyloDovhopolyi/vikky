"use client";

import { useSyncExternalStore } from "react";

/**
 * Cart without registration or a backend: lines live in localStorage and
 * every component reads them through `useCart()` (useSyncExternalStore), so
 * the header badge, the look page and /cart always agree, also across tabs.
 */

export type CartLine = {
  /** Stable key: product + variant + size (+ look). */
  id: string;
  section: string;
  category: string;
  slug: string;
  variantId: string;
  /** "XS"…"XL", "ONE" for one-size items, or "custom" (made to measure). */
  size: string;
  qty: number;
  /** Set when the item was added as part of a look. */
  look?: string;
};

const KEY = "vikky-cart-v1";
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as CartLine[]) : [];
    lines = Array.isArray(parsed) ? parsed : [];
  } catch {
    lines = [];
  }
}

function commit(next: CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode or full storage: the cart still works for this visit */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    loaded = false;
    load();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = () => {
  load();
  return lines;
};
const getServerSnapshot = () => EMPTY;

export const lineId = (l: Omit<CartLine, "id" | "qty">) =>
  [l.section, l.category, l.slug, l.variantId, l.size, l.look ?? ""].join("|");

export const cart = {
  add(items: Omit<CartLine, "id" | "qty">[]) {
    load();
    const next = [...lines];
    for (const item of items) {
      const id = lineId(item);
      const i = next.findIndex((l) => l.id === id);
      if (i >= 0) next[i] = { ...next[i], qty: next[i].qty + 1 };
      else next.push({ ...item, id, qty: 1 });
    }
    commit(next);
  },
  setQty(id: string, qty: number) {
    load();
    commit(
      qty <= 0
        ? lines.filter((l) => l.id !== id)
        : lines.map((l) => (l.id === id ? { ...l, qty } : l)),
    );
  },
  remove(id: string) {
    load();
    commit(lines.filter((l) => l.id !== id));
  },
  clear() {
    commit([]);
  },
};

/** Current cart lines; empty during server render and hydration. */
export function useCart() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export const useCartCount = () =>
  useCart().reduce((n, l) => n + l.qty, 0);
