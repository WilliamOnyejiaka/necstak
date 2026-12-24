import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import Glow from "@/components/v4/Glow";

export const metadata: Metadata = {
  title: "Necstak — Engineering the next universe of software",
};

export default function V4Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="v4 min-h-screen overflow-x-clip">
      <SmoothScroll>{children}</SmoothScroll>
      <Glow />
    </div>
  );
}
