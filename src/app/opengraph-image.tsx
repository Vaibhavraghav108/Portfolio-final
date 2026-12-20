import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PROFILE } from "@/lib/content";

// The preview card shown when the site link is shared (LinkedIn, WhatsApp, Slack…).
export const alt = `${PROFILE.name}, ${PROFILE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public/photo.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#f4f1ea", padding: 56, gap: 48 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 680 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 56, height: 56, borderRadius: 14, background: "#141414", color: "#f4f1ea", fontSize: 26, fontWeight: 700 }}>
              VR
            </div>
            <div style={{ display: "flex", fontSize: 30, fontWeight: 600, color: "#141414" }}>{PROFILE.name}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 58, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, color: "#141414" }}>I build AI assistants</div>
            <div style={{ display: "flex", fontSize: 58, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, color: "#141414" }}>
              that live on&nbsp;<span style={{ color: "#d6402a" }}>your desktop.</span>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#3d3a35" }}>AI Engineer · MIT Bengaluru · Sticky, Looma, LIGHT</div>
        </div>
        <div style={{ display: "flex", width: 360, height: 518, borderRadius: 24, background: "#141414", padding: 3, boxShadow: "10px 10px 0 #141414" }}>
          <img src={src} width={354} height={512} style={{ objectFit: "cover", objectPosition: "50% 30%", borderRadius: 21 }} alt="" />
        </div>
      </div>
    ),
    size,
  );
}
