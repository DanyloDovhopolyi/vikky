"use client";

import { useSyncExternalStore } from "react";

/**
 * How the visitor wants to buy, and her measurements. Same pattern as the
 * cart: localStorage, read through useSyncExternalStore, synced across tabs.
 *
 *   all    – just browsing: everything, with both labels (default);
 *   ready  – «Хочу вже зараз»: only what is in stock;
 *   custom – «Хочу ідеально по фігурі»: everything, sewn to her measurements.
 */

export type BuyMode = "all" | "ready" | "custom";

export const BUY_MODES: { value: BuyMode; label: string }[] = [
  { value: "all", label: "Усі речі" },
  { value: "ready", label: "В наявності" },
  { value: "custom", label: "Пошиття по фігурі" },
];

export type Measurements = {
  chest: string;
  waist: string;
  hips: string;
  height: string;
  note: string;
};

export const EMPTY_MEASUREMENTS: Measurements = {
  chest: "",
  waist: "",
  hips: "",
  height: "",
  note: "",
};

/** The four numbers the atelier needs; the note is optional. */
export const MEASUREMENT_FIELDS: {
  key: Exclude<keyof Measurements, "note">;
  label: string;
  min: number;
  max: number;
}[] = [
  { key: "chest", label: "Обхват грудей", min: 60, max: 160 },
  { key: "waist", label: "Обхват талії", min: 40, max: 150 },
  { key: "hips", label: "Обхват стегон", min: 60, max: 170 },
  { key: "height", label: "Зріст", min: 120, max: 210 },
];

export const measurementsComplete = (m: Measurements) =>
  MEASUREMENT_FIELDS.every(({ key, min, max }) => {
    const n = Number(m[key]);
    return m[key] !== "" && n >= min && n <= max;
  });

/** «груди 92, талія 74, стегна 100, зріст 165» for messages and the cart. */
export const measurementsText = (m: Measurements) =>
  [
    `груди ${m.chest}`,
    `талія ${m.waist}`,
    `стегна ${m.hips}`,
    `зріст ${m.height}`,
  ].join(", ") + (m.note.trim() ? `; побажання: ${m.note.trim()}` : "");

/* ── tiny localStorage store ── */

function createStore<T>(key: string, fallback: T, valid: (v: unknown) => v is T) {
  let value = fallback;
  let loaded = false;
  const listeners = new Set<() => void>();

  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = window.localStorage.getItem(key);
      const parsed: unknown = raw ? JSON.parse(raw) : null;
      if (valid(parsed)) value = parsed;
    } catch {
      /* keep the fallback */
    }
  };

  const set = (next: T) => {
    value = next;
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* private mode: works for this visit */
    }
    listeners.forEach((l) => l());
  };

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key !== key) return;
      loaded = false;
      load();
      listener();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  };

  const get = () => {
    load();
    return value;
  };

  const use = () => useSyncExternalStore(subscribe, get, () => fallback);

  return { get, set, use };
}

const modeStore = createStore<BuyMode>(
  "vikky-buy-mode-v1",
  "all",
  (v): v is BuyMode => v === "all" || v === "ready" || v === "custom",
);

const measureStore = createStore<Measurements>(
  "vikky-measurements-v1",
  EMPTY_MEASUREMENTS,
  (v): v is Measurements =>
    typeof v === "object" &&
    v !== null &&
    ["chest", "waist", "hips", "height", "note"].every(
      (k) => typeof (v as Record<string, unknown>)[k] === "string",
    ),
);

export const setBuyMode = modeStore.set;
export const useBuyMode = modeStore.use;

export const setMeasurements = measureStore.set;
export const getMeasurements = measureStore.get;
export const useMeasurements = measureStore.use;
