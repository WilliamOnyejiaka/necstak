"use client";
import { useEffect, useState } from "react";
import { onLoaded } from "@/lib/loaded";

export function useBooted() {
  const [booted, setBooted] = useState(false);
  useEffect(() => onLoaded(() => setBooted(true)), []);
  return booted;
}
