"use client";
import { useEffect, useState } from "react";

export const AVATAR_COLORS = ["#3B5BDB", "#F97316", "#0CA678", "#E64980", "#7048E8", "#0F172A"];

/** Profile colour, saved per user on this device and synced across open components. */
export function useAvatarColor(userId?: string) {
  const key = `pilar:avatar:${userId ?? "guest"}`;
  const [color, setColor] = useState(AVATAR_COLORS[0]);
  useEffect(() => {
    const read = () => setColor(localStorage.getItem(key) ?? AVATAR_COLORS[0]);
    read();
    window.addEventListener("pilar:avatar", read);
    return () => window.removeEventListener("pilar:avatar", read);
  }, [key]);
  const save = (next: string) => {
    localStorage.setItem(key, next);
    window.dispatchEvent(new Event("pilar:avatar"));
  };
  return [color, save] as const;
}
