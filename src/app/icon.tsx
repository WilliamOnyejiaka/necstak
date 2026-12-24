import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Brand mark: blue rounded square with a white "n". */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#2b3dff", borderRadius: 14, color: "#fff", fontSize: 44, fontWeight: 700, letterSpacing: -2, paddingBottom: 6 }}>
        n
      </div>
    ),
    size,
  );
}
