import { ImageResponse } from "next/og";
import { MARK_BODY, MARK_ROTATION, MARK_SLICE } from "@/components/brand/mark";
import { site } from "@/content/links";

export const alt = site.tagline;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 48,
          background: "#1b1b1a",
          color: "#ece9e2",
        }}
      >
        <svg width="140" height="140" viewBox="0 0 100 100" fill="#ece9e2">
          <g transform={MARK_ROTATION}>
            <path d={MARK_BODY} />
            <path d={MARK_SLICE} />
          </g>
        </svg>
        <div style={{ fontSize: 64, fontStyle: "italic", fontFamily: "serif" }}>{site.tagline}</div>
      </div>
    ),
    size,
  );
}
