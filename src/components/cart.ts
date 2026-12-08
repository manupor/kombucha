"use client";
import { useSyncExternalStore } from "react";

let count = 0;
const subs = new Set<() => void>();
export const addToCart = (n = 1) => {
  count += n;
  subs.forEach((f) => f());
};
export const useCart = () =>
  useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => count,
    () => 0,
  );
