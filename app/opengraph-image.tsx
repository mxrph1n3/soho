import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const alt = "SOHO Hookah Lounge — премиальная кальянная и lounge-бар";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoData = await readFile(
    join(process.cwd(), "public/images/logo-soho-lounge.png")
  );
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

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
          background: "linear-gradient(160deg, #09090B 0%, #111214 50%, #17181C 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 70% 50% at 50% 30%, rgba(198,123,52,0.12) 0%, transparent 70%)",
          }}
        />
        <img
          src={logoSrc}
          alt=""
          width={380}
          height={203}
          style={{ objectFit: "contain" }}
        />
        <p
          style={{
            marginTop: 32,
            fontSize: 28,
            color: "#B7B7B7",
            fontWeight: 300,
            letterSpacing: "0.08em",
          }}
        >
          Premium Hookah Lounge
        </p>
      </div>
    ),
    { ...size }
  );
}
