import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";

export default function V1Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SmoothScroll>{children}</SmoothScroll>
      <Cursor />
      <div className="grain" aria-hidden />
    </>
  );
}
