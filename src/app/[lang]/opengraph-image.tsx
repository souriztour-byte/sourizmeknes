import { ImageResponse } from "next/og";

export const alt = "Souriz Meknès, parcel transport between Morocco, France and Spain";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const taglines: Record<string, string> = {
  en: "Parcel transport Morocco – France – Spain",
  fr: "Transport de colis Maroc – France – Espagne",
  ar: "Transport de colis Maroc – France – Espagne",
};

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F3E7D3", position: "relative" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 26, background: "#C4613F" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 26, height: 10, background: "#2B47C9" }} />
        <div
          style={{
            position: "absolute",
            right: 110,
            bottom: 36,
            width: 300,
            height: 420,
            border: "6px solid #A44C2E",
            borderBottom: "none",
            borderRadius: "150px 150px 0 0",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 150,
            bottom: 36,
            width: 220,
            height: 340,
            border: "3px solid #A44C2E",
            borderBottom: "none",
            borderRadius: "110px 110px 0 0",
            opacity: 0.6,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", width: 760 }}>
          <div style={{ fontSize: 22, letterSpacing: 6, color: "#A44C2E", fontWeight: 700 }}>MAROC · FRANCE · ESPAGNE</div>
          <div style={{ fontSize: 96, color: "#2A1E17", fontWeight: 700, marginTop: 16, letterSpacing: -2 }}>Souriz Meknès</div>
          <div style={{ fontSize: 38, color: "#5E4C40", marginTop: 18 }}>{taglines[lang] ?? taglines.en}</div>
        </div>
      </div>
    ),
    size,
  );
}
