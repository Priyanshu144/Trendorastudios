import { useEffect, useState } from "react";

const KEY = "trendora_admin_mode";

export function enableAdminMode() {
  sessionStorage.setItem(KEY, "1");
  window.dispatchEvent(new Event("trendora-admin-change"));
}

export function disableAdminMode() {
  sessionStorage.removeItem(KEY);
  window.dispatchEvent(new Event("trendora-admin-change"));
}

export function isAdminMode() {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(KEY) === "1";
}

export function useAdminMode() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const sync = () => setOn(isAdminMode());
    sync();
    window.addEventListener("trendora-admin-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("trendora-admin-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return on;
}

export function useLocalData<T>(key: string, initial: T): [T, (v: T) => void] {
  const [data, setData] = useState<T>(() => {
    if (typeof window === "undefined") return initial;
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  const update = (v: T) => {
    setData(v);
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {
      // Storage can be unavailable in private browsing or restricted embeds.
    }
  };
  return [data, update];
}
