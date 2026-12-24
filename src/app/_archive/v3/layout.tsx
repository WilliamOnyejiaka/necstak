import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/v3/Cursor";

export const metadata: Metadata = {
  title: "Necstak — Mobile apps, websites, APIs & data engineering",
};

export default function V3Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="v3 min-h-screen">
      <SmoothScroll>{children}</SmoothScroll>
      <Cursor />
    </div>
  );
}
