"use client";
import { useEffect } from "react";
import { markLoaded } from "@/lib/loaded";

/** For pages without an intro animation: tells smooth scrolling it can start. */
export default function Ready() {
  useEffect(() => markLoaded(), []);
  return null;
}
